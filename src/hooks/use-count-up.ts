"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./use-reduced-motion";

const easeOutExpo = (t: number): number =>
  t === 1 ? 1 : 1 - Math.pow(2, -10 * t);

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
  const [value, setValue] = useState<string>(() => format(0));
  const [isComplete, setIsComplete] = useState(reducedMotion);
  const startedRef = useRef(reducedMotion);
  const endRef = useRef(end);
  endRef.current = end;

  function format(v: number): string {
    const fixed = v.toFixed(decimals);
    return `${prefix}${fixed}${suffix}`;
  }

  useEffect(() => {
    if (reducedMotion) {
      setValue(format(endRef.current));
      setIsComplete(true);
      return;
    }

    const start = (): void => {
      if (startedRef.current) return;
      startedRef.current = true;
      const startTime = performance.now();

      const tick = (now: number): void => {
        const progress = Math.min((now - startTime) / (duration * 1000), 1);
        setValue(format(endRef.current * easeOutExpo(progress)));
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          setValue(format(endRef.current));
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
  }, [duration, startOnView, reducedMotion]);

  return { ref, value, isComplete };
}
