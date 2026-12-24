import React, { useLayoutEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { keysToRadicals } from '../../data/cangjieRadicals';
import type { SuchengCandidateResult } from '../../engine/cangjieEngine';
import type { CharStatus, SessionStatus } from '../../hooks/useTypingSession';
import type { InputMode } from '../../types/typing';

export interface TypingStageProps {
  readonly passage: string;
  readonly cursorIndex: number;
  readonly charStatuses: readonly CharStatus[];
  readonly status: SessionStatus;
  readonly mode: InputMode;
  readonly showHints: boolean;
  readonly currentChar: string;
  readonly expectedCode: string;
  readonly radicalBuffer: string;
  readonly bufferHasError: boolean;
  readonly suchengWaitingPick: boolean;
  readonly suchengInfo: SuchengCandidateResult | null;
  readonly onRestart: () => void;
  readonly onResume: () => void;
  readonly onSelectCandidate: (index: number) => void;
}

export const TypingStage: React.FC<TypingStageProps> = ({
  passage,
  cursorIndex,
  charStatuses,
  status,
  mode,
  showHints,
  currentChar,
  expectedCode,
  radicalBuffer,
  bufferHasError,
  suchengWaitingPick,
  suchengInfo,
  onRestart,
  onResume,
  onSelectCandidate,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [caretPos, setCaretPos] = useState<{ left: number; top: number; height: number }>({
    left: 0,
    top: 4,
    height: 40,
  });

  useLayoutEffect(() => {
    const updateCaret = () => {
      const container = containerRef.current;
      const targetEl = charRefs.current[cursorIndex];
      if (!container || !targetEl) return;

      const cRect = container.getBoundingClientRect();
      const tRect = targetEl.getBoundingClientRect();
      setCaretPos({
        left: tRect.left - cRect.left - 2,
        top: tRect.top - cRect.top + 3,
        height: Math.max(28, tRect.height - 6),
      });
    };

    updateCaret();
    window.addEventListener('resize', updateCaret);
    return () => window.removeEventListener('resize', updateCaret);
  }, [cursorIndex, passage, mode]);

  const isEnglish = mode === 'english';
  const expectedArray = expectedCode.split('');

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col items-center">
      {/* Main Passage Canvas */}
      <div className="relative w-full py-6 px-2 sm:px-4">
        <div
          ref={containerRef}
          className={`relative select-none break-words ${
            isEnglish
              ? 'font-mono text-2xl sm:text-3xl leading-[1.85] tracking-normal text-left'
              : 'font-sans text-3xl sm:text-4xl leading-[1.9] tracking-[0.12em] text-center'
          } ${status === 'paused' ? 'blur-[3px] opacity-40' : 'opacity-100'} transition-all duration-200`}
        >
          {/* Smooth Caret */}
          {status !== 'finished' && (
            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(${caretPos.left}px, ${caretPos.top}px, 0)`,
                height: `${caretPos.height}px`,
              }}
              className={`smooth-caret pointer-events-none absolute top-0 left-0 w-[2.5px] rounded-full bg-accent dark:bg-accent ${
                status === 'idle' ? 'animate-caret-pulse' : ''
              }`}
            />
          )}

          {passage.split('').map((ch, idx) => {
            const state = charStatuses[idx];
            const isCurrent = idx === cursorIndex;
            const isSpace = ch === ' ';

            let colorClass = 'text-muted dark:text-muted';
            if (state === 'correct') {
              colorClass = 'text-ink dark:text-ink';
            } else if (state === 'error') {
              colorClass = 'text-coral dark:text-coral underline decoration-coral/70 underline-offset-8';
            } else if (isCurrent) {
              colorClass = 'text-ink/95 dark:text-ink/95';
            }

            return (
              <span
                key={`${idx}-${ch}`}
                ref={(el) => {
                  charRefs.current[idx] = el;
                }}
                className={`inline-block transition-colors duration-100 ${colorClass} ${
                  isSpace ? (isEnglish ? 'w-[0.6em]' : 'w-[0.75em]') : ''
                }`}
              >
                {isSpace ? '\u00A0' : ch}
              </span>
            );
          })}
        </div>

        {/* Paused Overlay */}
        {status === 'paused' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-pill bg-elevated dark:bg-elevated border border-hairline dark:border-hairline text-sm text-ink dark:text-ink">
              <Pause className="w-4 h-4 text-accent dark:text-accent" />
              <span>練習已暫停</span>
            </div>
            <button
              type="button"
              onClick={onResume}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-pill text-xs font-semibold bg-accent dark:bg-accent text-accent-ink dark:text-accent-ink hover:opacity-90 transition-opacity"
            >
              <Play className="w-3.5 h-3.5" />
              <span>繼續打字（或按 Esc）</span>
            </button>
          </div>
        )}
      </div>

      {/* Live Cangjie / Sucheng Composition & Beginner Hint Pill */}
      {!isEnglish && status !== 'finished' && currentChar && (
        <div className="mt-1 mb-3 flex flex-col items-center gap-2.5 min-h-[56px]">
          <div
            className={`inline-flex items-center gap-3 px-4 py-2 rounded-pill bg-panel dark:bg-panel border transition-colors ${
              bufferHasError
                ? 'border-coral dark:border-coral bg-coral-bg/25 dark:bg-coral-bg/25'
                : 'border-hairline/70 dark:border-hairline/70'
            }`}
          >
            {/* Target Chinese Char */}
            <span className="text-xl font-medium text-accent dark:text-accent leading-none">
              {currentChar}
            </span>

            <span className="w-px h-4 bg-hairline dark:bg-hairline" />

            {/* Radical Sequence & Live Buffer */}
            {showHints ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 text-base font-medium">
                  {expectedArray.map((codeKey, idx) => {
                    const typed = idx < radicalBuffer.length;
                    const isNext = idx === radicalBuffer.length && !suchengWaitingPick;
                    return (
                      <span
                        key={`${codeKey}-${idx}`}
                        className={`px-1.5 py-0.5 rounded transition-colors ${
                          typed
                            ? 'text-accent dark:text-accent bg-accent/15 dark:bg-accent/15'
                            : isNext
                            ? 'text-ink dark:text-ink bg-elevated dark:bg-elevated'
                            : 'text-muted dark:text-muted'
                        }`}
                      >
                        {keysToRadicals(codeKey)}
                      </span>
                    );
                  })}
                </div>

                <span className="w-px h-4 bg-hairline/60 dark:bg-hairline/60" />

                <div className="flex items-center gap-1 font-mono text-xs">
                  {expectedArray.map((codeKey, idx) => {
                    const typed = idx < radicalBuffer.length;
                    const isNext = idx === radicalBuffer.length && !suchengWaitingPick;
                    return (
                      <span
                        key={`k-${codeKey}-${idx}`}
                        className={
                          typed
                            ? 'text-sage dark:text-sage font-semibold'
                            : isNext
                            ? 'text-accent dark:text-accent font-semibold'
                            : 'text-muted dark:text-muted'
                        }
                      >
                        [{codeKey}]
                      </span>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 min-w-[80px]">
                {radicalBuffer.length > 0 ? (
                  <span className="text-base font-medium text-accent dark:text-accent tracking-widest">
                    {keysToRadicals(radicalBuffer)}
                  </span>
                ) : (
                  <span className="text-xs font-mono text-muted dark:text-muted">
                    直接輸入字根…
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Sucheng Simulated Candidate Selection Bar */}
          {mode === 'quick' && suchengWaitingPick && suchengInfo && (
            <div className="flex flex-wrap items-center justify-center gap-1.5 px-3 py-2 rounded-pill bg-elevated dark:bg-elevated border border-accent/50 dark:border-accent/50 animate-fade-in-up">
              <span className="text-[11px] font-mono text-muted dark:text-muted mr-1">
                速成選字（空白=1 / 數字鍵）
              </span>
              {suchengInfo.candidates.map((cand, idx) => {
                const isTarget = idx === suchengInfo.targetIndex;
                return (
                  <button
                    key={`${cand}-${idx}`}
                    type="button"
                    onClick={() => onSelectCandidate(idx)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-key text-sm transition-all ${
                      showHints && isTarget
                        ? 'bg-accent/20 dark:bg-accent/20 border border-accent dark:border-accent text-accent dark:text-accent font-semibold'
                        : 'bg-panel dark:bg-panel border border-hairline/50 dark:border-hairline/50 text-ink dark:text-ink hover:border-accent/60'
                    }`}
                  >
                    <span className="font-mono text-[11px] opacity-70">{idx + 1}</span>
                    <span>{cand}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Subtle Restart Control */}
      {status !== 'finished' && (
        <div className="mt-1 mb-4 flex items-center gap-3">
          <button
            type="button"
            onClick={onRestart}
            title="重新開始 (Tab)"
            aria-label="重新開始練習"
            className="p-2 rounded-pill text-muted dark:text-muted hover:text-ink dark:hover:text-ink hover:bg-panel dark:hover:bg-panel transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          {status === 'idle' && (
            <span className="text-xs text-muted dark:text-muted font-mono">
              {isEnglish
                ? '直接按鍵即可開始計時'
                : '保持英文鍵盤，直接按目標鍵即可開始計時'}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default TypingStage;
