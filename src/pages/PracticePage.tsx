import React, { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Layers, Sparkles, X } from 'lucide-react';
import { LEVEL_OPTIONS } from '../data/mockData';
import { SPECIALIZED_TOPIC_DRILLS } from '../data/practiceSets';
import { useTypingSession } from '../hooks/useTypingSession';
import type { KeystrokeLog } from '../hooks/useStorageStats';
import type {
  CangjieVersion,
  InputMode,
  PracticeCategory,
  SessionRecord,
  TimerPreset,
} from '../types/typing';
import { LiveMetricsRow } from '../components/typing/LiveMetricsRow';
import { ModeConfigBar } from '../components/typing/ModeConfigBar';
import { SessionResultCard } from '../components/typing/SessionResultCard';
import { TypingStage } from '../components/typing/TypingStage';
import { VirtualKeyboard } from '../components/typing/VirtualKeyboard';

export interface PracticeLocationState {
  readonly mode?: InputMode;
  readonly category?: PracticeCategory;
  readonly customText?: string;
  readonly customLabel?: string;
  readonly weakChars?: readonly string[];
}

export interface PracticePageProps {
  readonly isLevelsView: boolean;
  readonly cangjieVersion: CangjieVersion;
  readonly showHints: boolean;
  readonly soundEnabled: boolean;
  readonly isModalOpen: boolean;
  readonly isFocusDimmed: boolean;
  readonly onToggleHints: () => void;
  readonly onTypingActiveChange: (active: boolean) => void;
  readonly onKeystrokeActivity: () => void;
  readonly onRecordSession: (
    session: SessionRecord,
    keyLogs: readonly KeystrokeLog[],
    charWeaknesses: readonly {
      readonly char: string;
      readonly errorCount: number;
      readonly isSlow: boolean;
      readonly reactionMs: number;
    }[]
  ) => void;
  readonly getWeakTargetChars: (mode: InputMode) => readonly string[];
}

export const PracticePage: React.FC<PracticePageProps> = ({
  isLevelsView,
  cangjieVersion,
  showHints,
  soundEnabled,
  isModalOpen,
  isFocusDimmed,
  onToggleHints,
  onTypingActiveChange,
  onKeystrokeActivity,
  onRecordSession,
  getWeakTargetChars,
}) => {
  const location = useLocation();
  const routeState = (location.state as PracticeLocationState | null) ?? null;

  const [mode, setMode] = useState<InputMode>(routeState?.mode ?? 'cangjie');
  const [category, setCategory] = useState<PracticeCategory>(
    routeState?.category ?? (isLevelsView ? 'level1' : 'free')
  );
  const [timerPreset, setTimerPreset] = useState<TimerPreset>(
    isLevelsView || routeState?.customText ? 0 : 60
  );
  const [customText, setCustomText] = useState<string | null>(routeState?.customText ?? null);
  const [customLabel, setCustomLabel] = useState<string | null>(routeState?.customLabel ?? null);
  const [weakDrillChars, setWeakDrillChars] = useState<readonly string[]>(
    routeState?.weakChars ?? []
  );

  // Sync when navigating between "/" and "/levels" or receiving route state from Tutorial/Stats
  useEffect(() => {
    if (routeState?.mode) setMode(routeState.mode);
    if (routeState?.category) {
      setCategory(routeState.category);
    } else if (isLevelsView) {
      setCategory((prev) => (prev === 'free' || prev === 'weakness' ? 'level1' : prev));
      setTimerPreset(0);
    } else if (!routeState?.customText) {
      setCategory('free');
    }

    if (routeState?.customText) {
      setCustomText(routeState.customText);
      setCustomLabel(routeState.customLabel ?? '指定練習');
      setTimerPreset(0);
    } else {
      setCustomText(null);
      setCustomLabel(null);
    }

    if (routeState?.weakChars && routeState.weakChars.length > 0) {
      setWeakDrillChars(routeState.weakChars);
      setTimerPreset(0);
    }
  }, [location.key, isLevelsView]);

  const effectiveWeakChars =
    category === 'weakness'
      ? weakDrillChars.length > 0
        ? weakDrillChars
        : getWeakTargetChars(mode)
      : [];

  const session = useTypingSession({
    mode,
    category,
    timerPreset,
    cangjieVersion,
    soundEnabled,
    customTargetText: customText,
    weakCharsForDrill: effectiveWeakChars,
    onKeystrokeActivity,
    onSessionComplete: onRecordSession,
  });

  useEffect(() => {
    onTypingActiveChange(session.status === 'running');
  }, [session.status, onTypingActiveChange]);

  // Global physical keyboard listener (disabled when modal is open)
  useEffect(() => {
    if (isModalOpen) return;
    const listener = (e: KeyboardEvent) => session.handleKeyDown(e);
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, [isModalOpen, session.handleKeyDown]);

  const handleVirtualKeyClick = useCallback(
    (key: string) => {
      if (isModalOpen) return;
      const synthetic = new KeyboardEvent('keydown', { key: key === ' ' ? ' ' : key.toLowerCase() });
      session.handleKeyDown(synthetic);
    },
    [isModalOpen, session.handleKeyDown]
  );

  const handleDrillWeakChars = useCallback((chars: readonly string[]) => {
    setCustomText(null);
    setCustomLabel(null);
    setWeakDrillChars(chars);
    setCategory('weakness');
    setTimerPreset(0);
  }, []);

  const handleChangeCategory = useCallback((nextCat: PracticeCategory) => {
    setCustomText(null);
    setCustomLabel(null);
    setCategory(nextCat);
    if (nextCat === 'level1' || nextCat === 'level2') {
      setTimerPreset(0);
    }
  }, []);

  const handleClearCustom = useCallback(() => {
    setCustomText(null);
    setCustomLabel(null);
    setCategory(isLevelsView ? 'level1' : 'free');
  }, [isLevelsView]);

  return (
    <main className="flex-1 w-full max-w-stage-max mx-auto px-4 sm:px-6 py-4 sm:py-6 flex flex-col justify-center gap-6">
      {/* Mode & Timer Capsule Bar */}
      <ModeConfigBar
        mode={mode}
        cangjieVersion={cangjieVersion}
        category={category}
        timerPreset={timerPreset}
        showHints={showHints}
        isLevelsView={isLevelsView}
        isFocusDimmed={isFocusDimmed}
        onChangeMode={(m) => {
          setCustomText(null);
          setCustomLabel(null);
          setMode(m);
        }}
        onChangeCategory={handleChangeCategory}
        onChangeTimer={setTimerPreset}
        onToggleHints={onToggleHints}
      />

      {/* Progressive Levels Overview Strip (only on /levels route) */}
      {isLevelsView && session.status !== 'finished' && (
        <div
          className={`w-full max-w-3xl mx-auto space-y-3 transition-opacity duration-300 ${
            isFocusDimmed ? 'opacity-15 hover:opacity-100' : 'opacity-100'
          }`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {LEVEL_OPTIONS.map((lvl) => {
              const active = category === lvl.id && !customText;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => handleChangeCategory(lvl.id)}
                  className={`text-left p-3.5 rounded-pill border transition-all ${
                    active
                      ? 'bg-elevated dark:bg-elevated border-accent dark:border-accent'
                      : 'bg-panel/60 dark:bg-panel/60 border-hairline/50 dark:border-hairline/50 hover:border-muted'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        active ? 'text-accent dark:text-accent' : 'text-muted dark:text-muted'
                      }`}
                    >
                      {lvl.badge}
                    </span>
                    <Layers
                      className={`w-3.5 h-3.5 ${
                        active ? 'text-accent dark:text-accent' : 'text-muted/60 dark:text-muted/60'
                      }`}
                    />
                  </div>
                  <div className="text-sm font-semibold text-ink dark:text-ink mb-0.5">
                    {lvl.label.replace(/^L\d\s*/, '')}
                  </div>
                  <p className="text-[11px] text-muted dark:text-muted leading-snug line-clamp-2">
                    {lvl.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Specialized Topic Drills (hkcards-inspired focused rule practice) */}
          {mode !== 'english' && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] font-mono text-muted dark:text-muted mr-1">
                專項強化：
              </span>
              {SPECIALIZED_TOPIC_DRILLS.map((topic) => {
                const isSelected = customLabel === topic.title;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    title={topic.description}
                    onClick={() => {
                      setCustomText(topic.text);
                      setCustomLabel(topic.title);
                      setTimerPreset(0);
                    }}
                    className={`px-2.5 py-1 rounded-pill text-xs border transition-colors ${
                      isSelected
                        ? 'bg-accent/15 dark:bg-accent/15 border-accent dark:border-accent text-accent dark:text-accent font-medium'
                        : 'bg-panel/60 dark:bg-panel/60 border-hairline/50 dark:border-hairline/50 text-subtle dark:text-subtle hover:text-ink dark:hover:text-ink hover:border-accent/50'
                    }`}
                  >
                    {topic.title}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Custom / Targeted Drill Context Banner */}
      {(customLabel || category === 'weakness') && session.status !== 'finished' && (
        <div className="w-full max-w-3xl mx-auto flex items-center justify-between px-4 py-2 rounded-pill bg-accent/10 dark:bg-accent/10 border border-accent/40 dark:border-accent/40 text-xs">
          <div className="flex items-center gap-2 text-accent dark:text-accent font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {customLabel
                ? `專屬練習：${customLabel}`
                : '弱點專攻題組：系統已依您的錯字本與熱力圖生成針對性練習'}
            </span>
          </div>
          <button
            type="button"
            onClick={handleClearCustom}
            className="inline-flex items-center gap-1 text-subtle dark:text-subtle hover:text-ink dark:hover:text-ink"
          >
            <span>返回一般練習</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Finished Settlement Card OR Active Typing Workspace */}
      {session.status === 'finished' && session.lastResult ? (
        <SessionResultCard
          result={session.lastResult}
          onRestart={() => session.resetSession()}
          onDrillWeakChars={handleDrillWeakChars}
        />
      ) : (
        <div className="flex flex-col items-center gap-4">
          <LiveMetricsRow
            displayTime={session.displayTime}
            timerPreset={timerPreset}
            liveSpeed={session.liveSpeed}
            liveAccuracy={session.liveAccuracy}
            combo={session.combo}
            mode={mode}
            isActive={session.status === 'running'}
          />

          <TypingStage
            passage={session.passage}
            cursorIndex={session.cursorIndex}
            charStatuses={session.charStatuses}
            status={session.status}
            mode={mode}
            showHints={showHints}
            currentChar={session.currentChar}
            expectedCode={session.expectedCode}
            radicalBuffer={session.radicalBuffer}
            bufferHasError={session.bufferHasError}
            suchengWaitingPick={session.suchengWaitingPick}
            suchengInfo={session.suchengInfo}
            onRestart={() => session.resetSession()}
            onResume={session.resumeSession}
            onSelectCandidate={session.selectSuchengCandidate}
          />

          <VirtualKeyboard
            visualMode="practice"
            showCangjieRadicals={mode !== 'english'}
            showHints={showHints}
            highlightKey={session.nextHighlightKey}
            pressedKey={session.pressedKey}
            errorFlashKey={session.errorFlashKey}
            onKeyClick={handleVirtualKeyClick}
          />
        </div>
      )}
    </main>
  );
};

export default PracticePage;
