import { ALL_DICTIONARY_ENTRIES, getCangjieCode, getQuickCode } from '../data/cangjieDict';
import { keysToRadicals } from '../data/cangjieRadicals';
import type { CangjieVersion, InputMode } from '../types/typing';

export interface SuchengCandidateResult {
  readonly code: string;
  readonly candidates: readonly string[];
  readonly targetIndex: number; // 0-based index of targetChar in candidates
}

/** 取得目標字元於當前輸入模式下預期要按的按鍵序列 */
export function getExpectedSequence(
  char: string,
  mode: InputMode,
  version: CangjieVersion
): string {
  if (mode === 'english') {
    return char;
  }
  if (mode === 'quick') {
    return getQuickCode(char, version);
  }
  return getCangjieCode(char, version);
}

/** 取得目標漢字在當前模式下的字根中文顯示 */
export function getExpectedRadicals(
  char: string,
  mode: InputMode,
  version: CangjieVersion
): string {
  if (mode === 'english') return char;
  const code = getExpectedSequence(char, mode, version);
  return keysToRadicals(code);
}

/** 產生速成（簡易）模式重碼選字列（最多 9 個候選字，保證包含目標字） */
export function getSuchengCandidates(
  quickCode: string,
  targetChar: string,
  version: CangjieVersion
): SuchengCandidateResult {
  const upperCode = quickCode.toUpperCase();
  const matched = ALL_DICTIONARY_ENTRIES.filter(
    (entry) => getQuickCode(entry.char, version) === upperCode
  ).sort((a, b) => (a.frequencyRank ?? 50) - (b.frequencyRank ?? 50));

  const list = matched.map((e) => e.char);
  let targetIndex = list.indexOf(targetChar);

  let topList: string[];
  if (targetIndex === -1) {
    topList = [targetChar, ...list.slice(0, 8)];
    targetIndex = 0;
  } else if (targetIndex >= 9) {
    // Ensure targetChar is reachable with keys 1-9
    topList = [...list.slice(0, 4), targetChar, ...list.slice(4, 8)];
    targetIndex = 4;
  } else {
    topList = list.slice(0, 9);
  }

  return {
    code: upperCode,
    candidates: topList,
    targetIndex,
  };
}

/** 計算虛擬鍵盤應該高亮的下一個目標按鍵（大寫 A-Z、SPACE、數字 1-9 或 BACKSPACE） */
export function getNextTargetKey(params: {
  readonly targetChar: string;
  readonly mode: InputMode;
  readonly version: CangjieVersion;
  readonly radicalBuffer: string;
  readonly suchengWaitingPick: boolean;
  readonly suchengTargetIndex: number;
}): string | null {
  const {
    targetChar,
    mode,
    version,
    radicalBuffer,
    suchengWaitingPick,
    suchengTargetIndex,
  } = params;

  if (!targetChar) return null;

  if (mode === 'english') {
    return targetChar === ' ' ? 'SPACE' : targetChar.toUpperCase();
  }

  if (mode === 'quick' && suchengWaitingPick) {
    return suchengTargetIndex === 0 ? 'SPACE' : String(suchengTargetIndex + 1);
  }

  const expected = getExpectedSequence(targetChar, mode, version);
  if (!expected) return null;

  // If user mistyped in buffer, guide them to press Backspace
  if (radicalBuffer.length > 0 && !expected.startsWith(radicalBuffer)) {
    return 'BACKSPACE';
  }

  const nextIdx = radicalBuffer.length;
  return expected[nextIdx] ?? null;
}
