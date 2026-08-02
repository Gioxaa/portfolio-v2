"use client";

import { cn } from "@/lib/utils";

export interface BarSparklineProps extends React.HTMLAttributes<HTMLDivElement> {
  data: number[];
  height?: number;
  ariaLabel?: string;
}

export function BarSparkline({
  data,
  height = 40,
  className,
  ariaLabel = "Bars",
  ...rest
}: BarSparklineProps) {
  if (data.length < 2) return null;

  const max = Math.max(...data) || 1;
  const barWidth = 100 / data.length;

  return (
    <div
      className={cn("flex items-end gap-1", className)}
      role="img"
      aria-label={ariaLabel}
      {...rest}
    >
      {data.map((v, i) => {
        const isLast = i === data.length - 1;
        return (
          <div
            key={i}
            data-bar=""
            className="rounded-t-sm"
            style={{
              width: `${barWidth}%`,
              height: `${Math.max((v / max) * height, 3)}px`,
              background: isLast
                ? "hsl(var(--color-accent))"
                : `hsl(var(--color-accent) / ${(0.18 + (i / data.length) * 0.55).toFixed(3)})`,
            }}
          />
        );
      })}
    </div>
  );
}
