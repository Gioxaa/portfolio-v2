"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

export interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  className?: string;
  ariaLabel?: string;
}

export function Sparkline({
  data,
  width = 120,
  height = 40,
  className,
  ariaLabel = "Trend",
  ...rest
}: SparklineProps) {
  const gradientId = useId();

  if (data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const step = width / (data.length - 1);

  const points = data.map((v, i) => {
    const x = i * step;
    const y = height - 4 - ((v - min) / range) * (height - 8);
    return [x, y] as const;
  });

  const line = points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ");
  const area = `${line} L${width},${height} L0,${height} Z`;
  const [lastX, lastY] = points[points.length - 1];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn("block w-full", className)}
      role="img"
      aria-label={ariaLabel}
      preserveAspectRatio="none"
      {...rest}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="hsl(var(--color-accent) / 0.35)" />
          <stop offset="100%" stopColor="hsl(var(--color-accent) / 0)" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gradientId})`} />
      <path
        d={line}
        fill="none"
        stroke="hsl(var(--color-accent))"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx={lastX} cy={lastY} r="3" fill="hsl(var(--color-accent))" />
      <circle cx={lastX} cy={lastY} r="7" fill="hsl(var(--color-accent) / 0.25)" />
    </svg>
  );
}
