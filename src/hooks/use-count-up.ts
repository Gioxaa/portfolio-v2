"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./use-reduced-motion";

const easeOutExpo = (t: number): number =>
  t === 1 ? 1 : 1 - Math.pow(2, -10 * t);

const formatCount = (value: number, prefix: string, suffix: string, decimals: number): string =>
  `${prefix}${value.toFixed(decimals)}${suffix}`;

export interface UseCountUpOptions {
  end: number;
  duration?: number;
  startOnView?: boolean;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export function useCountUp({
  end,
  duration = 1.8,
  startOnView = true,
  prefix = "",
  suffix = "",
  decimals = 0,
}: UseCountUpOptions) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [value, setValue] = useState<string>(() => formatCount(0, prefix, suffix, decimals));
  const [isComplete, setIsComplete] = useState(reducedMotion);
  const startedRef = useRef(reducedMotion);
  const endRef = useRef(end);

  useEffect(() => {
    endRef.current = end;
  }, [end]);

  useEffect(() => {
    if (reducedMotion) {
      setValue(formatCount(endRef.current, prefix, suffix, decimals));
      setIsComplete(true);
      return;
    }

    const start = (): void => {
      if (startedRef.current) return;
      startedRef.current = true;
      const startTime = performance.now();

      const tick = (now: number): void => {
        const progress = Math.min((now - startTime) / (duration * 1000), 1);
        setValue(formatCount(endRef.current * easeOutExpo(progress), prefix, suffix, decimals));
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          setValue(formatCount(endRef.current, prefix, suffix, decimals));
          setIsComplete(true);
        }
      };

      requestAnimationFrame(tick);
    };

    if (!startOnView) {
      start();
      return;
    }

    const el = ref.current;
    if (!el) {
      start();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          start();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [duration, startOnView, reducedMotion, prefix, suffix, decimals]);

  return { ref, value, isComplete };
}
