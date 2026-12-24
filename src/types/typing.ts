export type InputMode = 'cangjie' | 'quick' | 'english';

export type CangjieVersion = 'cj5' | 'cj3';

export type PracticeCategory = 'free' | 'level1' | 'level2' | 'level3' | 'weakness';

export type TimerPreset = 30 | 60 | 180 | 0; // 0 = unlimited

export type ThemeMode = 'dark' | 'light';

export type FingerZone =
  | 'left-pinky'
  | 'left-ring'
  | 'left-middle'
  | 'left-index'
  | 'right-index'
  | 'right-middle'
  | 'right-ring'
  | 'right-pinky'
  | 'thumb';

export type RadicalCategory = 'philosophy' | 'strokes' | 'body' | 'shapes' | 'special';

export type EntryTag =
  | 'diff'
  | 'difficult'
  | 'compound'
  | 'special'
  | 'confusedPrefix'
  | 'punctuation';

export interface CangjieRadical {
  readonly key: string; // Uppercase A-Z
  readonly radical: string; // e.g., '日'
  readonly category: RadicalCategory;
  readonly mnemonic: string;
  readonly auxiliaryShapes: readonly string[];
  readonly exampleChars: readonly string[];
  readonly finger: FingerZone;
  readonly row: 0 | 1 | 2;
}

export interface CangjieEntry {
  readonly char: string;
  readonly cj5: string; // Uppercase A-Z sequence, e.g., 'MWSL'
  readonly cj3?: string; // Only when CJ3 differs from CJ5, e.g., 'MWYL'
  readonly diffNote?: string; // Short explanation of CJ5 vs CJ3 diff
  readonly structureNote?: string; // e.g., '字首 礻(IF) + 字身 畐(MRW)'
  readonly tags?: readonly EntryTag[];
  readonly level: 1 | 2 | 3;
  readonly frequencyRank?: number; // Lower = more common (for Sucheng candidate ordering)
}

export interface TypingTargetItem {
  readonly char: string;
  readonly expectedKeys: string; // CJ5/CJ3 full code, Quick head+tail, or English char
  readonly isSpace?: boolean;
}

export interface MistypedCharSummary {
  readonly char: string;
  readonly expectedCode: string;
  readonly radicals: string;
  readonly errorCount: number;
  readonly avgReactionMs: number;
}

export interface SessionRecord {
  readonly id: string;
  readonly timestamp: number;
  readonly mode: InputMode;
  readonly cangjieVersion: CangjieVersion;
  readonly category: PracticeCategory;
  readonly timerPreset: TimerPreset;
  readonly speed: number; // CPM for Chinese, WPM for English
  readonly accuracy: number; // 0-100
  readonly durationSec: number;
  readonly totalChars: number;
  readonly correctChars: number;
  readonly errorChars: number;
  readonly maxCombo: number;
  readonly weakChars: readonly MistypedCharSummary[];
}

export interface KeyTelemetry {
  readonly key: string; // Uppercase A-Z
  readonly attempts: number;
  readonly errors: number;
  readonly totalReactionMs: number;
}

export interface MistakeNotebookItem {
  readonly char: string;
  readonly mode: InputMode;
  readonly errorCount: number;
  readonly slowCount: number;
  readonly lastMistakeAt: number;
  readonly avgReactionMs: number;
}

export interface StoredTypingData {
  readonly sessions: readonly SessionRecord[];
  readonly keyStats: Readonly<Record<string, KeyTelemetry>>;
  readonly mistakes: Readonly<Record<string, MistakeNotebookItem>>;
}

export interface TypingPreferences {
  readonly soundEnabled: boolean;
  readonly showHints: boolean;
  readonly cangjieVersion: CangjieVersion;
  readonly hasSeenOnboarding: boolean;
}

export interface DecompositionStep {
  readonly stepNumber: number;
  readonly partLabel: string; // e.g., '字首 (1/1)' or '字身 (1/3)'
  readonly radical: string;
  readonly key: string;
  readonly explanation: string;
  readonly auxNote?: string;
}

export interface TutorialCharacterDemo {
  readonly char: string;
  readonly structure: string; // e.g., '分割字・左右結構'
  readonly cj5: string;
  readonly cj3?: string;
  readonly quickCode: string;
  readonly summary: string;
  readonly steps: readonly DecompositionStep[];
}
