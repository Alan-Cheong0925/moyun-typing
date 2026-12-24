import React, { useState } from 'react';
import { Trash2, Zap } from 'lucide-react';
import { getCangjieCode, getQuickCode } from '../../data/cangjieDict';
import { keysToRadicals, RADICAL_BY_KEY } from '../../data/cangjieRadicals';
import type { KeyHeatMetrics } from '../../engine/statsEngine';
import type { CangjieVersion, InputMode, MistakeNotebookItem } from '../../types/typing';
import { VirtualKeyboard } from '../typing/VirtualKeyboard';

export interface WeaknessHeatmapSectionProps {
  readonly mode: InputMode;
  readonly cangjieVersion: CangjieVersion;
  readonly keyHeatMetrics: Readonly<Record<string, KeyHeatMetrics>>;
  readonly mistakes: readonly MistakeNotebookItem[];
  readonly onStartWeaknessDrill: () => void;
  readonly onRemoveMistake: (mode: InputMode, char: string) => void;
}

export const WeaknessHeatmapSection: React.FC<WeaknessHeatmapSectionProps> = ({
  mode,
  cangjieVersion,
  keyHeatMetrics,
  mistakes,
  onStartWeaknessDrill,
  onRemoveMistake,
}) => {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const weakestKeyDefault = Object.values(keyHeatMetrics).sort(
    (a, b) => b.errorRate - a.errorRate || b.avgReactionMs - a.avgReactionMs
  )[0]?.key;

  const activeKey = selectedKey ?? weakestKeyDefault ?? null;
  const activeHeat = activeKey ? keyHeatMetrics[activeKey] : null;
  const activeRadical = activeKey ? RADICAL_BY_KEY[activeKey] : null;

  return (
    <div className="space-y-5">
      {/* Keyboard Weakness Heatmap Panel */}
      <div className="p-5 sm:p-6 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base font-semibold text-ink dark:text-ink">鍵盤弱點熱力圖</h3>
            <p className="text-xs font-mono text-accent dark:text-accent mt-1 min-h-[18px]">
              {activeHeat && activeRadical ? (
                <>
                  {activeKey} {activeRadical.radical} ・ 錯誤率 {activeHeat.errorRate}% ・ 平均反應{' '}
                  {activeHeat.avgReactionMs}ms ・ 總按鍵 {activeHeat.attempts} 次
                </>
              ) : (
                <span className="text-muted dark:text-muted font-sans">
                  將游標移至各鍵帽上檢視錯誤率與反應時間（完成練習後自動更新）
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs text-muted dark:text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-sage/20 border border-sage/60" />
              熟練
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-accent/25 border border-accent/70" />
              待加強
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-coral/30 border border-coral" />
              高錯誤率
            </span>
          </div>
        </div>

        <VirtualKeyboard
          visualMode="heatmap"
          showCangjieRadicals={mode !== 'english'}
          heatMetrics={keyHeatMetrics}
          selectedHeatKey={activeKey}
          onHoverHeatKey={setSelectedKey}
          onKeyClick={setSelectedKey}
        />
      </div>

      {/* Mistake Notebook & One-Click Targeted Drill */}
      <div className="p-5 sm:p-6 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h3 className="text-base font-semibold text-ink dark:text-ink">錯字本與弱點字根</h3>
            <p className="text-xs text-muted dark:text-muted mt-0.5">
              自動收錄練習中出錯或反應較慢的字元，並附帶正確的
              {mode === 'quick'
                ? '速成頭尾碼'
                : mode === 'english'
                ? '英文字母'
                : cangjieVersion === 'cj5'
                ? '倉頡第五代拆碼'
                : '倉頡第三代拆碼'}
            </p>
          </div>

          <button
            type="button"
            onClick={onStartWeaknessDrill}
            disabled={mistakes.length === 0 && Object.keys(keyHeatMetrics).length === 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-pill text-sm font-semibold bg-accent dark:bg-accent text-accent-ink dark:text-accent-ink hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 transition-all"
          >
            <Zap className="w-4 h-4" />
            <span>專攻弱點字根／錯字</span>
          </button>
        </div>

        {mistakes.length === 0 ? (
          <div className="py-8 text-center rounded-pill bg-panel/40 dark:bg-panel/40 border border-dashed border-hairline/70 dark:border-hairline/70 text-sm text-muted dark:text-muted">
            目前錯字本為空。進行練習時，任何打錯或猶豫過久的字元都會自動記錄於此！
          </div>
        ) : (
          <div className="divide-y divide-hairline/40 dark:divide-hairline/40">
            {mistakes.slice(0, 15).map((item) => {
              const code =
                item.mode === 'english'
                  ? item.char.toUpperCase()
                  : item.mode === 'quick'
                  ? getQuickCode(item.char, cangjieVersion)
                  : getCangjieCode(item.char, cangjieVersion);
              const radicals = item.mode === 'english' ? item.char : keysToRadicals(code);

              return (
                <div
                  key={`${item.mode}-${item.char}`}
                  className="py-3 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-medium text-ink dark:text-ink w-9 text-center">
                      {item.char}
                    </span>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-sm text-subtle dark:text-subtle font-medium">
                        {radicals}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-panel dark:bg-panel border border-hairline/50 dark:border-hairline/50 font-mono text-xs text-muted dark:text-muted">
                        ({code})
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right font-mono text-xs">
                      {item.errorCount > 0 && (
                        <span className="px-2.5 py-0.5 rounded-full bg-coral/15 text-coral dark:text-coral">
                          錯誤 {item.errorCount} 次
                        </span>
                      )}
                      {item.errorCount === 0 && item.slowCount > 0 && (
                        <span className="px-2.5 py-0.5 rounded-full bg-accent/15 text-accent dark:text-accent">
                          偏慢 {item.avgReactionMs}ms
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveMistake(item.mode, item.char)}
                      title="已熟練，移出錯字本"
                      aria-label={`從錯字本移除 ${item.char}`}
                      className="p-1.5 rounded-pill text-muted dark:text-muted hover:text-coral dark:hover:text-coral hover:bg-panel dark:hover:bg-panel transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default WeaknessHeatmapSection;
