import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * 專注模式 Hook：
 * 當使用者開始連續打字時自動進入專注模式（柔和淡化次要導覽列），
 * 移動滑鼠超過微小距離或暫停／結束時立刻恢復顯示。
 */
export function useFocusMode(isTypingActive: boolean) {
  const [isFocusDimmed, setIsFocusDimmed] = useState(false);
  const lastMousePosRef = useRef<{ x: number; y: number } | null>(null);

  const notifyKeystroke = useCallback(() => {
    setIsFocusDimmed(true);
  }, []);

  const exitFocusDim = useCallback(() => {
    setIsFocusDimmed(false);
  }, []);

  useEffect(() => {
    if (!isTypingActive) {
      setIsFocusDimmed(false);
    }
  }, [isTypingActive]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const prev = lastMousePosRef.current;
      if (!prev) {
        lastMousePosRef.current = { x: e.clientX, y: e.clientY };
        return;
      }
      const dist = Math.hypot(e.clientX - prev.x, e.clientY - prev.y);
      if (dist > 14) {
        lastMousePosRef.current = { x: e.clientX, y: e.clientY };
        setIsFocusDimmed(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return {
    isFocusDimmed: isTypingActive && isFocusDimmed,
    notifyKeystroke,
    exitFocusDim,
  } as const;
}
