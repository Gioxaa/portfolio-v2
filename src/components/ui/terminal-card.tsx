import { cn } from "@/lib/utils";

export interface TerminalCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
}

const DOT_STYLES = ["bg-[#ff5f56]", "bg-[#ffbd2e]", "bg-[#27c93f]"];

export function TerminalCard({ title = "terminal", children, className, ...props }: TerminalCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[hsl(var(--color-border))] bg-[hsl(var(--color-bg-elevated)/0.6)] backdrop-blur-md overflow-hidden",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2 border-b border-[hsl(var(--color-border))] px-4 py-2.5">
        {DOT_STYLES.map((dot) => (
          <span key={dot} data-testid="traffic-dot" className={cn("h-3 w-3 rounded-full", dot)} />
        ))}
        <span className="ml-auto font-mono text-xs text-[hsl(var(--color-text-muted))]">{title}</span>
      </div>
      <div className="px-5 py-4 font-mono text-sm leading-relaxed">{children}</div>
    </div>
  );
}
