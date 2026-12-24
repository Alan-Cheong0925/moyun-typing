import React from 'react';
import { KEYBOARD_ROWS, RADICAL_BY_KEY } from '../../data/cangjieRadicals';
import type { KeyHeatMetrics } from '../../engine/statsEngine';
import type { FingerZone } from '../../types/typing';

export type KeyboardVisualMode = 'practice' | 'heatmap' | 'fingers';

export interface VirtualKeyboardProps {
  readonly visualMode?: KeyboardVisualMode;
  readonly showCangjieRadicals?: boolean;
  readonly showHints?: boolean;
  readonly highlightKey?: string | null;
  readonly pressedKey?: string | null;
  readonly errorFlashKey?: string | null;
  readonly heatMetrics?: Readonly<Record<string, KeyHeatMetrics>>;
  readonly selectedHeatKey?: string | null;
  readonly onKeyClick?: (key: string) => void;
  readonly onHoverHeatKey?: (key: string | null) => void;
}

const ROW_OFFSETS: readonly string[] = ['', 'pl-4 sm:pl-6', 'pl-9 sm:pl-14'];

function getFingerColorClasses(finger: FingerZone): string {
  switch (finger) {
    case 'left-pinky':
    case 'right-pinky':
      return 'bg-finger-pinky/15 dark:bg-finger-pinky/20 border-finger-pinky/60 dark:border-finger-pinky/60 text-ink dark:text-ink';
    case 'left-ring':
    case 'right-ring':
      return 'bg-finger-ring/15 dark:bg-finger-ring/20 border-finger-ring/60 dark:border-finger-ring/60 text-ink dark:text-ink';
    case 'left-middle':
    case 'right-middle':
      return 'bg-finger-middle/15 dark:bg-finger-middle/20 border-finger-middle/60 dark:border-finger-middle/60 text-ink dark:text-ink';
    case 'left-index':
      return 'bg-finger-index-l/15 dark:bg-finger-index-l/20 border-finger-index-l/60 dark:border-finger-index-l/60 text-ink dark:text-ink';
    case 'right-index':
      return 'bg-finger-index-r/15 dark:bg-finger-index-r/20 border-finger-index-r/60 dark:border-finger-index-r/60 text-ink dark:text-ink';
    default:
      return 'bg-keycap dark:bg-keycap border-keycap-border dark:border-keycap-border text-ink dark:text-ink';
  }
}

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({
  visualMode = 'practice',
  showCangjieRadicals = true,
  showHints = true,
  highlightKey = null,
  pressedKey = null,
  errorFlashKey = null,
  heatMetrics,
  selectedHeatKey = null,
  onKeyClick,
  onHoverHeatKey,
}) => {
  const isSpaceHighlighted =
    visualMode === 'practice' && showHints && highlightKey === 'SPACE';
  const isSpacePressed = pressedKey === 'SPACE';

  return (
    <div className="w-full max-w-3xl mx-auto rounded-card bg-panel/90 dark:bg-panel/90 border border-hairline/50 dark:border-hairline/50 p-3 sm:p-4 select-none">
      <div className="flex flex-col gap-1.5 sm:gap-2">
        {KEYBOARD_ROWS.map((row, rowIdx) => (
          <div
            key={rowIdx}
            className={`flex items-center justify-center gap-1 sm:gap-1.5 ${ROW_OFFSETS[rowIdx]}`}
          >
            {row.map((keyLetter) => {
              const info = RADICAL_BY_KEY[keyLetter];
              const isHomeKey = keyLetter === 'F' || keyLetter === 'J';
              const isNextTarget =
                visualMode === 'practice' && showHints && highlightKey === keyLetter;
              const isPressed = pressedKey === keyLetter;
              const isErrorFlash = errorFlashKey === keyLetter;
              const heat = heatMetrics?.[keyLetter];
              const isSelectedHeat = selectedHeatKey === keyLetter;

              let keyColorClass =
                'bg-keycap dark:bg-keycap border-keycap-border dark:border-keycap-border text-ink dark:text-ink hover:border-muted';

              if (visualMode === 'fingers' && info) {
                keyColorClass = getFingerColorClasses(info.finger);
              } else if (visualMode === 'heatmap') {
                if (heat?.heatLevel === 'weak') {
                  keyColorClass =
                    'bg-coral/25 dark:bg-coral/30 border-coral dark:border-coral text-coral dark:text-coral';
                } else if (heat?.heatLevel === 'moderate') {
                  keyColorClass =
                    'bg-accent/20 dark:bg-accent/20 border-accent/70 dark:border-accent/70 text-accent dark:text-accent';
                } else if (heat?.heatLevel === 'mastered') {
                  keyColorClass =
                    'bg-sage/15 dark:bg-sage/15 border-sage/50 dark:border-sage/50 text-sage dark:text-sage';
                }
                if (isSelectedHeat) {
                  keyColorClass += ' ring-2 ring-accent/70 dark:ring-accent/70';
                }
              } else if (isErrorFlash) {
                keyColorClass =
                  'bg-coral/25 dark:bg-coral/30 border-coral dark:border-coral text-coral dark:text-coral';
              } else if (isNextTarget) {
                keyColorClass =
                  'bg-accent/15 dark:bg-accent/20 border-accent dark:border-accent text-accent dark:text-accent ring-1 ring-accent/50';
              }

              return (
                <button
                  key={keyLetter}
                  type="button"
                  onClick={() => onKeyClick?.(keyLetter)}
                  onMouseEnter={() => onHoverHeatKey?.(keyLetter)}
                  onFocus={() => onHoverHeatKey?.(keyLetter)}
                  className={`keycap-surface relative flex flex-col ${
                    showCangjieRadicals ? 'justify-between' : 'justify-center items-center'
                  } w-9 h-12 sm:w-14 sm:h-14 md:w-[60px] md:h-[58px] p-1 sm:p-1.5 rounded-key border ${keyColorClass} ${
                    isPressed ? 'keycap-pressed' : ''
                  }`}
                  aria-label={showCangjieRadicals ? `${keyLetter} ${info?.radical ?? ''}`.trim() : keyLetter}
                >
                  {showCangjieRadicals && (
                    <span
                      className={`font-mono text-[10px] sm:text-[11px] leading-none text-left ${
                        isNextTarget
                          ? 'text-accent dark:text-accent font-semibold'
                          : 'text-muted dark:text-muted'
                      }`}
                    >
                      {keyLetter}
                    </span>
                  )}

                  <span
                    className={`text-center leading-none ${
                      showCangjieRadicals
                        ? 'text-sm sm:text-lg font-medium pb-0.5'
                        : 'font-mono text-base sm:text-lg font-semibold'
                    }`}
                  >
                    {showCangjieRadicals ? info?.radical ?? '' : keyLetter}
                  </span>

                  {/* Tactile Homing Bar for F and J */}
                  {isHomeKey && (
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-3.5 h-[2px] rounded-full ${
                        isNextTarget
                          ? 'bg-accent dark:bg-accent'
                          : 'bg-muted/70 dark:bg-muted/70'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        ))}

        {/* Spacebar Row */}
        <div className="flex justify-center pt-0.5">
          <button
            type="button"
            onClick={() => onKeyClick?.(' ')}
            className={`keycap-surface w-48 sm:w-64 h-8 sm:h-9 rounded-key border font-mono text-[11px] tracking-widest transition-colors ${
              isSpaceHighlighted
                ? 'bg-accent/15 dark:bg-accent/20 border-accent dark:border-accent text-accent dark:text-accent font-semibold'
                : 'bg-keycap dark:bg-keycap border-keycap-border dark:border-keycap-border text-muted dark:text-muted hover:text-ink dark:hover:text-ink'
            } ${isSpacePressed ? 'keycap-pressed' : ''}`}
          >
            SPACE
          </button>
        </div>
      </div>
    </div>
  );
};

export default VirtualKeyboard;
