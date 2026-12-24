import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getCangjieCode, getQuickCode } from '../data/cangjieDict';
import { keysToRadicals } from '../data/cangjieRadicals';
import { generateChinesePracticeText, generateEnglishPracticeText } from '../data/practiceSets';
import {
  getExpectedRadicals,
  getExpectedSequence,
  getNextTargetKey,
  getSuchengCandidates,
} from '../engine/cangjieEngine';
import { soundEngine } from '../engine/soundEngine';
import type {
  CangjieVersion,
  InputMode,
  MistypedCharSummary,
  PracticeCategory,
  SessionRecord,
  TimerPreset,
} from '../types/typing';
import type { KeystrokeLog } from './useStorageStats';

export type SessionStatus = 'idle' | 'running' | 'paused' | 'finished';

export type CharStatus = 'untyped' | 'correct' | 'error';

export interface UseTypingSessionOptions {
  readonly mode: InputMode;
  readonly category: PracticeCategory;
  readonly timerPreset: TimerPreset;
  readonly cangjieVersion: CangjieVersion;
  readonly soundEnabled: boolean;
  readonly customTargetText?: string | null;
  readonly weakCharsForDrill?: readonly string[];
  readonly onKeystrokeActivity?: () => void;
  readonly onSessionComplete?: (
    record: SessionRecord,
    keyLogs: readonly KeystrokeLog[],
    charWeaknesses: readonly {
      readonly char: string;
      readonly errorCount: number;
      readonly isSlow: boolean;
      readonly reactionMs: number;
    }[]
  ) => void;
}

interface CharPerfTracker {
  errors: number;
  reactionMs: number;
  count: number;
}

function buildPassage(
  mode: InputMode,
  category: PracticeCategory,
  customText?: string | null,
  weakChars: readonly string[] = []
): string {
  if (customText && customText.trim().length > 0) {
    return customText.trim();
  }
  if (mode === 'english') {
    return generateEnglishPracticeText(category, weakChars);
  }
  return generateChinesePracticeText(category, weakChars);
}

/** Find next non-space index for Chinese modes (spaces are visual phrase dividers) */
function findNextActiveIndex(text: string, startIndex: number, mode: InputMode): number {
  if (mode === 'english') return startIndex;
  let idx = startIndex;
  while (idx < text.length && text[idx] === ' ') {
    idx += 1;
  }
  return idx;
}

export function useTypingSession(options: UseTypingSessionOptions) {
  const {
    mode,
    category,
    timerPreset,
    cangjieVersion,
    soundEnabled,
    customTargetText,
    weakCharsForDrill = [],
    onKeystrokeActivity,
    onSessionComplete,
  } = options;

  const [passage, setPassage] = useState<string>(() =>
    buildPassage(mode, category, customTargetText, weakCharsForDrill)
  );
  const [cursorIndex, setCursorIndex] = useState<number>(() =>
    findNextActiveIndex(passage, 0, mode)
  );
  const [charStatuses, setCharStatuses] = useState<CharStatus[]>(() =>
    Array.from({ length: passage.length }, () => 'untyped')
  );
  const [status, setStatus] = useState<SessionStatus>('idle');
  const [radicalBuffer, setRadicalBuffer] = useState<string>('');
  const [bufferHasError, setBufferHasError] = useState<boolean>(false);

  // Sucheng (Quick) candidate bar state
  const [suchengWaitingPick, setSuchengWaitingPick] = useState<boolean>(false);

  // Timer & metrics
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [totalKeystrokes, setTotalKeystrokes] = useState<number>(0);
  const [errorKeystrokes, setErrorKeystrokes] = useState<number>(0);
  const [completedCharsCount, setCompletedCharsCount] = useState<number>(0);
  const [errorCharsCount, setErrorCharsCount] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [maxCombo, setMaxCombo] = useState<number>(0);

  // Tactile feedback states for virtual keyboard
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const [errorFlashKey, setErrorFlashKey] = useState<string | null>(null);

  // Completed session settlement
  const [lastResult, setLastResult] = useState<SessionRecord | null>(null);

  // Internal telemetry refs (avoid re-renders on every ms)
  const startTimeRef = useRef<number | null>(null);
  const accumulatedMsRef = useRef<number>(0);
  const lastKeyTimeRef = useRef<number>(Date.now());
  const charStartTimeRef = useRef<number>(Date.now());
  const lastAutoCommitAtRef = useRef<number>(0);
  const currentCharHadErrorRef = useRef<boolean>(false);
  const keyLogsRef = useRef<KeystrokeLog[]>([]);
  const charPerfRef = useRef<Map<string, CharPerfTracker>>(new Map());
  const pressTimerRef = useRef<number | null>(null);
  const errorTimerRef = useRef<number | null>(null);
  const finishLockRef = useRef<boolean>(false);

  const resetSession = useCallback(
    (overrideText?: string | null) => {
      const nextText = buildPassage(
        mode,
        category,
        overrideText !== undefined ? overrideText : customTargetText,
        weakCharsForDrill
      );
      setPassage(nextText);
      setCursorIndex(findNextActiveIndex(nextText, 0, mode));
      setCharStatuses(Array.from({ length: nextText.length }, () => 'untyped'));
      setStatus('idle');
      setRadicalBuffer('');
      setBufferHasError(false);
      setSuchengWaitingPick(false);
      setElapsedSec(0);
      setTotalKeystrokes(0);
      setErrorKeystrokes(0);
      setCompletedCharsCount(0);
      setErrorCharsCount(0);
      setCombo(0);
      setMaxCombo(0);
      setLastResult(null);

      startTimeRef.current = null;
      accumulatedMsRef.current = 0;
      lastKeyTimeRef.current = Date.now();
      charStartTimeRef.current = Date.now();
      lastAutoCommitAtRef.current = 0;
      currentCharHadErrorRef.current = false;
      keyLogsRef.current = [];
      charPerfRef.current = new Map();
      finishLockRef.current = false;
    },
    [mode, category, customTargetText, weakCharsForDrill]
  );

  // Reset whenever mode / category / timerPreset / version / customTargetText changes
  useEffect(() => {
    resetSession();
  }, [mode, category, timerPreset, cangjieVersion, customTargetText]);

  const currentChar = passage[cursorIndex] ?? '';

  const suchengInfo = useMemo(() => {
    if (mode !== 'quick' || !suchengWaitingPick || !currentChar) return null;
    const expected = getQuickCode(currentChar, cangjieVersion);
    return getSuchengCandidates(expected, currentChar, cangjieVersion);
  }, [mode, suchengWaitingPick, currentChar, cangjieVersion]);

  const expectedCode = useMemo(() => {
    if (!currentChar) return '';
    return getExpectedSequence(currentChar, mode, cangjieVersion);
  }, [currentChar, mode, cangjieVersion]);

  const expectedRadicals = useMemo(() => {
    if (!currentChar) return '';
    return getExpectedRadicals(currentChar, mode, cangjieVersion);
  }, [currentChar, mode, cangjieVersion]);

  const nextHighlightKey = useMemo(
    () =>
      getNextTargetKey({
        targetChar: currentChar,
        mode,
        version: cangjieVersion,
        radicalBuffer,
        suchengWaitingPick,
        suchengTargetIndex: suchengInfo?.targetIndex ?? 0,
      }),
    [currentChar, mode, cangjieVersion, radicalBuffer, suchengWaitingPick, suchengInfo]
  );

  const finalizeSession = useCallback(
    (finalDurationSec: number, finalCompleted: number, finalErrors: number, finalMaxCombo: number) => {
      if (finishLockRef.current) return;
      finishLockRef.current = true;

      setStatus('finished');
      setRadicalBuffer('');
      setSuchengWaitingPick(false);

      const safeDuration = Math.max(1, finalDurationSec);
      const minutes = safeDuration / 60;
      const speed =
        mode === 'english'
          ? Math.round(finalCompleted / 5 / minutes)
          : Math.round(finalCompleted / minutes);

      const totalAttempts = Math.max(1, totalKeystrokes);
      const accuracy = Math.max(
        0,
        Math.min(100, Math.round(((totalAttempts - errorKeystrokes) / totalAttempts) * 1000) / 10)
      );

      // Build mistyped & slow chars summary for settlement card
      const weakSummaries: MistypedCharSummary[] = [];
      const charWeaknessUpdates: {
        char: string;
        errorCount: number;
        isSlow: boolean;
        reactionMs: number;
      }[] = [];

      const slowThresholdMs = mode === 'english' ? 750 : 2100;

      for (const [ch, perf] of charPerfRef.current.entries()) {
        if (ch === ' ') continue;
        const avgMs = Math.round(perf.reactionMs / Math.max(1, perf.count));
        const isSlow = avgMs >= slowThresholdMs;
        if (perf.errors > 0 || isSlow) {
          const code =
            mode === 'english'
              ? ch.toUpperCase()
              : mode === 'quick'
              ? getQuickCode(ch, cangjieVersion)
              : getCangjieCode(ch, cangjieVersion);
          weakSummaries.push({
            char: ch,
            expectedCode: code,
            radicals: mode === 'english' ? ch : keysToRadicals(code),
            errorCount: perf.errors,
            avgReactionMs: avgMs,
          });
          charWeaknessUpdates.push({
            char: ch,
            errorCount: perf.errors,
            isSlow,
            reactionMs: avgMs,
          });
        }
      }

      weakSummaries.sort((a, b) => b.errorCount - a.errorCount || b.avgReactionMs - a.avgReactionMs);

      const record: SessionRecord = {
        id: `sess_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        timestamp: Date.now(),
        mode,
        cangjieVersion,
        category,
        timerPreset,
        speed: Number.isFinite(speed) ? speed : 0,
        accuracy,
        durationSec: Math.round(safeDuration),
        totalChars: finalCompleted,
        correctChars: Math.max(0, finalCompleted - finalErrors),
        errorChars: finalErrors,
        maxCombo: finalMaxCombo,
        weakChars: weakSummaries.slice(0, 12),
      };

      setLastResult(record);
      onSessionComplete?.(record, keyLogsRef.current, charWeaknessUpdates);
    },
    [
      mode,
      cangjieVersion,
      category,
      timerPreset,
      totalKeystrokes,
      errorKeystrokes,
      onSessionComplete,
    ]
  );

  // Countdown / Elapsed timer tick
  useEffect(() => {
    if (status !== 'running') return;
    const interval = window.setInterval(() => {
      if (startTimeRef.current === null) return;
      const now = Date.now();
      const totalMs = accumulatedMsRef.current + (now - startTimeRef.current);
      const secs = totalMs / 1000;
      setElapsedSec(secs);

      if (timerPreset > 0 && secs >= timerPreset) {
        finalizeSession(timerPreset, completedCharsCount, errorCharsCount, maxCombo);
      }
    }, 100);

    return () => window.clearInterval(interval);
  }, [status, timerPreset, completedCharsCount, errorCharsCount, maxCombo, finalizeSession]);

  const flashKeyPress = useCallback((key: string, isError: boolean) => {
    const upper = key === ' ' ? 'SPACE' : key.toUpperCase();
    setPressedKey(upper);
    if (pressTimerRef.current) window.clearTimeout(pressTimerRef.current);
    pressTimerRef.current = window.setTimeout(() => setPressedKey(null), 130);

    if (isError) {
      setErrorFlashKey(upper);
      if (errorTimerRef.current) window.clearTimeout(errorTimerRef.current);
      errorTimerRef.current = window.setTimeout(() => setErrorFlashKey(null), 260);
    }
  }, []);

  const ensureStarted = useCallback(() => {
    if (status === 'idle') {
      const now = Date.now();
      startTimeRef.current = now;
      lastKeyTimeRef.current = now;
      charStartTimeRef.current = now;
      setStatus('running');
    } else if (status === 'paused') {
      const now = Date.now();
      startTimeRef.current = now;
      lastKeyTimeRef.current = now;
      charStartTimeRef.current = now;
      setStatus('running');
    }
  }, [status]);

  const pauseSession = useCallback(() => {
    if (status !== 'running') return;
    if (startTimeRef.current !== null) {
      accumulatedMsRef.current += Date.now() - startTimeRef.current;
      startTimeRef.current = null;
    }
    setStatus('paused');
  }, [status]);

  const resumeSession = useCallback(() => {
    if (status !== 'paused') return;
    const now = Date.now();
    startTimeRef.current = now;
    lastKeyTimeRef.current = now;
    charStartTimeRef.current = now;
    setStatus('running');
  }, [status]);

  const commitCurrentChar = useCallback(
    (hadErrorOnChar: boolean) => {
      const now = Date.now();
      const charDuration = Math.min(8000, Math.max(80, now - charStartTimeRef.current));
      const ch = passage[cursorIndex] ?? '';

      // Record per-char performance
      const prevPerf = charPerfRef.current.get(ch) ?? { errors: 0, reactionMs: 0, count: 0 };
      charPerfRef.current.set(ch, {
        errors: prevPerf.errors + (hadErrorOnChar ? 1 : 0),
        reactionMs: prevPerf.reactionMs + charDuration,
        count: prevPerf.count + 1,
      });

      setCharStatuses((prev) => {
        const next = [...prev];
        next[cursorIndex] = hadErrorOnChar ? 'error' : 'correct';
        return next;
      });

      const nextCompleted = completedCharsCount + 1;
      const nextErrors = errorCharsCount + (hadErrorOnChar ? 1 : 0);
      const nextCombo = hadErrorOnChar ? 0 : combo + 1;
      const nextMaxCombo = Math.max(maxCombo, nextCombo);

      setCompletedCharsCount(nextCompleted);
      setErrorCharsCount(nextErrors);
      setCombo(nextCombo);
      setMaxCombo(nextMaxCombo);
      setRadicalBuffer('');
      setBufferHasError(false);
      setSuchengWaitingPick(false);
      currentCharHadErrorRef.current = false;
      charStartTimeRef.current = now;
      lastAutoCommitAtRef.current = now;

      soundEngine.playCommitTone(soundEnabled, nextCombo);

      const nextIdx = findNextActiveIndex(passage, cursorIndex + 1, mode);

      // Reached end of passage
      if (nextIdx >= passage.length) {
        if (timerPreset > 0 && !customTargetText) {
          // Append another passage seamlessly until countdown finishes
          const extra = buildPassage(mode, category, null, weakCharsForDrill);
          const combined = `${passage} ${extra}`;
          setPassage(combined);
          setCharStatuses((prev) => [
            ...prev,
            ...Array.from({ length: extra.length + 1 }, () => 'untyped' as CharStatus),
          ]);
          setCursorIndex(findNextActiveIndex(combined, passage.length, mode));
        } else {
          const totalSecs =
            startTimeRef.current !== null
              ? (accumulatedMsRef.current + (now - startTimeRef.current)) / 1000
              : Math.max(1, elapsedSec);
          finalizeSession(totalSecs, nextCompleted, nextErrors, nextMaxCombo);
        }
      } else {
        setCursorIndex(nextIdx);
      }
    },
    [
      passage,
      cursorIndex,
      completedCharsCount,
      errorCharsCount,
      combo,
      maxCombo,
      soundEnabled,
      mode,
      timerPreset,
      customTargetText,
      category,
      weakCharsForDrill,
      elapsedSec,
      finalizeSession,
    ]
  );

  const selectSuchengCandidate = useCallback(
    (candidateIndex: number) => {
      if (mode !== 'quick' || !suchengWaitingPick || !suchengInfo) return;
      if (candidateIndex < 0 || candidateIndex >= suchengInfo.candidates.length) return;

      const isMatch = candidateIndex === suchengInfo.targetIndex;
      setTotalKeystrokes((n) => n + 1);
      onKeystrokeActivity?.();

      if (isMatch) {
        commitCurrentChar(currentCharHadErrorRef.current);
      } else {
        setErrorKeystrokes((n) => n + 1);
        setCombo(0);
        currentCharHadErrorRef.current = true;
        soundEngine.playErrorTone(soundEnabled);
        flashKeyPress(String(candidateIndex + 1), true);
      }
    },
    [
      mode,
      suchengWaitingPick,
      suchengInfo,
      onKeystrokeActivity,
      commitCurrentChar,
      soundEnabled,
      flashKeyPress,
    ]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Ignore shortcuts with Ctrl / Meta / Alt
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      // Ignore if typing inside an input/textarea/modal form
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Tab') {
        e.preventDefault();
        resetSession();
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        if (status === 'running') {
          pauseSession();
        } else if (status === 'paused') {
          resumeSession();
        }
        return;
      }

      if (status === 'finished') {
        if (e.key === 'Enter') {
          e.preventDefault();
          resetSession();
        }
        return;
      }

      // Allow Space/Backspace/Letters/Numbers without page scroll
      if (e.key === ' ' || e.key === 'Backspace') {
        e.preventDefault();
      }

      const now = Date.now();
      const reactionMs = Math.min(4500, Math.max(60, now - lastKeyTimeRef.current));

      // ==================== ENGLISH MODE ====================
      if (mode === 'english') {
        if (e.key === 'Backspace') {
          if (cursorIndex > 0) {
            setCursorIndex((i) => Math.max(0, i - 1));
            setCharStatuses((prev) => {
              const next = [...prev];
              next[cursorIndex - 1] = 'untyped';
              return next;
            });
            soundEngine.playKeyClick(soundEnabled);
          }
          return;
        }

        if (e.key.length !== 1) return;
        e.preventDefault();
        ensureStarted();
        onKeystrokeActivity?.();
        lastKeyTimeRef.current = now;

        const target = passage[cursorIndex];
        if (!target) return;

        const isCorrect = e.key === target;
        setTotalKeystrokes((n) => n + 1);
        if (/^[a-zA-Z]$/.test(target)) {
          keyLogsRef.current.push({
            key: target.toUpperCase(),
            isError: !isCorrect,
            reactionMs,
          });
        }

        if (isCorrect) {
          flashKeyPress(e.key, false);
          commitCurrentChar(false);
        } else {
          setErrorKeystrokes((n) => n + 1);
          setCombo(0);
          soundEngine.playErrorTone(soundEnabled);
          flashKeyPress(e.key, true);

          // Record error on current char without forcing user to get stuck or advance?
          // Monkeytype style: mark char red and advance OR block? Wait: advancing on error or marking red:
          // For beginners, marking current char red and letting them fix or type correct key feels clearer,
          // let's record error on this char and highlight error briefly while keeping focus on target!
          currentCharHadErrorRef.current = true;
          const prevPerf = charPerfRef.current.get(target) ?? {
            errors: 0,
            reactionMs: 0,
            count: 0,
          };
          charPerfRef.current.set(target, {
            errors: prevPerf.errors + 1,
            reactionMs: prevPerf.reactionMs + reactionMs,
            count: prevPerf.count + 1,
          });
          setCharStatuses((prev) => {
            const next = [...prev];
            next[cursorIndex] = 'error';
            return next;
          });
        }
        return;
      }

      // ==================== CANGJIE & QUICK (SUCHENG) MODE ====================
      if (e.key === 'Backspace') {
        if (suchengWaitingPick) {
          setSuchengWaitingPick(false);
          setRadicalBuffer((buf) => buf.slice(0, -1));
          setBufferHasError(false);
          soundEngine.playKeyClick(soundEnabled);
          return;
        }
        if (radicalBuffer.length > 0) {
          const nextBuf = radicalBuffer.slice(0, -1);
          setRadicalBuffer(nextBuf);
          setBufferHasError(nextBuf.length > 0 && !expectedCode.startsWith(nextBuf));
          soundEngine.playKeyClick(soundEnabled);
        }
        return;
      }

      // Sucheng candidate picking phase (Space -> #1, 1-9 -> #1..#9)
      if (mode === 'quick' && suchengWaitingPick && suchengInfo) {
        if (e.key === ' ') {
          e.preventDefault();
          selectSuchengCandidate(0);
          return;
        }
        if (/^[1-9]$/.test(e.key)) {
          e.preventDefault();
          selectSuchengCandidate(Number(e.key) - 1);
          return;
        }
      }

      // Gracefully accept trailing Space right after auto-committing a Cangjie char (IME habit!)
      if (e.key === ' ' && radicalBuffer.length === 0) {
        if (now - lastAutoCommitAtRef.current < 380) {
          soundEngine.playKeyClick(soundEnabled);
          return;
        }
        return;
      }

      // Accept A-Z keys (English keyboard direct radical mapping)
      if (!/^[a-zA-Z]$/.test(e.key)) return;
      e.preventDefault();

      ensureStarted();
      onKeystrokeActivity?.();
      lastKeyTimeRef.current = now;

      const pressedUpper = e.key.toUpperCase();
      setTotalKeystrokes((n) => n + 1);

      const expectedAtPos = expectedCode[radicalBuffer.length];
      const nextBuffer = radicalBuffer + pressedUpper;
      const isPrefixValid = expectedCode.startsWith(nextBuffer);

      // Log telemetry against the expected target key for accurate weakness heatmap!
      if (expectedAtPos && /^[A-Z]$/.test(expectedAtPos)) {
        keyLogsRef.current.push({
          key: expectedAtPos,
          isError: !isPrefixValid,
          reactionMs,
        });
      }

      if (!isPrefixValid) {
        setErrorKeystrokes((n) => n + 1);
        setCombo(0);
        currentCharHadErrorRef.current = true;
        setBufferHasError(true);
        soundEngine.playErrorTone(soundEnabled);
        flashKeyPress(pressedUpper, true);
        // Keep buffer clean so beginner doesn't have to spam Backspace on wrong key!
        // Just flash the error key and let them press the right key right away.
        return;
      }

      // Valid prefix keystroke!
      setBufferHasError(false);
      flashKeyPress(pressedUpper, false);

      if (nextBuffer === expectedCode) {
        // Completed the key sequence for this character!
        if (mode === 'quick' && expectedCode.length >= 2) {
          const cand = getSuchengCandidates(expectedCode, currentChar, cangjieVersion);
          if (cand.candidates.length > 1) {
            setRadicalBuffer(nextBuffer);
            setSuchengWaitingPick(true);
            soundEngine.playKeyClick(soundEnabled);
            return;
          }
        }
        commitCurrentChar(currentCharHadErrorRef.current);
      } else {
        setRadicalBuffer(nextBuffer);
        soundEngine.playKeyClick(soundEnabled);
      }
    },
    [
      status,
      mode,
      cursorIndex,
      passage,
      radicalBuffer,
      expectedCode,
      suchengWaitingPick,
      suchengInfo,
      currentChar,
      cangjieVersion,
      soundEnabled,
      resetSession,
      pauseSession,
      resumeSession,
      ensureStarted,
      onKeystrokeActivity,
      flashKeyPress,
      commitCurrentChar,
      selectSuchengCandidate,
    ]
  );

  // Live speed & accuracy calculation
  const liveSpeed = useMemo(() => {
    if (elapsedSec < 1.5 || completedCharsCount === 0) return 0;
    const mins = elapsedSec / 60;
    return mode === 'english'
      ? Math.round(completedCharsCount / 5 / mins)
      : Math.round(completedCharsCount / mins);
  }, [elapsedSec, completedCharsCount, mode]);

  const liveAccuracy = useMemo(() => {
    if (totalKeystrokes === 0) return 100;
    return Math.max(
      0,
      Math.min(100, Math.round(((totalKeystrokes - errorKeystrokes) / totalKeystrokes) * 100))
    );
  }, [totalKeystrokes, errorKeystrokes]);

  const displayTime = useMemo(() => {
    if (timerPreset > 0) {
      return Math.max(0, Math.ceil(timerPreset - elapsedSec));
    }
    return Math.floor(elapsedSec);
  }, [timerPreset, elapsedSec]);

  return {
    passage,
    cursorIndex,
    charStatuses,
    status,
    currentChar,
    expectedCode,
    expectedRadicals,
    radicalBuffer,
    radicalBufferDisplay: keysToRadicals(radicalBuffer),
    bufferHasError,
    suchengWaitingPick,
    suchengInfo,
    nextHighlightKey,
    pressedKey,
    errorFlashKey,
    displayTime,
    elapsedSec,
    liveSpeed,
    liveAccuracy,
    combo,
    maxCombo,
    lastResult,
    handleKeyDown,
    resetSession,
    pauseSession,
    resumeSession,
    selectSuchengCandidate,
  } as const;
}
