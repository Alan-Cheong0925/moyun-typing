import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CangjieIntroTab } from '../components/tutorial/CangjieIntroTab';
import { EnglishTouchTypingTab } from '../components/tutorial/EnglishTouchTypingTab';
import { ExceptionsPunctuationTab } from '../components/tutorial/ExceptionsPunctuationTab';
import { QuickIntroTab } from '../components/tutorial/QuickIntroTab';
import type { PracticeLocationState } from './PracticePage';

type TutorialTabId = 'cangjie' | 'quick' | 'exceptions' | 'english';

export interface TutorialPageProps {
  readonly className?: string;
}

const TUTORIAL_TABS: readonly {
  readonly id: TutorialTabId;
  readonly label: string;
  readonly subtitle: string;
}[] = [
  {
    id: 'cangjie',
    label: '倉頡第五代入門',
    subtitle: '掌握二十四個基本字根、點擊檢視完整輔助字形與五大取碼原則，建立穩固肌肉記憶。',
  },
  {
    id: 'quick',
    label: '速成入門',
    subtitle: '只需掌握「首碼＋尾碼」與選字節奏，零負擔快速上手繁體中文輸入。',
  },
  {
    id: 'exceptions',
    label: '例外字與標點',
    subtitle: '徹底搞懂易錯字首（礻 vs 衤）、複合字、特殊重疊字、難字（X 鍵）與全形標點（ZX）。',
  },
  {
    id: 'english',
    label: '英文盲打指法',
    subtitle: '透過彩色十指分區鍵盤與 ASDF / JKL; 基準定位，養成不看鍵盤的流暢手感。',
  },
];

export const TutorialPage: React.FC<TutorialPageProps> = ({ className = '' }) => {
  const [activeTab, setActiveTab] = useState<TutorialTabId>('cangjie');
  const navigate = useNavigate();

  const currentTabMeta = TUTORIAL_TABS.find((t) => t.id === activeTab) ?? TUTORIAL_TABS[0];

  const handleTryCharacter = (char: string) => {
    const state: PracticeLocationState = {
      mode: 'cangjie',
      category: 'free',
      customText: `${char}${char}${char}${char} ${char}${char}${char}${char}`,
      customLabel: `單字拆碼實戰「${char}」`,
    };
    navigate('/', { state });
  };

  const handleStartTopicDrill = (text: string, label: string) => {
    const state: PracticeLocationState = {
      mode: 'cangjie',
      category: 'free',
      customText: text,
      customLabel: label,
    };
    navigate('/', { state });
  };

  const handleStartQuickPractice = () => {
    const state: PracticeLocationState = {
      mode: 'quick',
      category: 'level2',
    };
    navigate('/levels', { state });
  };

  const handleStartEnglishDrill = () => {
    const state: PracticeLocationState = {
      mode: 'english',
      category: 'level1',
    };
    navigate('/levels', { state });
  };

  return (
    <main className={`flex-1 w-full max-w-stage-max mx-auto px-4 sm:px-6 py-8 ${className}`}>
      {/* Centered Tab Pill Bar */}
      <div className="flex flex-col items-center text-center mb-10">
        <div
          className="inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-pill bg-panel dark:bg-panel border border-hairline/60 dark:border-hairline/60 mb-4"
          role="tablist"
          aria-label="新手教學分頁"
        >
          {TUTORIAL_TABS.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-key text-xs sm:text-sm font-medium transition-all ${
                  active
                    ? 'bg-accent dark:bg-accent text-accent-ink dark:text-accent-ink font-semibold'
                    : 'text-subtle dark:text-subtle hover:text-ink dark:hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="text-sm text-subtle dark:text-subtle max-w-2xl">
          {currentTabMeta.subtitle}
        </p>
      </div>

      {/* Tab Content */}
      {activeTab === 'cangjie' && <CangjieIntroTab onTryCharacter={handleTryCharacter} />}
      {activeTab === 'quick' && <QuickIntroTab onStartQuickPractice={handleStartQuickPractice} />}
      {activeTab === 'exceptions' && (
        <ExceptionsPunctuationTab
          onStartTopicDrill={handleStartTopicDrill}
          onTryCharacter={handleTryCharacter}
        />
      )}
      {activeTab === 'english' && (
        <EnglishTouchTypingTab onStartEnglishDrill={handleStartEnglishDrill} />
      )}
    </main>
  );
};

export default TutorialPage;
