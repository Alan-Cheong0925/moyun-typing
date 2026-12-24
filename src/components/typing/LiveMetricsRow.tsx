import React from 'react';
import type { InputMode, TimerPreset } from '../../types/typing';

export interface LiveMetricsRowProps {
  readonly displayTime: number;
  readonly timerPreset: TimerPreset;
  readonly liveSpeed: number;
  readonly liveAccuracy: number;
  readonly combo: number;
  readonly mode: InputMode;
  readonly isActive: boolean;
}

export const LiveMetricsRow: React.FC<LiveMetricsRowProps> = ({
  displayTime,
  timerPreset,
  liveSpeed,
  liveAccuracy,
  combo,
  mode,
  isActive,
}) => {
  const speedUnit = mode === 'english' ? 'WPM' : 'CPM';

  return (
    <div className="w-full max-w-3xl mx-auto flex items-center justify-between gap-4 px-2">
      <div className="flex items-baseline gap-6 sm:gap-8">
        {/* Time */}
        <div className="flex items-baseline gap-1.5">
          <span className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-accent dark:text-accent">
            {displayTime}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted dark:text-muted">
            {timerPreset > 0 ? 'SEC' : 'ELAPSED'}
          </span>
        </div>

        {/* Speed */}
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-mono text-xl sm:text-2xl font-semibold tabular-nums transition-colors ${
              isActive ? 'text-ink dark:text-ink' : 'text-muted dark:text-muted'
            }`}
          >
            {liveSpeed}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted dark:text-muted">
            {speedUnit}
          </span>
        </div>

        {/* Accuracy */}
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-mono text-xl sm:text-2xl font-semibold tabular-nums transition-colors ${
              isActive ? 'text-ink dark:text-ink' : 'text-muted dark:text-muted'
            }`}
          >
            {liveAccuracy}%
          </span>
          <span className="text-[11px] text-muted dark:text-muted">準確率</span>
        </div>
      </div>

      {/* Subtle Combo Feedback */}
      <div className="min-h-[28px] flex items-center">
        {combo >= 2 && (
          <div
            key={combo}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-panel dark:bg-panel border border-hairline/60 dark:border-hairline/60 animate-combo-pop"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-sage dark:bg-sage" />
            <span className="font-mono text-xs font-semibold tabular-nums text-sage dark:text-sage">
              {combo}
            </span>
            <span className="text-xs text-subtle dark:text-subtle">連擊</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveMetricsRow;
