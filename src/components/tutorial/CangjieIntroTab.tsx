import React, { useState } from 'react';
import { Keyboard } from 'lucide-react';
import { getCangjieCode } from '../../data/cangjieDict';
import {
  keysToRadicals,
  RADICAL_BY_KEY,
  RADICAL_CATEGORY_GROUPS,
} from '../../data/cangjieRadicals';
import {
  EXTRACTION_RULES,
  TUTORIAL_CHAR_DEMOS,
} from '../../data/tutorialData';

export interface CangjieIntroTabProps {
  readonly onTryCharacter: (char: string) => void;
}

export const CangjieIntroTab: React.FC<CangjieIntroTabProps> = ({ onTryCharacter }) => {
  const [selectedRadicalKey, setSelectedRadicalKey] = useState<string>('E');
  const [selectedCharIdx, setSelectedCharIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const selectedRadical = RADICAL_BY_KEY[selectedRadicalKey] ?? RADICAL_BY_KEY['A'];
  const demo = TUTORIAL_CHAR_DEMOS[selectedCharIdx];
  const activeStep = demo.steps[activeStepIdx] ?? demo.steps[0];

  const handleSelectDemo = (idx: number) => {
    setSelectedCharIdx(idx);
    setActiveStepIdx(0);
  };

  return (
    <div className="space-y-10">
      {/* 1. 24 Basic Radicals + Click-to-Inspect Auxiliary Shapes Drawer */}
      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <div>
            <h2 className="text-lg font-bold text-ink dark:text-ink">
              二十四基本字根與輔助字形（點擊任一字根展開詳解）
            </h2>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted dark:text-muted">
            INTERACTIVE RADICALS & AUX SHAPES
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {RADICAL_CATEGORY_GROUPS.map((group) => (
            <div
              key={group.id}
              className="p-5 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60"
            >
              <div className="flex items-center justify-between mb-3.5">
                <h3 className="text-sm font-semibold text-accent dark:text-accent">
                  {group.title}
                </h3>
                <span className="font-mono text-xs text-muted dark:text-muted">
                  {group.subtitle}
                </span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {group.keys.map((keyLetter) => {
                  const rad = RADICAL_BY_KEY[keyLetter];
                  if (!rad) return null;
                  const isSelected = selectedRadicalKey === keyLetter;
                  const isSpecial = keyLetter === 'X';
                  return (
                    <button
                      key={keyLetter}
                      type="button"
                      onClick={() => setSelectedRadicalKey(keyLetter)}
                      title={`${rad.key} ${rad.radical}：${rad.mnemonic}`}
                      className={`p-2 rounded-key border flex flex-col items-center justify-between min-h-[78px] transition-all text-left ${
                        isSelected
                          ? 'bg-accent/20 dark:bg-accent/20 border-accent dark:border-accent ring-1 ring-accent/50'
                          : isSpecial
                          ? 'bg-accent/10 dark:bg-accent/10 border-accent/50 dark:border-accent/50 hover:border-accent'
                          : 'bg-keycap dark:bg-keycap border-keycap-border/80 dark:border-keycap-border/80 hover:border-accent/60'
                      }`}
                    >
                      <span
                        className={`w-full text-left font-mono text-[10px] leading-none ${
                          isSelected
                            ? 'text-accent dark:text-accent font-semibold'
                            : 'text-muted dark:text-muted'
                        }`}
                      >
                        {rad.key}
                      </span>
                      <span
                        className={`text-xl font-medium my-1 leading-none ${
                          isSelected || isSpecial
                            ? 'text-accent dark:text-accent'
                            : 'text-ink dark:text-ink'
                        }`}
                      >
                        {rad.radical}
                      </span>
                      <span className="text-[10px] text-muted dark:text-muted text-center leading-tight whitespace-nowrap">
                        {rad.mnemonic.slice(0, 2)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Auxiliary Shapes Detail Panel for Clicked Radical */}
        {selectedRadical && (
          <div className="mt-4 p-5 rounded-card bg-elevated dark:bg-elevated border border-accent/40 dark:border-accent/40 animate-fade-in-up">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-5 flex items-center gap-4">
                <div className="w-16 h-16 shrink-0 rounded-pill bg-accent/15 dark:bg-accent/15 border border-accent dark:border-accent flex flex-col items-center justify-center">
                  <span className="font-mono text-[11px] text-accent dark:text-accent leading-none">
                    [{selectedRadical.key}]
                  </span>
                  <span className="text-3xl font-semibold text-ink dark:text-ink leading-none mt-1">
                    {selectedRadical.radical}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-bold text-ink dark:text-ink mb-1">
                    「{selectedRadical.radical}」字根與輔助字形
                  </div>
                  <p className="text-xs text-subtle dark:text-subtle leading-relaxed">
                    {selectedRadical.mnemonic}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 mt-2">
                    <span className="text-[11px] text-muted dark:text-muted">常見變形：</span>
                    {selectedRadical.auxiliaryShapes.map((shape) => (
                      <span
                        key={shape}
                        className="px-2 py-0.5 rounded bg-panel dark:bg-panel border border-hairline/60 dark:border-hairline/60 text-xs text-accent dark:text-accent font-medium"
                      >
                        {shape}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-wrap items-center gap-2 lg:justify-end">
                <span className="text-xs text-muted dark:text-muted mr-1">代表例字（點擊試打）：</span>
                {selectedRadical.exampleChars.map((exChar) => {
                  const code = getCangjieCode(exChar, 'cj5');
                  return (
                    <button
                      key={exChar}
                      type="button"
                      onClick={() => onTryCharacter(exChar)}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-pill bg-panel dark:bg-panel border border-hairline/60 dark:border-hairline/60 hover:border-accent dark:hover:border-accent transition-colors"
                    >
                      <span className="text-lg font-medium text-ink dark:text-ink">{exChar}</span>
                      <span className="text-xs text-subtle dark:text-subtle">
                        {keysToRadicals(code)}
                      </span>
                      <span className="font-mono text-[11px] text-accent dark:text-accent">
                        {code}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 2. Core 5 Extraction Rules (including 包含省略原則!) */}
      <section>
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="text-lg font-bold text-ink dark:text-ink">五大核心取碼原則（含包含省略原則）</h2>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted dark:text-muted">
            5 EXTRACTION RULES
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {EXTRACTION_RULES.slice(0, 3).map((rule) => (
            <div
              key={rule.code}
              className="p-5 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-[11px] text-muted dark:text-muted mb-1.5">
                  {rule.code}
                </div>
                <h3 className="text-sm font-bold text-ink dark:text-ink leading-snug mb-2">
                  {rule.title}
                </h3>
                <p className="text-xs text-subtle dark:text-subtle leading-relaxed mb-4">
                  {rule.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-center gap-1.5 p-3 rounded-pill bg-panel dark:bg-panel border border-hairline/40 dark:border-hairline/40 mb-3">
                  {rule.visualChips.map((chip, idx) => (
                    <span
                      key={`${chip}-${idx}`}
                      className="px-2 py-1 rounded-key bg-elevated dark:bg-elevated border border-accent/40 dark:border-accent/40 text-xs font-mono text-accent dark:text-accent"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-muted dark:text-muted">{rule.tip}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EXTRACTION_RULES.slice(3).map((rule) => (
            <div
              key={rule.code}
              className="p-5 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-[11px] text-accent dark:text-accent mb-1.5">
                  {rule.code}
                </div>
                <h3 className="text-sm font-bold text-ink dark:text-ink leading-snug mb-2">
                  {rule.title}
                </h3>
                <p className="text-xs text-subtle dark:text-subtle leading-relaxed mb-4">
                  {rule.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-1.5 p-3 rounded-pill bg-panel dark:bg-panel border border-hairline/40 dark:border-hairline/40 mb-3">
                  {rule.visualChips.map((chip, idx) => (
                    <span
                      key={`${chip}-${idx}`}
                      className="px-2.5 py-1 rounded-key bg-elevated dark:bg-elevated border border-accent/40 dark:border-accent/40 text-xs font-mono text-accent dark:text-accent"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-muted dark:text-muted">{rule.tip}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Interactive 10-Character Step-by-Step Decomposition Explorer */}
      <section>
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="text-lg font-bold text-ink dark:text-ink">互動式拆碼探索（點擊漢字逐步解析）</h2>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted dark:text-muted">
            INTERACTIVE DECOMPOSITION
          </span>
        </div>

        <div className="p-5 sm:p-6 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60">
          {/* Selectable Character Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            {TUTORIAL_CHAR_DEMOS.map((item, idx) => {
              const selected = idx === selectedCharIdx;
              return (
                <button
                  key={item.char}
                  type="button"
                  onClick={() => handleSelectDemo(idx)}
                  className={`w-11 h-11 rounded-key text-lg font-medium transition-all ${
                    selected
                      ? 'bg-accent dark:bg-accent text-accent-ink dark:text-accent-ink font-bold scale-105'
                      : 'bg-panel dark:bg-panel border border-hairline/60 dark:border-hairline/60 text-ink dark:text-ink hover:border-accent/60'
                  }`}
                >
                  {item.char}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Enlarged Showcase */}
            <div className="lg:col-span-5 p-6 rounded-pill bg-panel dark:bg-panel border border-hairline/50 dark:border-hairline/50 flex flex-col items-center justify-between text-center">
              <span className="px-3 py-1 rounded-full bg-elevated dark:bg-elevated border border-accent/40 dark:border-accent/40 text-xs text-accent dark:text-accent">
                {demo.structure}
              </span>

              <div className="my-5">
                <div className="text-7xl font-medium text-ink dark:text-ink leading-none mb-4">
                  {demo.char}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-1.5 font-mono text-sm">
                  <span className="text-muted dark:text-muted">倉頡五代：</span>
                  {demo.steps.map((s, idx) => (
                    <button
                      key={s.stepNumber}
                      type="button"
                      onClick={() => setActiveStepIdx(idx)}
                      className={`px-2 py-0.5 rounded transition-colors ${
                        idx === activeStepIdx
                          ? 'bg-accent dark:bg-accent text-accent-ink dark:text-accent-ink font-bold'
                          : 'bg-elevated dark:bg-elevated text-ink dark:text-ink hover:text-accent'
                      }`}
                    >
                      {s.radical} {s.key}
                    </button>
                  ))}
                </div>
                {demo.cj3 && (
                  <p className="text-xs font-mono text-coral dark:text-coral mt-2">
                    ※ 第三代對照碼：{demo.cj3}
                  </p>
                )}
              </div>

              <div className="w-full space-y-3">
                <p className="text-xs text-subtle dark:text-subtle leading-relaxed">
                  {demo.summary}
                </p>
                <button
                  type="button"
                  onClick={() => onTryCharacter(demo.char)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-pill text-sm font-semibold bg-accent dark:bg-accent text-accent-ink dark:text-accent-ink hover:opacity-90 active:scale-95 transition-all"
                >
                  <Keyboard className="w-4 h-4" />
                  <span>試打「{demo.char}」字</span>
                </button>
              </div>
            </div>

            {/* Right Step-by-Step Cards */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-2.5">
              {demo.steps.map((step, idx) => {
                const isActive = idx === activeStepIdx;
                return (
                  <button
                    key={step.stepNumber}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`w-full text-left p-4 rounded-pill border transition-all flex items-center justify-between gap-4 ${
                      isActive
                        ? 'bg-accent/10 dark:bg-accent/10 border-accent dark:border-accent'
                        : 'bg-panel/70 dark:bg-panel/70 border-hairline/50 dark:border-hairline/50 hover:border-muted'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`w-10 h-10 shrink-0 rounded-key flex items-center justify-center text-lg font-medium border ${
                          isActive
                            ? 'bg-accent dark:bg-accent text-accent-ink dark:text-accent-ink border-accent'
                            : 'bg-keycap dark:bg-keycap text-ink dark:text-ink border-keycap-border dark:border-keycap-border'
                        }`}
                      >
                        {step.radical}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-ink dark:text-ink">
                          步驟 {step.stepNumber} ・ {step.partLabel}
                        </div>
                        <p className="text-xs text-subtle dark:text-subtle mt-0.5 leading-relaxed">
                          {step.explanation}
                        </p>
                        {step.auxNote && (
                          <span className="inline-block mt-1.5 text-[11px] font-mono text-accent dark:text-accent">
                            {step.auxNote}
                          </span>
                        )}
                      </div>
                    </div>

                    <span
                      className={`font-mono text-sm font-bold shrink-0 ${
                        isActive ? 'text-accent dark:text-accent' : 'text-muted dark:text-muted'
                      }`}
                    >
                      [{step.key}]
                    </span>
                  </button>
                );
              })}

              {activeStep && (
                <div className="text-xs text-muted dark:text-muted font-mono text-right pt-1">
                  速成（簡易）頭尾碼：{demo.quickCode}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CangjieIntroTab;
