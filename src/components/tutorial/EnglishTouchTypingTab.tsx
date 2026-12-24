import React from 'react';
import { Keyboard } from 'lucide-react';
import { FINGER_ZONE_LABELS } from '../../data/cangjieRadicals';
import type { FingerZone } from '../../types/typing';
import { VirtualKeyboard } from '../typing/VirtualKeyboard';

export interface EnglishTouchTypingTabProps {
  readonly onStartEnglishDrill: () => void;
}

const DISPLAY_ZONES: readonly {
  readonly zone: FingerZone;
  readonly badgeClass: string;
}[] = [
  { zone: 'left-pinky', badgeClass: 'bg-finger-pinky/20 border-finger-pinky text-ink dark:text-ink' },
  { zone: 'left-ring', badgeClass: 'bg-finger-ring/20 border-finger-ring text-ink dark:text-ink' },
  { zone: 'left-middle', badgeClass: 'bg-finger-middle/20 border-finger-middle text-ink dark:text-ink' },
  { zone: 'left-index', badgeClass: 'bg-finger-index-l/20 border-finger-index-l text-ink dark:text-ink' },
  { zone: 'right-index', badgeClass: 'bg-finger-index-r/20 border-finger-index-r text-ink dark:text-ink' },
  { zone: 'right-middle', badgeClass: 'bg-finger-middle/20 border-finger-middle text-ink dark:text-ink' },
  { zone: 'right-ring', badgeClass: 'bg-finger-ring/20 border-finger-ring text-ink dark:text-ink' },
  { zone: 'right-pinky', badgeClass: 'bg-finger-pinky/20 border-finger-pinky text-ink dark:text-ink' },
];

export const EnglishTouchTypingTab: React.FC<EnglishTouchTypingTabProps> = ({
  onStartEnglishDrill,
}) => {
  return (
    <div className="space-y-8">
      {/* Home Row Guide */}
      <section className="p-5 sm:p-6 rounded-card bg-elevated dark:bg-elevated border border-hairline/60 dark:border-hairline/60">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-lg font-bold text-ink dark:text-ink">
              標準十指盲打分區圖與基準列（ASDF ・ JKL;）
            </h2>
            <p className="text-xs text-muted dark:text-muted mt-0.5">
              雙手食指輕觸鍵帽定位凸點 F 與 J，其餘指頭自然停放於中列，每個按鍵皆有固定負責的手指。
            </p>
          </div>
          <button
            type="button"
            onClick={onStartEnglishDrill}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-pill text-xs font-semibold bg-accent dark:bg-accent text-accent-ink dark:text-accent-ink hover:opacity-90 active:scale-95 transition-all"
          >
            <Keyboard className="w-3.5 h-3.5" />
            <span>開始英文盲打練習</span>
          </button>
        </div>

        <VirtualKeyboard visualMode="fingers" showCangjieRadicals={false} />

        {/* Finger Legend Grid */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {DISPLAY_ZONES.map(({ zone, badgeClass }) => {
            const meta = FINGER_ZONE_LABELS[zone];
            return (
              <div
                key={zone}
                className={`p-3 rounded-pill border flex flex-col justify-between gap-1 ${badgeClass}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">{meta.label}</span>
                  <span className="text-[10px] opacity-70">{meta.hand}</span>
                </div>
                <div className="font-mono text-xs tracking-wider opacity-90">
                  {meta.keys.join(' ')}
                </div>
              </div>
            );
          })}
        </div>

        {/* Thumb & Posture Tips */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3.5 rounded-pill bg-panel dark:bg-panel border border-hairline/50 dark:border-hairline/50">
            <div className="font-semibold text-accent dark:text-accent mb-1">1. 拇指專責空白鍵</div>
            <p className="text-subtle dark:text-subtle leading-relaxed">
              左右手大拇指自然懸停於空白鍵上方，通常以慣用手的拇指輕敲空白鍵。
            </p>
          </div>
          <div className="p-3.5 rounded-pill bg-panel dark:bg-panel border border-hairline/50 dark:border-hairline/50">
            <div className="font-semibold text-accent dark:text-accent mb-1">2. 按完立刻歸位</div>
            <p className="text-subtle dark:text-subtle leading-relaxed">
              手指伸向上排（QWERTY）或下排（ZXCVBNM）敲擊後，迅速回到 ASDF / JKL; 基準鍵。
            </p>
          </div>
          <div className="p-3.5 rounded-pill bg-panel dark:bg-panel border border-hairline/50 dark:border-hairline/50">
            <div className="font-semibold text-accent dark:text-accent mb-1">3. 準確率優先於速度</div>
            <p className="text-subtle dark:text-subtle leading-relaxed">
              盲打訓練時請盡量不低頭看鍵盤，維持 95% 以上準確率，肌肉記憶會讓速度自然起飛。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EnglishTouchTypingTab;
