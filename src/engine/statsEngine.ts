import type {
  InputMode,
  KeyTelemetry,
  MistakeNotebookItem,
  SessionRecord,
  StoredTypingData,
  TypingPreferences,
} from '../types/typing';

const STATS_STORAGE_KEY = 'cj5_typing_stats_v1';
const PREFS_STORAGE_KEY = 'cj5_typing_prefs_v1';

export const DEFAULT_STORED_DATA: StoredTypingData = {
  sessions: [],
  keyStats: {},
  mistakes: {},
};

export const DEFAULT_PREFERENCES: TypingPreferences = {
  soundEnabled: true,
  showHints: true,
  cangjieVersion: 'cj5',
  hasSeenOnboarding: false,
};

export function loadStoredData(): StoredTypingData {
  try {
    const raw = localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) return DEFAULT_STORED_DATA;
    const parsed = JSON.parse(raw) as Partial<StoredTypingData>;
    return {
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      keyStats: parsed.keyStats && typeof parsed.keyStats === 'object' ? parsed.keyStats : {},
      mistakes: parsed.mistakes && typeof parsed.mistakes === 'object' ? parsed.mistakes : {},
    };
  } catch {
    return DEFAULT_STORED_DATA;
  }
}

export function saveStoredData(data: StoredTypingData): void {
  try {
    localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadPreferences(): TypingPreferences {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<TypingPreferences>;
    return {
      soundEnabled: parsed.soundEnabled ?? DEFAULT_PREFERENCES.soundEnabled,
      showHints: parsed.showHints ?? DEFAULT_PREFERENCES.showHints,
      cangjieVersion: parsed.cangjieVersion === 'cj3' ? 'cj3' : 'cj5',
      hasSeenOnboarding: parsed.hasSeenOnboarding ?? DEFAULT_PREFERENCES.hasSeenOnboarding,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(prefs: TypingPreferences): void {
  try {
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors
  }
}

export interface KeyHeatMetrics {
  readonly key: string;
  readonly attempts: number;
  readonly errors: number;
  readonly errorRate: number; // 0-100
  readonly avgReactionMs: number;
  readonly heatLevel: 'idle' | 'mastered' | 'moderate' | 'weak';
}

export function computeKeyHeatMetrics(
  keyStats: Readonly<Record<string, KeyTelemetry>>
): Readonly<Record<string, KeyHeatMetrics>> {
  const result: Record<string, KeyHeatMetrics> = {};
  for (const [k, stat] of Object.entries(keyStats)) {
    const attempts = Math.max(0, stat.attempts);
    const errors = Math.max(0, stat.errors);
    const errorRate = attempts > 0 ? Math.round((errors / attempts) * 100) : 0;
    const avgReactionMs = attempts > 0 ? Math.round(stat.totalReactionMs / attempts) : 0;

    let heatLevel: KeyHeatMetrics['heatLevel'] = 'idle';
    if (attempts >= 2) {
      if (errorRate >= 18 || avgReactionMs >= 680) {
        heatLevel = 'weak';
      } else if (errorRate >= 7 || avgReactionMs >= 430) {
        heatLevel = 'moderate';
      } else {
        heatLevel = 'mastered';
      }
    }

    result[k.toUpperCase()] = {
      key: k.toUpperCase(),
      attempts,
      errors,
      errorRate,
      avgReactionMs,
      heatLevel,
    };
  }
  return result;
}

export interface ModeSummaryStats {
  readonly bestSpeed: number;
  readonly avgAccuracy: number;
  readonly totalDurationSec: number;
  readonly sessionCount: number;
  readonly speedUnit: 'CPM' | 'WPM';
}

export function computeModeSummary(
  sessions: readonly SessionRecord[],
  mode: InputMode
): ModeSummaryStats {
  const filtered = sessions.filter((s) => s.mode === mode);
  const speedUnit: 'CPM' | 'WPM' = mode === 'english' ? 'WPM' : 'CPM';
  if (filtered.length === 0) {
    return {
      bestSpeed: 0,
      avgAccuracy: 0,
      totalDurationSec: 0,
      sessionCount: 0,
      speedUnit,
    };
  }
  const bestSpeed = Math.max(...filtered.map((s) => s.speed));
  const avgAccuracy =
    Math.round((filtered.reduce((acc, s) => acc + s.accuracy, 0) / filtered.length) * 10) / 10;
  const totalDurationSec = filtered.reduce((acc, s) => acc + s.durationSec, 0);

  return {
    bestSpeed,
    avgAccuracy,
    totalDurationSec,
    sessionCount: filtered.length,
    speedUnit,
  };
}

export function formatDurationLabel(totalSec: number): string {
  if (totalSec <= 0) return '0m';
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = Math.floor(totalSec % 60);
  if (hrs > 0) return `${hrs}h ${mins}m`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

export function getSortedMistakes(
  mistakes: Readonly<Record<string, MistakeNotebookItem>>,
  mode?: InputMode
): readonly MistakeNotebookItem[] {
  return Object.values(mistakes)
    .filter((item) => (!mode ? true : item.mode === mode))
    .sort((a, b) => {
      const scoreA = a.errorCount * 3 + a.slowCount;
      const scoreB = b.errorCount * 3 + b.slowCount;
      if (scoreB !== scoreA) return scoreB - scoreA;
      return b.lastMistakeAt - a.lastMistakeAt;
    });
}
