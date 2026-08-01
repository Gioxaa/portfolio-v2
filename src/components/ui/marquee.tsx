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
  return (
    <div
      className={cn("marquee", className)}
      role="region"
      aria-label={ariaLabel}
      style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
    >
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={`a-${i}`} className="flex items-center gap-8 text-xl md:text-2xl">
            <span className="font-medium tracking-wide">{item}</span>
            <span className="marquee-sep">{separator}</span>
          </span>
        ))}
        <span aria-hidden="true" className="contents">
          {items.map((item, i) => (
            <span key={`b-${i}`} className="flex items-center gap-8 text-xl md:text-2xl">
              <span className="font-medium tracking-wide">{item}</span>
              <span className="marquee-sep">{separator}</span>
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
