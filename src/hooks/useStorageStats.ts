import { useCallback, useMemo, useState } from 'react';
import {
  computeKeyHeatMetrics,
  computeModeSummary,
  DEFAULT_STORED_DATA,
  getSortedMistakes,
  loadPreferences,
  loadStoredData,
  savePreferences,
  saveStoredData,
} from '../engine/statsEngine';
import type {
  CangjieVersion,
  InputMode,
  MistakeNotebookItem,
  SessionRecord,
  StoredTypingData,
  TypingPreferences,
} from '../types/typing';

export interface KeystrokeLog {
  readonly key: string;
  readonly isError: boolean;
  readonly reactionMs: number;
}

export function useStorageStats() {
  const [data, setData] = useState<StoredTypingData>(() => loadStoredData());
  const [prefs, setPrefs] = useState<TypingPreferences>(() => loadPreferences());

  const updatePreferences = useCallback((patch: Partial<TypingPreferences>) => {
    setPrefs((prev) => {
      const next: TypingPreferences = { ...prev, ...patch };
      savePreferences(next);
      return next;
    });
  }, []);

  const toggleSound = useCallback(() => {
    updatePreferences({ soundEnabled: !prefs.soundEnabled });
  }, [prefs.soundEnabled, updatePreferences]);

  const toggleHints = useCallback(() => {
    updatePreferences({ showHints: !prefs.showHints });
  }, [prefs.showHints, updatePreferences]);

  const setCangjieVersion = useCallback(
    (version: CangjieVersion) => {
      updatePreferences({ cangjieVersion: version });
    },
    [updatePreferences]
  );

  const markOnboardingSeen = useCallback(() => {
    updatePreferences({ hasSeenOnboarding: true });
  }, [updatePreferences]);

  const recordCompletedSession = useCallback(
    (
      session: SessionRecord,
      keystrokeLogs: readonly KeystrokeLog[],
      charWeaknessUpdates: readonly {
        readonly char: string;
        readonly errorCount: number;
        readonly isSlow: boolean;
        readonly reactionMs: number;
      }[]
    ) => {
      setData((prev) => {
        const nextSessions = [...prev.sessions, session].slice(-120);

        const nextKeyStats = { ...prev.keyStats };
        for (const log of keystrokeLogs) {
          const upper = log.key.toUpperCase();
          if (!/^[A-Z]$/.test(upper)) continue;
          const existing = nextKeyStats[upper] ?? {
            key: upper,
            attempts: 0,
            errors: 0,
            totalReactionMs: 0,
          };
          nextKeyStats[upper] = {
            key: upper,
            attempts: existing.attempts + 1,
            errors: existing.errors + (log.isError ? 1 : 0),
            totalReactionMs: existing.totalReactionMs + Math.min(4500, Math.max(50, log.reactionMs)),
          };
        }

        const nextMistakes: Record<string, MistakeNotebookItem> = { ...prev.mistakes };
        for (const item of charWeaknessUpdates) {
          if (item.errorCount === 0 && !item.isSlow) continue;
          const id = `${session.mode}:${item.char}`;
          const existing = nextMistakes[id];
          if (existing) {
            const totalEvents = existing.errorCount + existing.slowCount + 1;
            const avgReactionMs = Math.round(
              (existing.avgReactionMs * (totalEvents - 1) + item.reactionMs) / totalEvents
            );
            nextMistakes[id] = {
              ...existing,
              errorCount: existing.errorCount + item.errorCount,
              slowCount: existing.slowCount + (item.isSlow ? 1 : 0),
              lastMistakeAt: session.timestamp,
              avgReactionMs,
            };
          } else {
            nextMistakes[id] = {
              char: item.char,
              mode: session.mode,
              errorCount: item.errorCount,
              slowCount: item.isSlow ? 1 : 0,
              lastMistakeAt: session.timestamp,
              avgReactionMs: Math.round(item.reactionMs),
            };
          }
        }

        const updated: StoredTypingData = {
          sessions: nextSessions,
          keyStats: nextKeyStats,
          mistakes: nextMistakes,
        };
        saveStoredData(updated);
        return updated;
      });
    },
    []
  );

  const removeMistakeItem = useCallback((mode: InputMode, char: string) => {
    setData((prev) => {
      const nextMistakes = { ...prev.mistakes };
      delete nextMistakes[`${mode}:${char}`];
      const updated: StoredTypingData = { ...prev, mistakes: nextMistakes };
      saveStoredData(updated);
      return updated;
    });
  }, []);

  const clearAllStats = useCallback(() => {
    saveStoredData(DEFAULT_STORED_DATA);
    setData(DEFAULT_STORED_DATA);
  }, []);

  const keyHeatMetrics = useMemo(() => computeKeyHeatMetrics(data.keyStats), [data.keyStats]);

  const getWeakTargetChars = useCallback(
    (mode: InputMode): readonly string[] => {
      const sorted = getSortedMistakes(data.mistakes, mode);
      if (sorted.length > 0) {
        return sorted.slice(0, 14).map((m) => m.char);
      }
      // Fallback: derive weak keys from heatmap
      return Object.values(keyHeatMetrics)
        .filter((k) => k.heatLevel === 'weak' || k.heatLevel === 'moderate')
        .sort((a, b) => b.errorRate - a.errorRate)
        .slice(0, 10)
        .map((k) => k.key);
    },
    [data.mistakes, keyHeatMetrics]
  );

  return {
    data,
    prefs,
    keyHeatMetrics,
    toggleSound,
    toggleHints,
    setCangjieVersion,
    markOnboardingSeen,
    recordCompletedSession,
    removeMistakeItem,
    clearAllStats,
    getWeakTargetChars,
    computeModeSummary: (mode: InputMode) => computeModeSummary(data.sessions, mode),
    getSortedMistakes: (mode?: InputMode) => getSortedMistakes(data.mistakes, mode),
  } as const;
}
