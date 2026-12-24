import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RotateCcw } from 'lucide-react';
import { INPUT_MODE_OPTIONS } from '../data/mockData';
import type { KeyHeatMetrics, ModeSummaryStats } from '../engine/statsEngine';
import type {
  CangjieVersion,
  InputMode,
  MistakeNotebookItem,
  SessionRecord,
} from '../types/typing';
import { ProgressTrendChart } from '../components/stats/ProgressTrendChart';
import { SummaryStatCards } from '../components/stats/SummaryStatCards';
import { WeaknessHeatmapSection } from '../components/stats/WeaknessHeatmapSection';
import type { PracticeLocationState } from './PracticePage';

export interface StatsPageProps {
  readonly cangjieVersion: CangjieVersion;
  readonly sessions: readonly SessionRecord[];
  readonly keyHeatMetrics: Readonly<Record<string, KeyHeatMetrics>>;
  readonly computeModeSummary: (mode: InputMode) => ModeSummaryStats;
  readonly getSortedMistakes: (mode?: InputMode) => readonly MistakeNotebookItem[];
  readonly getWeakTargetChars: (mode: InputMode) => readonly string[];
  readonly onRemoveMistake: (mode: InputMode, char: string) => void;
  readonly onClearAllStats: () => void;
}

export const StatsPage: React.FC<StatsPageProps> = ({
  cangjieVersion,
  sessions,
  keyHeatMetrics,
  computeModeSummary,
  getSortedMistakes,
  getWeakTargetChars,
  onRemoveMistake,
  onClearAllStats,
}) => {
  const [selectedMode, setSelectedMode] = useState<InputMode>('cangjie');
  const [confirmClear, setConfirmClear] = useState(false);
  const navigate = useNavigate();

  const summary = computeModeSummary(selectedMode);
  const modeMistakes = getSortedMistakes(selectedMode);

  const handleStartWeaknessDrill = () => {
    const targets = getWeakTargetChars(selectedMode);
    const state: PracticeLocationState = {
      mode: selectedMode,
      category: 'weakness',
      weakChars: targets,
    };
    navigate('/', { state });
  };

  return (
    <main className="flex-1 w-full max-w-stage-max mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Page Header & Mode Filter Pill */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink dark:text-ink">數據與弱點分析</h1>
          <p className="text-xs text-muted dark:text-muted mt-1">
            個人打字表現追蹤 ・ 鍵位反應熱力圖 ・ 錯字本（資料僅存於瀏覽器本機 LocalStorage）
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            className="inline-flex items-center gap-1 p-1 rounded-pill bg-panel dark:bg-panel border border-hairline/60 dark:border-hairline/60"
            role="tablist"
            aria-label="選擇統計模式"
          >
            {INPUT_MODE_OPTIONS.map((opt) => {
              const active = selectedMode === opt.id;
              const label =
                opt.id === 'cangjie'
                  ? cangjieVersion === 'cj5'
                    ? '倉頡五代'
                    : '倉頡三代'
                  : opt.label;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedMode(opt.id)}
                  className={`px-3.5 py-1.5 rounded-key text-xs font-medium transition-colors ${
                    active
                      ? 'bg-accent dark:bg-accent text-accent-ink dark:text-accent-ink font-semibold'
                      : 'text-subtle dark:text-subtle hover:text-ink dark:hover:text-ink'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {sessions.length > 0 && (
            <div>
              {confirmClear ? (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-pill bg-coral/15 border border-coral/50 text-xs">
                  <span className="text-coral dark:text-coral">確定清空？</span>
                  <button
                    type="button"
                    onClick={() => {
                      onClearAllStats();
                      setConfirmClear(false);
                    }}
                    className="font-semibold text-coral dark:text-coral underline"
                  >
                    確認
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="text-muted dark:text-muted ml-1"
                  >
                    取消
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  title="重設本機練習紀錄"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-pill text-xs text-muted dark:text-muted hover:text-coral dark:hover:text-coral hover:bg-panel dark:hover:bg-panel transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>重設紀錄</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 1. Summary Metric Cards */}
      <SummaryStatCards summary={summary} />

      {/* 2. Progress Trend Line Chart */}
      <ProgressTrendChart sessions={sessions} mode={selectedMode} />

      {/* 3. Keyboard Weakness Heatmap & Mistake Notebook */}
      <WeaknessHeatmapSection
        mode={selectedMode}
        cangjieVersion={cangjieVersion}
        keyHeatMetrics={keyHeatMetrics}
        mistakes={modeMistakes}
        onStartWeaknessDrill={handleStartWeaknessDrill}
        onRemoveMistake={onRemoveMistake}
      />
    </main>
  );
};

export default StatsPage;
