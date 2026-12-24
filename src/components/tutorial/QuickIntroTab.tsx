import React, { useState } from 'react';
import { ArrowRight, Keyboard } from 'lucide-react';
import { keysToRadicals } from '../../data/cangjieRadicals';
import { QUICK_COMPARISON_ROWS, QUICK_INTERACTIVE_EXAMPLES } from '../../data/tutorialData';
import { getSuchengCandidates } from '../../engine/cangjieEngine';

export interface QuickIntroTabProps {
  readonly onStartQuickPractice: () => void;
}

export const QuickIntroTab: React.FC<QuickIntroTabProps> = ({ onStartQuickPractice }) => {
  const [selectedIdx, setSelectedIdx] = useState(4); // Default showcase: 體 (BBTWT -> BT)
  const example = QUICK_INTERACTIVE_EXAMPLES[selectedIdx];
  const simCandidates = getSuchengCandidates(example.quickCode, example.char, 'cj5');

  return (
    <div className="space-y-8">
      {/* 1. Core Comparison Table */}
      <section className="p-5 sm:p-6 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-lg font-bold text-ink dark:text-ink">倉頡 vs 速成（簡易）核心差異</h2>
            <p className="text-xs text-muted dark:text-muted mt-0.5">
              速成即是倉頡的精簡版：只取「第一碼」與「最後一碼」，無須背誦中間複雜省略原則。
            </p>
          </div>
          <button
            type="button"
            onClick={onStartQuickPractice}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-pill text-xs font-semibold bg-accent dark:bg-accent text-accent-ink dark:text-accent-ink hover:opacity-90 active:scale-95 transition-all"
          >
            <Keyboard className="w-3.5 h-3.5" />
            <span>立即練習速成模式</span>
          </button>
        </div>

        <div className="overflow-x-auto rounded-pill border border-hairline/50 dark:border-hairline/50">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-panel dark:bg-panel text-muted dark:text-muted">
              <tr>
                <th className="py-2.5 px-4 font-medium">比較項目</th>
                <th className="py-2.5 px-4 font-medium">倉頡第五代</th>
                <th className="py-2.5 px-4 font-medium text-accent dark:text-accent">速成（簡易）</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline/40 dark:divide-hairline/40">
              {QUICK_COMPARISON_ROWS.map((row) => (
                <tr key={row.aspect} className="hover:bg-panel/40 dark:hover:bg-panel/40">
                  <td className="py-3 px-4 font-medium text-ink dark:text-ink whitespace-nowrap">
                    {row.aspect}
                  </td>
                  <td className="py-3 px-4 text-subtle dark:text-subtle">{row.cangjie}</td>
                  <td className="py-3 px-4 text-ink dark:text-ink font-medium">{row.quick}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. Interactive Head-Tail Extraction Demo */}
      <section className="p-5 sm:p-6 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-ink dark:text-ink">頭尾取碼互動示範與選字模擬</h2>
          <p className="text-xs text-muted dark:text-muted mt-0.5">
            點選下方漢字，觀察倉頡完整拆碼如何只保留頭尾兩碼，並預覽實際選字列。
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {QUICK_INTERACTIVE_EXAMPLES.map((item, idx) => (
            <button
              key={item.char}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`px-4 py-2 rounded-key text-base font-medium transition-all ${
                idx === selectedIdx
                  ? 'bg-accent dark:bg-accent text-accent-ink dark:text-accent-ink font-bold'
                  : 'bg-panel dark:bg-panel border border-hairline/60 dark:border-hairline/60 text-ink dark:text-ink hover:border-accent/60'
              }`}
            >
              {item.char}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center p-5 rounded-pill bg-panel dark:bg-panel border border-hairline/50 dark:border-hairline/50">
          <div className="md:col-span-3 text-center">
            <div className="text-6xl font-medium text-ink dark:text-ink">{example.char}</div>
          </div>

          <div className="md:col-span-9 space-y-4">
            {/* Full CJ5 -> Quick transformation */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-muted dark:text-muted mr-1">倉頡全碼</span>
                {example.cj5.split('').map((k, idx) => {
                  const isEdge = idx === 0 || idx === example.cj5.length - 1;
                  return (
                    <span
                      key={`${k}-${idx}`}
                      className={`px-2 py-1 rounded-key font-mono text-xs border ${
                        isEdge
                          ? 'bg-accent/15 border-accent text-accent dark:text-accent font-bold'
                          : 'bg-elevated dark:bg-elevated border-hairline/50 text-muted dark:text-muted line-through opacity-55'
                      }`}
                    >
                      {keysToRadicals(k)} {k}
                    </span>
                  );
                })}
              </div>

              <ArrowRight className="w-4 h-4 text-muted dark:text-muted" />

              <div className="flex items-center gap-1.5">
                <span className="text-xs text-accent dark:text-accent font-medium mr-1">
                  速成頭尾
                </span>
                {example.quickCode.split('').map((k, idx) => (
                  <span
                    key={`q-${k}-${idx}`}
                    className="px-2.5 py-1 rounded-key font-mono text-xs font-bold bg-accent dark:bg-accent text-accent-ink dark:text-accent-ink"
                  >
                    {keysToRadicals(k)} {k}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-xs text-subtle dark:text-subtle">{example.tip}</p>

            {/* Simulated Candidate Bar */}
            <div className="p-3 rounded-pill bg-elevated dark:bg-elevated border border-hairline/50 dark:border-hairline/50">
              <div className="text-[11px] font-mono text-muted dark:text-muted mb-2">
                模擬速成選字列（輸入 {example.quickCode} 後按空白鍵或數字鍵選字）：
              </div>
              <div className="flex flex-wrap gap-1.5">
                {simCandidates.candidates.map((cand, idx) => {
                  const isTarget = idx === simCandidates.targetIndex;
                  return (
                    <span
                      key={`${cand}-${idx}`}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-key text-sm ${
                        isTarget
                          ? 'bg-accent/20 border border-accent text-accent dark:text-accent font-semibold'
                          : 'bg-panel dark:bg-panel text-subtle dark:text-subtle'
                      }`}
                    >
                      <span className="font-mono text-[11px] opacity-70">{idx + 1}</span>
                      <span>{cand}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default QuickIntroTab;
