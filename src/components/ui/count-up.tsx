"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { useCountUp } from "@/hooks/use-count-up";

export interface CountUpProps extends React.HTMLAttributes<HTMLSpanElement> {
  end: number;
  duration?: number;
  startOnView?: boolean;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export const CountUp = forwardRef<HTMLSpanElement, CountUpProps>(
  ({ end, duration, startOnView, prefix, suffix, decimals, className, ...props }, ref) => {
    const { ref: countRef, value } = useCountUp({
      end,
      duration,
      startOnView,
      prefix,
      suffix,
      decimals,
    });

    const mergedRef = (node: HTMLSpanElement | null) => {
      countRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    };

    return (
      <span ref={mergedRef} className={cn("tabular-nums", className)} {...props}>
        {value}
      </span>
    );
  }
);
CountUp.displayName = "CountUp";
