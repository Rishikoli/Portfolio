"use client";

import { useEffect, useRef, useState } from "react";

interface TeletypeOptions {
  /** Base typing delay per character in ms (modulated lightly for mechanical feel). */
  baseDelayMs?: number;
  /** Optional trigger key to restart typing even if text stays unchanged. */
  triggerKey?: number | string;
}

/**
 * Mechanical field-teletype typing hook.
 * Types text character by character with subtle cadence variation on spaces/punctuation.
 */
export function useTeletype(
  fullText: string,
  { baseDelayMs = 24, triggerKey = 0 }: TeletypeOptions = {}
) {
  const [state, setState] = useState<{
    text: string;
    trigger: number | string;
    count: number;
  }>({
    text: fullText,
    trigger: triggerKey,
    count: 0,
  });

  const timerRef = useRef<number>(0);
  const completedRunRef = useRef<string | null>(null);

  const activeCount =
    state.text === fullText && state.trigger === triggerKey ? state.count : 0;

  useEffect(() => {
    if (!fullText) return;

    const runKey = `${String(triggerKey)}::${fullText}`;
    if (completedRunRef.current === runKey) return;

    let cancelled = false;
    window.clearTimeout(timerRef.current);

    const step = (current: number) => {
      if (
        cancelled ||
        completedRunRef.current === runKey ||
        current >= fullText.length
      ) {
        return;
      }
      const ch = fullText[current];
      const pause =
        ch === "\n"
          ? baseDelayMs * 4
          : ch === "." || ch === "/" || ch === "·"
          ? baseDelayMs * 2.1
          : ch === " "
          ? baseDelayMs * 0.75
          : baseDelayMs + ((current * 7) % 13);

      timerRef.current = window.setTimeout(() => {
        if (cancelled || completedRunRef.current === runKey) return;
        const nextCount = current + 1;
        setState({ text: fullText, trigger: triggerKey, count: nextCount });
        if (nextCount < fullText.length) {
          step(nextCount);
        }
      }, pause);
    };

    step(0);
    return () => {
      cancelled = true;
      window.clearTimeout(timerRef.current);
    };
  }, [fullText, baseDelayMs, triggerKey]);

  const isTyping = activeCount < fullText.length;

  return {
    typedText: fullText.slice(0, activeCount),
    isTyping,
    completeNow: () => {
      completedRunRef.current = `${String(triggerKey)}::${fullText}`;
      window.clearTimeout(timerRef.current);
      setState({ text: fullText, trigger: triggerKey, count: fullText.length });
    },
  };
}
