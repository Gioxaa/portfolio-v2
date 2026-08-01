import { cn } from "@/lib/utils";

export interface MarqueeProps {
  items: string[];
  duration?: number;
  separator?: string;
  className?: string;
  ariaLabel?: string;
}

export function Marquee({
  items,
  duration = 30,
  separator = "✦",
  className,
  ariaLabel = "Scrolling keywords",
}: MarqueeProps) {
  const renderHalf = (hidden: boolean) => (
    <div className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <span key={`${hidden ? "b" : "a"}-${i}`} className="flex items-center gap-8 text-xl md:text-2xl">
          <span className="font-medium tracking-wide">{item}</span>
          <span className="marquee-sep">{separator}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={cn("marquee", className)}
      role="region"
      aria-label={ariaLabel}
      style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
    >
      {renderHalf(false)}
      {renderHalf(true)}
    </div>
  );
}
