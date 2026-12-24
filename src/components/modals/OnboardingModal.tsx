import React, { useState } from 'react';
import { ArrowRight, Check, Keyboard, Sparkles, X } from 'lucide-react';
import { ONBOARDING_STEPS } from '../../data/mockData';

export interface OnboardingModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onClose }) => {
  const [stepIndex, setStepIndex] = useState(0);

  if (!isOpen) return null;

  const current = ONBOARDING_STEPS[stepIndex];
  const isLast = stepIndex === ONBOARDING_STEPS.length - 1;

  const handleNext = () => {
    if (isLast) {
      setStepIndex(0);
      onClose();
    } else {
      setStepIndex((i) => i + 1);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in-up"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <div className="w-full max-w-lg rounded-card bg-elevated dark:bg-elevated border border-hairline dark:border-hairline p-6 sm:p-7 shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2 text-accent dark:text-accent text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>新手快速上手 ・ 步驟 {current.step} / {ONBOARDING_STEPS.length}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉引導"
            className="p-1.5 rounded-pill text-muted dark:text-muted hover:text-ink dark:hover:text-ink hover:bg-panel dark:hover:bg-panel transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step Indicator Dots */}
        <div className="flex items-center gap-2 mb-6">
          {ONBOARDING_STEPS.map((item, idx) => (
            <button
              key={item.step}
              type="button"
              onClick={() => setStepIndex(idx)}
              className={`h-1.5 rounded-full transition-all ${
                idx === stepIndex
                  ? 'w-10 bg-accent dark:bg-accent'
                  : idx < stepIndex
                  ? 'w-5 bg-sage/70 dark:bg-sage/70'
                  : 'w-5 bg-hairline dark:bg-hairline'
              }`}
              aria-label={`跳至第 ${item.step} 步`}
            />
          ))}
        </div>

        {/* Visual Mini Diagram per step */}
        <div className="mb-5 p-4 rounded-pill bg-panel dark:bg-panel border border-hairline/60 dark:border-hairline/60 flex items-center justify-center">
          {stepIndex === 0 && (
            <div className="flex items-center gap-2 font-mono">
              {['A 日', 'S 尸', 'D 木', 'F 火'].map((label) => {
                const isHome = label.startsWith('F');
                return (
                  <div
                    key={label}
                    className={`w-11 h-11 rounded-key flex flex-col items-center justify-center border text-xs ${
                      isHome
                        ? 'bg-accent/15 dark:bg-accent/15 border-accent dark:border-accent text-accent dark:text-accent font-bold'
                        : 'bg-keycap dark:bg-keycap border-keycap-border dark:border-keycap-border text-ink dark:text-ink'
                    }`}
                  >
                    <span className="text-[10px] opacity-70">{label[0]}</span>
                    <span>{label[2]}</span>
                    {isHome && <span className="w-3 h-0.5 bg-accent dark:bg-accent rounded-full mt-0.5" />}
                  </div>
                );
              })}
              <span className="text-muted dark:text-muted mx-1">…</span>
              {['J 十', 'K 大', 'L 中'].map((label) => {
                const isHome = label.startsWith('J');
                return (
                  <div
                    key={label}
                    className={`w-11 h-11 rounded-key flex flex-col items-center justify-center border text-xs ${
                      isHome
                        ? 'bg-accent/15 dark:bg-accent/15 border-accent dark:border-accent text-accent dark:text-accent font-bold'
                        : 'bg-keycap dark:bg-keycap border-keycap-border dark:border-keycap-border text-ink dark:text-ink'
                    }`}
                  >
                    <span className="text-[10px] opacity-70">{label[0]}</span>
                    <span>{label[2]}</span>
                    {isHome && <span className="w-3 h-0.5 bg-accent dark:bg-accent rounded-full mt-0.5" />}
                  </div>
                );
              })}
            </div>
          )}

          {stepIndex === 1 && (
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-key bg-accent/15 dark:bg-accent/15 border-2 border-accent dark:border-accent flex flex-col justify-between p-1.5">
                <span className="text-xs font-mono font-semibold text-accent dark:text-accent leading-none">
                  A
                </span>
                <span className="text-2xl font-medium text-ink dark:text-ink text-center leading-none pb-1">
                  日
                </span>
              </div>
              <div className="text-xs space-y-1.5 text-subtle dark:text-subtle">
                <p>
                  <span className="font-mono text-accent dark:text-accent font-semibold">左上角</span>{' '}
                  — 實體鍵盤英文鍵位
                </p>
                <p>
                  <span className="font-semibold text-ink dark:text-ink">鍵帽中央</span> — 對應倉頡字根
                </p>
                <p>
                  <span className="text-accent dark:text-accent">琥珀色亮框</span> — 下一個該按的鍵
                </p>
              </div>
            </div>
          )}

          {stepIndex === 2 && (
            <div className="flex items-center gap-4">
              <Keyboard className="w-8 h-8 text-accent dark:text-accent shrink-0" />
              <div className="font-mono text-xs text-subtle dark:text-subtle space-y-1">
                <p className="text-ink dark:text-ink text-sm font-sans font-medium">
                  免按開始鍵・直接打下第一碼即計時
                </p>
                <p>
                  <kbd className="px-1.5 py-0.5 rounded bg-keycap dark:bg-keycap border border-keycap-border dark:border-keycap-border text-ink dark:text-ink">
                    Tab
                  </kbd>{' '}
                  重開一局 ・{' '}
                  <kbd className="px-1.5 py-0.5 rounded bg-keycap dark:bg-keycap border border-keycap-border dark:border-keycap-border text-ink dark:text-ink">
                    Esc
                  </kbd>{' '}
                  暫停練習
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <h2
          id="onboarding-title"
          className="text-xl font-bold text-ink dark:text-ink mb-2"
        >
          {current.title}
        </h2>
        <p className="text-sm font-medium text-accent dark:text-accent mb-2">
          {current.highlight}
        </p>
        <p className="text-sm leading-relaxed text-subtle dark:text-subtle mb-3">
          {current.description}
        </p>
        <p className="text-xs text-muted dark:text-muted bg-panel/60 dark:bg-panel/60 px-3 py-2 rounded-pill">
          小提示：{current.tip}
        </p>

        {/* Actions */}
        <div className="mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-medium text-muted dark:text-muted hover:text-ink dark:hover:text-ink transition-colors"
          >
            略過導覽
          </button>

          <div className="flex items-center gap-2">
            {stepIndex > 0 && (
              <button
                type="button"
                onClick={() => setStepIndex((i) => i - 1)}
                className="px-3.5 py-2 rounded-pill text-xs font-medium text-subtle dark:text-subtle hover:text-ink dark:hover:text-ink bg-panel dark:bg-panel transition-colors"
              >
                上一步
              </button>
            )}
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-pill text-xs font-semibold bg-accent dark:bg-accent text-accent-ink dark:text-accent-ink hover:opacity-90 active:scale-95 transition-all"
            >
              {isLast ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>開始練習</span>
                </>
              ) : (
                <>
                  <span>下一步</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingModal;
