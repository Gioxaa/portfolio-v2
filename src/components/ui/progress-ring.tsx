"use client";

import { cn } from "@/lib/utils";

export interface ProgressRingProps extends React.SVGProps<SVGSVGElement> {
  value: number;
  max: number;
  size?: number;
  strokeWidth?: number;
  ariaLabel?: string;
}

export function ProgressRing({
  value,
  max,
  size = 56,
  strokeWidth = 5,
  className,
  ariaLabel = "Progress",
  ...rest
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(Math.max(value / max, 0), 1);
  const offset = circumference * (1 - progress);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={cn("block", className)}
      role="img"
      aria-label={ariaLabel}
      {...rest}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="hsl(var(--color-surface-hover))"
        strokeWidth={strokeWidth}
      />
      <circle
        data-progress=""
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="hsl(var(--color-accent))"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </svg>
  );
}
