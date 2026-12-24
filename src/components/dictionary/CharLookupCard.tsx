import React from 'react';
import { Keyboard } from 'lucide-react';
import { getQuickCode } from '../../data/cangjieDict';
import { keysToRadicals } from '../../data/cangjieRadicals';
import { getSuchengCandidates } from '../../engine/cangjieEngine';
import type { CangjieEntry, CangjieVersion } from '../../types/typing';

export interface CharLookupCardProps {
  readonly entry: CangjieEntry;
  readonly cangjieVersion: CangjieVersion;
  readonly onPracticeChar: (char: string) => void;
}

export const CharLookupCard: React.FC<CharLookupCardProps> = ({
  entry,
  cangjieVersion,
  onPracticeChar,
}) => {
  const hasDiff = Boolean(entry.cj3 && entry.cj3 !== entry.cj5);
  const isPunct = Boolean(entry.tags?.includes('punctuation'));
  const quickCode = getQuickCode(entry.char, cangjieVersion);
  const suchengPreview = !isPunct
    ? getSuchengCandidates(quickCode, entry.char, cangjieVersion)
    : null;

  return (
    <div className="p-4 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60 hover:border-accent/50 dark:hover:border-accent/50 transition-colors flex flex-col justify-between gap-3">
      {/* Top Row: Character + Tags + Practice Button */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 shrink-0 rounded-pill bg-panel dark:bg-panel border border-hairline/60 dark:border-hairline/60 flex items-center justify-center text-3xl font-medium text-ink dark:text-ink">
            {entry.char}
          </div>

          <div className="space-y-1">
            {/* CJ5 Code */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-mono text-muted dark:text-muted">五代</span>
              <span className="text-base font-semibold text-accent dark:text-accent tracking-wider">
                {keysToRadicals(entry.cj5)}
              </span>
              <span className="px-1.5 py-0.5 rounded bg-panel dark:bg-panel font-mono text-xs text-ink dark:text-ink">
                {entry.cj5}
              </span>
            </div>

            {/* CJ3 Diff or Quick Code */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {hasDiff && entry.cj3 && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-coral/15 text-coral dark:text-coral font-mono text-[11px]">
                  三代：{keysToRadicals(entry.cj3)} ({entry.cj3})
                </span>
              )}
              {!isPunct && (
                <span className="inline-flex items-center gap-1 text-subtle dark:text-subtle font-mono text-[11px]">
                  速成：{keysToRadicals(quickCode)} ({quickCode})
                </span>
              )}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onPracticeChar(entry.char)}
          title={`直接練習「${entry.char}」`}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-key text-xs font-medium bg-panel dark:bg-panel border border-hairline/60 dark:border-hairline/60 text-subtle dark:text-subtle hover:text-accent dark:hover:text-accent hover:border-accent/60 transition-colors shrink-0"
        >
          <Keyboard className="w-3.5 h-3.5" />
          <span>試打</span>
        </button>
      </div>

      {/* Structure / Diff Explanation Note */}
      {(entry.diffNote || entry.structureNote) && (
        <p className="text-xs text-subtle dark:text-subtle leading-relaxed bg-panel/50 dark:bg-panel/50 px-3 py-1.5 rounded-key">
          {entry.diffNote ?? entry.structureNote}
        </p>
      )}

      {/* Sucheng Candidate Preview */}
      {suchengPreview && suchengPreview.candidates.length > 1 && (
        <div className="flex flex-wrap items-center gap-1 pt-2 border-t border-hairline/40 dark:border-hairline/40 text-[11px]">
          <span className="text-muted dark:text-muted font-mono mr-1">速成重碼：</span>
          {suchengPreview.candidates.slice(0, 6).map((c, idx) => (
            <span
              key={`${c}-${idx}`}
              className={`px-1.5 py-0.5 rounded font-mono ${
                c === entry.char
                  ? 'bg-accent/20 text-accent dark:text-accent font-semibold'
                  : 'bg-panel dark:bg-panel text-muted dark:text-muted'
              }`}
            >
              {idx + 1}
              {c}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default CharLookupCard;
