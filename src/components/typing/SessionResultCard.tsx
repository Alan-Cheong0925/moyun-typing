import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, CheckCircle2, RotateCcw, Zap } from 'lucide-react';
import { formatDurationLabel } from '../../engine/statsEngine';
import type { SessionRecord } from '../../types/typing';

export interface SessionResultCardProps {
  readonly result: SessionRecord;
  readonly onRestart: () => void;
  readonly onDrillWeakChars: (chars: readonly string[]) => void;
}

export const SessionResultCard: React.FC<SessionResultCardProps> = ({
  result,
  onRestart,
  onDrillWeakChars,
}) => {
  const speedUnit = result.mode === 'english' ? 'WPM' : 'CPM';
  const weakList = result.weakChars;

  return (
    <div className="w-full max-w-3xl mx-auto rounded-card bg-elevated dark:bg-elevated border border-hairline dark:border-hairline p-6 sm:p-8 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-sage dark:text-sage" />
          <h2 className="text-lg font-bold text-ink dark:text-ink">練習結算報告</h2>
          <span className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-panel dark:bg-panel text-subtle dark:text-subtle">
            {result.mode === 'cangjie'
              ? result.cangjieVersion === 'cj5'
                ? '倉頡第五代'
                : '倉頡第三代'
              : result.mode === 'quick'
              ? '速成模式'
              : '英文打字'}
          </span>
        </div>

        <span className="text-xs font-mono text-muted dark:text-muted">
          按 Enter 或 Tab 快速開始下一局
        </span>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="p-4 rounded-pill bg-panel dark:bg-panel border border-hairline/50 dark:border-hairline/50">
          <div className="text-xs text-muted dark:text-muted mb-1">最終速度</div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono text-3xl font-bold tabular-nums text-accent dark:text-accent">
              {result.speed}
            </span>
            <span className="font-mono text-xs text-muted dark:text-muted">{speedUnit}</span>
          </div>
        </div>

        <div className="p-4 rounded-pill bg-panel dark:bg-panel border border-hairline/50 dark:border-hairline/50">
          <div className="text-xs text-muted dark:text-muted mb-1">準確率</div>
          <div className="font-mono text-3xl font-bold tabular-nums text-ink dark:text-ink">
            {result.accuracy}%
          </div>
        </div>

        <div className="p-4 rounded-pill bg-panel dark:bg-panel border border-hairline/50 dark:border-hairline/50">
          <div className="text-xs text-muted dark:text-muted mb-1">總耗時</div>
          <div className="font-mono text-2xl font-semibold tabular-nums text-ink dark:text-ink mt-1">
            {formatDurationLabel(result.durationSec)}
          </div>
        </div>

        <div className="p-4 rounded-pill bg-panel dark:bg-panel border border-hairline/50 dark:border-hairline/50">
          <div className="text-xs text-muted dark:text-muted mb-1">最高連擊</div>
          <div className="font-mono text-2xl font-semibold tabular-nums text-sage dark:text-sage mt-1">
            {result.maxCombo}x
          </div>
        </div>
      </div>

      {/* Mistyped / Slow Characters Review */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-ink dark:text-ink">
            本次待加強字元（已自動收錄至錯字本）
          </h3>
          <span className="text-xs text-muted dark:text-muted">
            {weakList.length > 0 ? `共 ${weakList.length} 字` : '表現完美，無明顯弱點'}
          </span>
        </div>

        {weakList.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {weakList.map((item) => (
              <div
                key={item.char}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-pill bg-panel/70 dark:bg-panel/70 border border-hairline/50 dark:border-hairline/50"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-medium text-ink dark:text-ink">{item.char}</span>
                  <div>
                    <div className="text-sm text-accent dark:text-accent font-medium">
                      {item.radicals}
                    </div>
                    <div className="font-mono text-xs text-muted dark:text-muted">
                      [{item.expectedCode}]
                    </div>
                  </div>
                </div>
                <div className="text-right font-mono text-xs">
                  {item.errorCount > 0 && (
                    <span className="inline-block px-2 py-0.5 rounded-full bg-coral/15 text-coral dark:text-coral mb-0.5">
                      錯 {item.errorCount} 次
                    </span>
                  )}
                  <div className="text-muted dark:text-muted">{item.avgReactionMs}ms</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-4 rounded-pill bg-panel/50 dark:bg-panel/50 border border-hairline/40 dark:border-hairline/40 text-center text-sm text-sage dark:text-sage">
            本次練習穩定流暢，所有字元反應與拆碼皆相當精準！
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-hairline/50 dark:border-hairline/50">
        <div className="flex flex-wrap items-center gap-2.5">
          {weakList.length > 0 && (
            <button
              type="button"
              onClick={() => onDrillWeakChars(weakList.map((w) => w.char))}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-pill text-sm font-semibold bg-accent dark:bg-accent text-accent-ink dark:text-accent-ink hover:opacity-90 active:scale-95 transition-all"
            >
              <Zap className="w-4 h-4" />
              <span>專攻本次錯字</span>
            </button>
          )}

          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-pill text-sm font-medium bg-panel dark:bg-panel border border-hairline/70 dark:border-hairline/70 text-ink dark:text-ink hover:border-accent/60 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>再練一次</span>
          </button>
        </div>

        <Link
          to="/stats"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-subtle dark:text-subtle hover:text-accent dark:hover:text-accent transition-colors"
        >
          <BarChart3 className="w-4 h-4" />
          <span>前往數據與鍵盤弱點熱力圖</span>
        </Link>
      </div>
    </div>
  );
};

export default SessionResultCard;
