import React, { useState } from 'react';
import type { InputMode, SessionRecord } from '../../types/typing';

export interface ProgressTrendChartProps {
  readonly sessions: readonly SessionRecord[];
  readonly mode: InputMode;
}

export const ProgressTrendChart: React.FC<ProgressTrendChartProps> = ({ sessions, mode }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const recent = sessions.filter((s) => s.mode === mode).slice(-12);
  const speedUnit = mode === 'english' ? 'WPM' : 'CPM';

  const width = 760;
  const height = 220;
  const padX = 44;
  const padY = 24;
  const plotW = width - padX * 2;
  const plotH = height - padY * 2;

  const maxSpeed = Math.max(40, ...recent.map((s) => s.speed), 10);
  const speedCeiling = Math.ceil(maxSpeed / 10) * 10;

  const getX = (idx: number) =>
    recent.length <= 1 ? padX + plotW / 2 : padX + (idx / (recent.length - 1)) * plotW;

  const getSpeedY = (spd: number) => padY + plotH - (spd / speedCeiling) * plotH;
  const getAccY = (acc: number) => padY + plotH - (Math.max(0, Math.min(100, acc)) / 100) * plotH;

  const speedPoints = recent.map((s, i) => `${getX(i)},${getSpeedY(s.speed)}`).join(' ');
  const accPoints = recent.map((s, i) => `${getX(i)},${getAccY(s.accuracy)}`).join(' ');

  const activeSession = hoveredIdx !== null ? recent[hoveredIdx] : null;

  return (
    <div className="p-5 sm:p-6 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-base font-semibold text-ink dark:text-ink">近期進步趨勢</h3>
          <p className="text-xs text-muted dark:text-muted mt-0.5">
            {activeSession
              ? `第 #${hoveredIdx! + 1} 次 ・ ${activeSession.speed} ${speedUnit} ・ 準確率 ${activeSession.accuracy}%`
              : `最近 ${recent.length} 次練習之速度（${speedUnit}）與準確率（%）變化`}
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-subtle dark:text-subtle font-mono">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-accent dark:bg-accent" />
            速度 ({speedUnit})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-sage dark:bg-sage" />
            準確率 (%)
          </span>
        </div>
      </div>

      {recent.length === 0 ? (
        <div className="h-44 flex flex-col items-center justify-center rounded-pill bg-panel/40 dark:bg-panel/40 border border-dashed border-hairline/70 dark:border-hairline/70 text-sm text-muted dark:text-muted">
          <p>尚無此模式的練習紀錄</p>
          <p className="text-xs mt-1">完成第一場練習後，系統將自動於瀏覽器本機繪製進步曲線。</p>
        </div>
      ) : (
        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full min-w-[460px] h-52 overflow-visible"
            role="img"
            aria-label="速度與準確率進步趨勢折線圖"
          >
            {/* Horizontal grid lines with dual Y-axes (Left: Speed, Right: Accuracy %) */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
              const y = padY + plotH * (1 - ratio);
              const speedVal = Math.round(speedCeiling * ratio);
              const accVal = Math.round(100 * ratio);
              return (
                <g key={ratio}>
                  <line
                    x1={padX}
                    y1={y}
                    x2={width - padX}
                    y2={y}
                    className="stroke-hairline/40 dark:stroke-hairline/40"
                    strokeWidth="1"
                  />
                  <text
                    x={padX - 10}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-muted dark:fill-muted text-[10px] font-mono"
                  >
                    {speedVal}
                  </text>
                  <text
                    x={width - padX + 10}
                    y={y + 4}
                    textAnchor="start"
                    className="fill-sage/80 dark:fill-sage/80 text-[10px] font-mono"
                  >
                    {accVal}%
                  </text>
                </g>
              );
            })}

            {/* Accuracy Line (Sage) */}
            {recent.length > 1 && (
              <polyline
                fill="none"
                points={accPoints}
                className="stroke-sage dark:stroke-sage"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Speed Line (Amber Accent) */}
            {recent.length > 1 && (
              <polyline
                fill="none"
                points={speedPoints}
                className="stroke-accent dark:stroke-accent"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Data Points */}
            {recent.map((sess, idx) => {
              const cx = getX(idx);
              const cySpeed = getSpeedY(sess.speed);
              const cyAcc = getAccY(sess.accuracy);
              const isHovered = hoveredIdx === idx;
              return (
                <g
                  key={sess.id}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={cx}
                    cy={cyAcc}
                    r={isHovered ? 5 : 3.5}
                    className="fill-elevated dark:fill-elevated stroke-sage dark:stroke-sage"
                    strokeWidth="2"
                  />
                  <circle
                    cx={cx}
                    cy={cySpeed}
                    r={isHovered ? 5.5 : 4}
                    className="fill-elevated dark:fill-elevated stroke-accent dark:stroke-accent"
                    strokeWidth="2.5"
                  />
                  <text
                    x={cx}
                    y={height - 4}
                    textAnchor="middle"
                    className={`text-[10px] font-mono ${
                      isHovered
                        ? 'fill-accent dark:fill-accent font-semibold'
                        : 'fill-muted dark:fill-muted'
                    }`}
                  >
                    #{idx + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}
    </div>
  );
};

export default ProgressTrendChart;
