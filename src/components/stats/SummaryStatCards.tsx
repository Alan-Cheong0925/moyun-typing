import React from 'react';
import { formatDurationLabel } from '../../engine/statsEngine';
import type { ModeSummaryStats } from '../../engine/statsEngine';

export interface SummaryStatCardsProps {
  readonly summary: ModeSummaryStats;
}

export const SummaryStatCards: React.FC<SummaryStatCardsProps> = ({ summary }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      <div className="p-5 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60">
        <div className="text-xs text-muted dark:text-muted mb-2">最佳速度</div>
        <div className="flex items-baseline gap-1.5">
          <span className="font-mono text-3xl font-bold tabular-nums text-accent dark:text-accent">
            {summary.bestSpeed}
          </span>
          <span className="font-mono text-xs text-muted dark:text-muted">
            {summary.speedUnit}
          </span>
        </div>
      </div>

      <div className="p-5 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60">
        <div className="text-xs text-muted dark:text-muted mb-2">平均準確率</div>
        <div className="font-mono text-3xl font-bold tabular-nums text-ink dark:text-ink">
          {summary.sessionCount > 0 ? `${summary.avgAccuracy}%` : '—'}
        </div>
      </div>

      <div className="p-5 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60">
        <div className="text-xs text-muted dark:text-muted mb-2">累計練習時間</div>
        <div className="font-mono text-3xl font-bold tabular-nums text-ink dark:text-ink">
          {formatDurationLabel(summary.totalDurationSec)}
        </div>
      </div>

      <div className="p-5 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60">
        <div className="text-xs text-muted dark:text-muted mb-2">完成練習次數</div>
        <div className="flex items-baseline gap-1.5">
          <span className="font-mono text-3xl font-bold tabular-nums text-ink dark:text-ink">
            {summary.sessionCount}
          </span>
          <span className="text-xs text-muted dark:text-muted">次</span>
        </div>
      </div>
    </div>
  );
};

export default SummaryStatCards;
