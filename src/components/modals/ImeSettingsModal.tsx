import React from 'react';
import { CheckCircle2, Eye, Volume2, X } from 'lucide-react';
import { CJ5_VS_CJ3_DIFF_ENTRIES } from '../../data/cangjieDict';
import { keysToRadicals } from '../../data/cangjieRadicals';
import type { CangjieVersion } from '../../types/typing';

export interface ImeSettingsModalProps {
  readonly isOpen: boolean;
  readonly cangjieVersion: CangjieVersion;
  readonly showHints: boolean;
  readonly soundEnabled: boolean;
  readonly onChangeVersion: (version: CangjieVersion) => void;
  readonly onToggleHints: () => void;
  readonly onToggleSound: () => void;
  readonly onClose: () => void;
}

export const ImeSettingsModal: React.FC<ImeSettingsModalProps> = ({
  isOpen,
  cangjieVersion,
  showHints,
  soundEnabled,
  onChangeVersion,
  onToggleHints,
  onToggleSound,
  onClose,
}) => {
  if (!isOpen) return null;

  const sampleDiffs = CJ5_VS_CJ3_DIFF_ENTRIES.slice(0, 8);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in-up"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ime-settings-title"
    >
      <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-card bg-elevated dark:bg-elevated border border-hairline dark:border-hairline p-5 sm:p-6 shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 id="ime-settings-title" className="text-lg font-bold text-ink dark:text-ink">
              輸入法與練習設定
            </h2>
            <p className="text-xs text-muted dark:text-muted mt-0.5">
              預設採用標準「倉頡第五代」，可隨時切換「倉頡第三代」以對照差異字取碼
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉設定"
            className="p-1.5 rounded-pill text-muted dark:text-muted hover:text-ink dark:hover:text-ink hover:bg-panel dark:hover:bg-panel transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cangjie Generation Switch */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
          <button
            type="button"
            onClick={() => onChangeVersion('cj5')}
            className={`text-left p-4 rounded-pill border transition-all ${
              cangjieVersion === 'cj5'
                ? 'bg-accent/10 dark:bg-accent/10 border-accent dark:border-accent'
                : 'bg-panel dark:bg-panel border-hairline/60 dark:border-hairline/60 hover:border-muted'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-sm text-ink dark:text-ink">
                倉頡第五代（預設標準）
              </span>
              {cangjieVersion === 'cj5' && (
                <CheckCircle2 className="w-4 h-4 text-accent dark:text-accent" />
              )}
            </div>
            <p className="text-xs text-subtle dark:text-subtle leading-relaxed">
              規則更統一，新增側「尸」與「水」輔助字形，取消「鬼、應」特例。例：面（MWSL）、非（LMSY）。
            </p>
          </button>

          <button
            type="button"
            onClick={() => onChangeVersion('cj3')}
            className={`text-left p-4 rounded-pill border transition-all ${
              cangjieVersion === 'cj3'
                ? 'bg-accent/10 dark:bg-accent/10 border-accent dark:border-accent'
                : 'bg-panel dark:bg-panel border-hairline/60 dark:border-hairline/60 hover:border-muted'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-sm text-ink dark:text-ink">
                倉頡第三代（對照模式）
              </span>
              {cangjieVersion === 'cj3' && (
                <CheckCircle2 className="w-4 h-4 text-accent dark:text-accent" />
              )}
            </div>
            <p className="text-xs text-subtle dark:text-subtle leading-relaxed">
              對應傳統微軟倉頡取碼習慣，適合檢視與五代約 3% 的差異字。例：面（MWYL）、非（LMYYY）。
            </p>
          </button>
        </div>

        {/* Quick Toggles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <button
            type="button"
            onClick={onToggleHints}
            className="flex items-center justify-between px-4 py-3 rounded-pill bg-panel dark:bg-panel border border-hairline/60 dark:border-hairline/60 text-sm"
          >
            <span className="flex items-center gap-2 text-ink dark:text-ink">
              <Eye className="w-4 h-4 text-accent dark:text-accent" />
              新手拆碼與鍵盤高亮提示
            </span>
            <span
              className={`text-xs font-mono px-2 py-0.5 rounded-full ${
                showHints
                  ? 'bg-accent/20 text-accent dark:text-accent'
                  : 'bg-canvas text-muted dark:text-muted'
              }`}
            >
              {showHints ? '開啟' : '關閉'}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            className="flex items-center justify-between px-4 py-3 rounded-pill bg-panel dark:bg-panel border border-hairline/60 dark:border-hairline/60 text-sm"
          >
            <span className="flex items-center gap-2 text-ink dark:text-ink">
              <Volume2 className="w-4 h-4 text-accent dark:text-accent" />
              機械鍵盤合成音效
            </span>
            <span
              className={`text-xs font-mono px-2 py-0.5 rounded-full ${
                soundEnabled
                  ? 'bg-accent/20 text-accent dark:text-accent'
                  : 'bg-canvas text-muted dark:text-muted'
              }`}
            >
              {soundEnabled ? '開啟' : '靜音'}
            </span>
          </button>
        </div>

        {/* Live CJ5 vs CJ3 Diff Reference Table */}
        <div>
          <h3 className="text-xs font-mono uppercase tracking-wider text-muted dark:text-muted mb-2.5">
            倉頡第五代 vs 第三代常見差異字對照
          </h3>
          <div className="overflow-x-auto rounded-pill border border-hairline/60 dark:border-hairline/60">
            <table className="w-full text-left text-xs">
              <thead className="bg-panel dark:bg-panel text-muted dark:text-muted font-mono">
                <tr>
                  <th className="py-2 px-3 whitespace-nowrap">漢字</th>
                  <th className="py-2 px-3 whitespace-nowrap">第五代（標準）</th>
                  <th className="py-2 px-3 whitespace-nowrap">第三代（對照）</th>
                  <th className="py-2 px-3 hidden sm:table-cell">差異重點</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline/40 dark:divide-hairline/40">
                {sampleDiffs.map((entry) => (
                  <tr key={entry.char} className="hover:bg-panel/40 dark:hover:bg-panel/40">
                    <td className="py-2 px-3 text-base font-medium text-ink dark:text-ink">
                      {entry.char}
                    </td>
                    <td
                      className={`py-2 px-3 font-mono ${
                        cangjieVersion === 'cj5'
                          ? 'text-accent dark:text-accent font-semibold'
                          : 'text-subtle dark:text-subtle'
                      }`}
                    >
                      {keysToRadicals(entry.cj5)} ({entry.cj5})
                    </td>
                    <td
                      className={`py-2 px-3 font-mono ${
                        cangjieVersion === 'cj3'
                          ? 'text-accent dark:text-accent font-semibold'
                          : 'text-muted dark:text-muted'
                      }`}
                    >
                      {entry.cj3 ? `${keysToRadicals(entry.cj3)} (${entry.cj3})` : '相同'}
                    </td>
                    <td className="py-2 px-3 text-muted dark:text-muted hidden sm:table-cell">
                      {entry.diffNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImeSettingsModal;
