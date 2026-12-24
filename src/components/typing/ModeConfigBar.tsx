import React from 'react';
import { Eye, EyeOff, Target } from 'lucide-react';
import { INPUT_MODE_OPTIONS, LEVEL_OPTIONS, TIMER_OPTIONS } from '../../data/mockData';
import type {
  CangjieVersion,
  InputMode,
  PracticeCategory,
  TimerPreset,
} from '../../types/typing';

export interface ModeConfigBarProps {
  readonly mode: InputMode;
  readonly cangjieVersion: CangjieVersion;
  readonly category: PracticeCategory;
  readonly timerPreset: TimerPreset;
  readonly showHints: boolean;
  readonly isLevelsView: boolean;
  readonly isFocusDimmed: boolean;
  readonly onChangeMode: (mode: InputMode) => void;
  readonly onChangeCategory: (category: PracticeCategory) => void;
  readonly onChangeTimer: (timer: TimerPreset) => void;
  readonly onToggleHints: () => void;
}

export const ModeConfigBar: React.FC<ModeConfigBarProps> = ({
  mode,
  cangjieVersion,
  category,
  timerPreset,
  showHints,
  isLevelsView,
  isFocusDimmed,
  onChangeMode,
  onChangeCategory,
  onChangeTimer,
  onToggleHints,
}) => {
  return (
    <div
      className={`w-full flex justify-center transition-opacity duration-300 ${
        isFocusDimmed ? 'opacity-20 hover:opacity-100' : 'opacity-100'
      }`}
    >
      <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-2 px-3 py-1.5 rounded-pill bg-panel dark:bg-panel border border-hairline/50 dark:border-hairline/50 text-xs">
        {/* Group 1: Input Method */}
        <div className="flex items-center gap-0.5" role="group" aria-label="輸入法模式">
          {INPUT_MODE_OPTIONS.map((opt) => {
            const label =
              opt.id === 'cangjie'
                ? cangjieVersion === 'cj5'
                  ? '倉頡五代'
                  : '倉頡三代'
                : opt.label;
            const active = mode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeMode(opt.id)}
                className={`px-2.5 py-1 rounded-key font-medium transition-colors ${
                  active
                    ? 'bg-elevated dark:bg-elevated text-accent dark:text-accent'
                    : 'text-muted dark:text-muted hover:text-ink dark:hover:text-ink'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <span className="hidden sm:block w-px h-4 bg-hairline/70 dark:bg-hairline/70" />

        {/* Group 2: Practice Category / Levels */}
        <div className="flex items-center gap-0.5" role="group" aria-label="練習類型">
          {!isLevelsView && (
            <button
              type="button"
              onClick={() => onChangeCategory('free')}
              className={`px-2.5 py-1 rounded-key font-medium transition-colors ${
                category === 'free'
                  ? 'bg-elevated dark:bg-elevated text-accent dark:text-accent'
                  : 'text-muted dark:text-muted hover:text-ink dark:hover:text-ink'
              }`}
            >
              自由練習
            </button>
          )}
          {LEVEL_OPTIONS.map((lvl) => {
            const active = category === lvl.id;
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => onChangeCategory(lvl.id)}
                className={`px-2.5 py-1 rounded-key font-medium transition-colors ${
                  active
                    ? 'bg-elevated dark:bg-elevated text-accent dark:text-accent'
                    : 'text-muted dark:text-muted hover:text-ink dark:hover:text-ink'
                }`}
              >
                {lvl.label}
              </button>
            );
          })}
          {category === 'weakness' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-key bg-coral-bg/40 dark:bg-coral-bg/40 text-coral dark:text-coral font-medium">
              <Target className="w-3 h-3" />
              弱點專攻
            </span>
          )}
        </div>

        <span className="hidden md:block w-px h-4 bg-hairline/70 dark:bg-hairline/70" />

        {/* Group 3: Timer Preset */}
        <div className="flex items-center gap-0.5 font-mono" role="group" aria-label="計時設定">
          {TIMER_OPTIONS.map((t) => {
            const active = timerPreset === t.value;
            return (
              <button
                key={t.value}
                type="button"
                onClick={() => onChangeTimer(t.value)}
                className={`px-2 py-1 rounded-key transition-colors ${
                  active
                    ? 'bg-elevated dark:bg-elevated text-accent dark:text-accent font-semibold'
                    : 'text-muted dark:text-muted hover:text-ink dark:hover:text-ink'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <span className="hidden md:block w-px h-4 bg-hairline/70 dark:bg-hairline/70" />

        {/* Group 4: Beginner Hint Toggle */}
        <button
          type="button"
          onClick={onToggleHints}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-key transition-colors ${
            showHints
              ? 'text-ink dark:text-ink'
              : 'text-muted dark:text-muted hover:text-ink dark:hover:text-ink'
          }`}
          title="一鍵開關新手拆碼與鍵位高亮提示"
        >
          {showHints ? (
            <Eye className="w-3.5 h-3.5 text-accent dark:text-accent" />
          ) : (
            <EyeOff className="w-3.5 h-3.5" />
          )}
          <span>拆碼提示</span>
          <span
            className={`w-2 h-2 rounded-full ${
              showHints ? 'bg-accent dark:bg-accent' : 'bg-muted/50 dark:bg-muted/50'
            }`}
          />
        </button>
      </div>
    </div>
  );
};

export default ModeConfigBar;
