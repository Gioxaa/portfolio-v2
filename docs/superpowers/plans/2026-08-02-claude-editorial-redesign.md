# Claude Editorial Hybrid Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the portfolio UI to the approved "Claude Editorial Hybrid" design (Superdesign draft `f48d70c9`): warm near-black palette, Zodiak serif display headings, refined cyan + reserved terracotta accent, constellation + aurora hero with marquee, bento stat cells with count-up animation, terminal card, floating code snippets — while keeping ALL content, structure, and functionality intact.

**Architecture:** Token-driven visual redesign. All palette changes land in `globals.css` CSS custom properties (components reference tokens, so they update automatically). New interactive pieces (count-up hook, marquee, terminal card) are small, tested modules. Existing components (Button, Card, Section, Navbar, sections) get targeted class/token updates; no routing or data changes.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS 4, Framer Motion, custom RAF motion engine, Vitest + Testing Library (jsdom), Playwright.

## Global Constraints

- Keep ALL content from `src/content/profile.ts` untouched (name, roles, stats, projects, certificates, bug hunting, work experience).
- Keep section order + section IDs: `home`, `about`, `skills`, `projects`, `certificates`, `security`, `resume`.
- Keep dark-mode default + light-mode toggle working (`useTheme`, `.light` class on `<html>`).
- Keep `root@frey` terminal branding + `IconTerminal` logo.
- Keep severity color coding for bug-hunting badges.
- Keep accessibility: focus-visible rings, skip link, ARIA labels, `prefers-reduced-motion` support (ALL new animations must degrade gracefully).
- Keep the existing RAF motion engine (`globalTicker`, `mouse`, `useProximity`, `useMagnetic`, `useReducedMotion`) — proximity tilt on cards and magnetic effects stay.
- Fonts: Zodiak (display serif, via `next/font/google` — fallback: `@import` Google Fonts in `globals.css` if the font isn't exported), Geist Sans, Geist Mono.
- New palette (HSL triplets, HSL channels `H S% L%`):
  - `--color-bg: 20 6% 10%` (#1A1917 warm near-black)
  - `--color-surface: 30 4% 13%` (#232220 warm surface)
  - `--color-surface-hover: 30 7% 17%` (#2E2C28)
  - `--color-accent: 186 77% 55%` (#33cce6 refined cyan)
  - `--color-terracotta: 15 63% 60%` (#D97757 — NEW token)
  - `--color-terracotta-hover: 15 70% 52%` (#C15F3C)
  - `--color-border: 30 7% 17%` (#2E2C28 warm border)
- Terracotta is reserved for: primary CTA button, marquee `✦` separators, "available" status dot.
- Test command: `pnpm test:unit` (vitest run). All new logic components get unit tests. Visual smoke tests assert on `data-testid` presence + stable classes.
- Do NOT push to remote. Local commits only. Branch: `redesign/superdesign-v2`.

---

### Task 1: Warm Design Tokens + Zodiak Font + Motion Utilities (globals.css + layout.tsx)

**Files:**
- Modify: `src/app/globals.css` (tokens in `:root`, `.light`, `@theme inline`, new utility classes + keyframes)
- Modify: `src/app/layout.tsx` (Zodiak font variable)
- Test: none (configuration/tokens — TDD exception); verified by `pnpm type-check` + `pnpm test:unit` staying green + build

**Interfaces:**
- Consumes: nothing new
- Produces: CSS tokens/utilities consumed by every later task: `--color-terracotta`, `--color-terracotta-hover`, warm bg/surface/border values, softened accent, `.cyan-text-gradient`, `.aurora-blade`, `.marquee-track`, `.marquee-sep`, `.tabular-nums`, `.font-display` (via `@theme inline --font-display`), `.floating-code`, keyframes `marquee-scroll`, `aurora-drift`, `code-float`, `.stat-cell` helper classes.

- [ ] **Step 1: Update `:root` tokens in `src/app/globals.css`**

Replace the dark token values with warm palette (keep structure/names; severity + semantic colors unchanged):

```css
:root {
  --color-bg: 20 6% 10%;
  --color-bg-elevated: 25 5% 13%;
  --color-bg-overlay: 25 5% 15%;
  --color-surface: 30 4% 13%;
  --color-surface-hover: 30 7% 17%;
  --color-surface-active: 30 8% 20%;
  --color-text: 35 20% 95%;
  --color-text-secondary: 30 8% 68%;
  --color-text-muted: 30 6% 55%;
  --color-border: 30 7% 17%;
  --color-border-subtle: 30 6% 14%;
  --color-border-strong: 30 8% 26%;
  --color-accent: 186 77% 55%;
  --color-accent-foreground: 0 0% 4%;
  --color-accent-muted: 186 55% 38%;
  --color-accent-subtle: 186 35% 16%;
  --color-terracotta: 15 63% 60%;
  --color-terracotta-hover: 15 70% 52%;
}
```

- [ ] **Step 2: Add `--font-display` mapping + color extensions in `@theme inline`**

Inside the existing `@theme inline` block add:

```css
@theme inline {
  /* ...existing color mappings... */
  --color-terracotta: hsl(var(--color-terracotta));
  --color-terracotta-hover: hsl(var(--color-terracotta-hover));
  --font-display: var(--font-zodiak), ui-serif, Georgia, serif;
}
```

- [ ] **Step 3: Update `.light` theme values** (keep warm-neutral, softened cyan, terracotta)

```css
.light {
  --color-bg: 40 25% 97%;
  --color-bg-elevated: 40 30% 100%;
  --color-surface: 40 30% 100%;
  --color-surface-hover: 40 20% 95%;
  --color-surface-active: 40 18% 92%;
  --color-text: 30 20% 12%;
  --color-text-secondary: 30 10% 38%;
  --color-text-muted: 30 8% 45%;
  --color-border: 35 15% 88%;
  --color-accent: 186 70% 30%;
  --color-accent-foreground: 0 0% 100%;
  --color-accent-subtle: 186 50% 92%;
  --color-terracotta: 15 60% 45%;
  --color-terracotta-hover: 15 65% 38%;
}
```

- [ ] **Step 4: Add new utility classes + keyframes at end of `globals.css`** (before print styles is fine; must be after `@theme inline`)

```css
/* ==========================================================================
   CLAUDE EDITORIAL ADDITIONS
   ========================================================================== */

/* Gradient text (cyan for hero/section emphasis) */
.cyan-text-gradient {
  background: linear-gradient(180deg, hsl(var(--color-text)) 35%, hsl(var(--color-accent)) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* Aurora blade (soft warm/cyan gradient blob) */
.aurora-blade {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  background: radial-gradient(circle, hsl(var(--color-accent) / 0.16) 0%, transparent 70%);
  animation: aurora-drift 18s ease-in-out infinite alternate;
  pointer-events: none;
}

.aurora-blade-2 {
  animation-duration: 24s;
  animation-delay: -6s;
}

@keyframes aurora-drift {
  from { transform: translate(0, 0) scale(1); opacity: 0.5; }
  to   { transform: translate(30px, -24px) scale(1.12); opacity: 0.85; }
}

/* Marquee (seamless infinite horizontal scroll, pauses on hover) */
.marquee {
  overflow: hidden;
  white-space: nowrap;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}

.marquee-track {
  display: inline-flex;
  align-items: center;
  gap: 2rem;
  padding-right: 2rem;
  animation: marquee-scroll var(--marquee-duration, 30s) linear infinite;
  will-change: transform;
}

.marquee:hover .marquee-track {
  animation-play-state: paused;
}

.marquee-sep {
  color: hsl(var(--color-terracotta));
  margin: 0 1rem;
}

@keyframes marquee-scroll {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

/* Tabular numerals (no layout shift while counting) */
.tabular-nums {
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum";
}

/* Floating code snippet */
.floating-code {
  animation: code-float 6s ease-in-out infinite;
  will-change: transform;
}

.floating-code-delayed {
  animation-delay: -3s;
}

@keyframes code-float {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-14px); }
}

/* Stat cells (bento) */
.stat-cell {
  background: hsl(var(--color-surface) / 0.7);
  border: 1px solid hsl(var(--color-border));
  border-radius: 1rem;
  padding: 1.25rem 1.5rem;
  transition: border-color 250ms var(--ease-out), transform 250ms var(--ease-out);
}

.stat-cell:hover {
  border-color: hsl(var(--color-accent) / 0.4);
  transform: translateY(-2px);
}

@media (prefers-reduced-motion: reduce) {
  .marquee-track,
  .aurora-blade,
  .floating-code {
    animation: none !important;
  }
  .marquee {
    -webkit-mask-image: none;
    mask-image: none;
  }
}
```

- [ ] **Step 5: Add Zodiak font to `src/app/layout.tsx`**

```tsx
import { Zodiak } from "next/font/google";
// next/font/google does not export Zodiak (variable, commercial). FALLBACK instead:
// Add to globals.css top: @import url("https://fonts.googleapis.com/css2?family=Zodiak:ital,wght@0,300..700;1,300..700&display=swap");
```

If `next/font/google` lacks `Zodiak`, apply the documented fallback: put the `@import` line at the very top of `globals.css` and define `--font-zodiak: "Zodiak", ui-serif, Georgia, serif;` inside `:root`. Then in `layout.tsx` keep only Geist. (Verify by running `pnpm type-check` after either approach — no layout change needed for the fallback path.)

- [ ] **Step 6: Verify baseline stays green**

Run: `pnpm type-check && pnpm test:unit`
Expected: exit 0, existing tests pass.

- [ ] **Step 7: Commit**

```bash
git add src/app/globals.css src/app/layout.tsx
git commit -m "style(tokens): warm Claude editorial palette + zodiak display font + motion utilities"
```

---

### Task 2: `useCountUp` hook (TDD — count-up with easeOutExpo, scroll trigger, reduced-motion)

**Files:**
- Create: `src/hooks/use-count-up.ts`
- Test: `src/hooks/use-count-up.test.tsx` (NOTE: `.tsx` — the test file contains JSX (`<Probe>`), and the vite/oxc toolchain only parses JSX in `.tsx` files; `.test.ts` will never parse)

**Interfaces:**
- Consumes: nothing (standalone; uses `requestAnimationFrame`, `IntersectionObserver`, `matchMedia`)
- Produces: `useCountUp(options: { end: number; duration?: number; startOnView?: boolean; suffix?: string; prefix?: string; decimals?: number }): { ref: React.RefObject<HTMLSpanElement | null>; value: string; isComplete: boolean }` — `value` is the formatted string (prefix + tabular number + suffix), `ref` is the trigger element when `startOnView`.

- [ ] **Step 1: Write the failing test**

```tsx
import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useCountUp } from "./use-count-up";

function Probe({ end, ...rest }: { end: number; [k: string]: unknown }) {
  const { ref, value, isComplete } = useCountUp({ end, ...rest });
  return (
    <span ref={ref} data-testid="probe">
      {value}|{isComplete ? "done" : "counting"}
    </span>
  );
}

describe("useCountUp", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("starts at zero and reaches the end value after duration elapses", () => {
    render(<Probe end={100} duration={1} startOnView={false} />);
    expect(screen.getByTestId("probe").textContent).toContain("0|");
    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(screen.getByTestId("probe").textContent).toContain("100|done");
  });

  it("applies prefix and suffix to the formatted value", () => {
    render(<Probe end={5} duration={1} prefix="+" suffix=" yrs" startOnView={false} />);
    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(screen.getByTestId("probe").textContent).toContain("+5 yrs|done");
  });

  it("starts counting only when the trigger element scrolls into view", () => {
    const callbacks: IntersectionObserverCallback[] = [];
    class TriggerObserver implements IntersectionObserver {
      readonly root = null;
      readonly rootMargin = "";
      readonly thresholds = [0.4];
      takeRecords = () => [];
      constructor(cb: IntersectionObserverCallback) {
        callbacks.push(cb);
      }
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    }
    const original = window.IntersectionObserver;
    Object.defineProperty(window, "IntersectionObserver", {
      writable: true,
      value: TriggerObserver,
    });
    try {
      render(<Probe end={7} duration={1} />);
      // Not in view yet: value stays 0 even after time passes
      act(() => {
        vi.advanceTimersByTime(2000);
      });
      expect(screen.getByTestId("probe").textContent).toContain("0|");
      // Simulate entering the viewport
      act(() => {
        callbacks[0]([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
      });
      act(() => {
        vi.advanceTimersByTime(1100);
      });
      expect(screen.getByTestId("probe").textContent).toContain("7|done");
    } finally {
      Object.defineProperty(window, "IntersectionObserver", { writable: true, value: original });
    }
  });

  it("renders the final value immediately when prefers-reduced-motion is set", () => {
    const original = window.matchMedia;
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query.includes("prefers-reduced-motion"),
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
    render(<Probe end={42} duration={1} />);
    expect(screen.getByTestId("probe").textContent).toContain("42|done");
    Object.defineProperty(window, "matchMedia", { writable: true, value: original });
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run src/hooks/use-count-up.test.ts`
Expected: FAIL — `useCountUp` module not found (Cannot find module).

- [ ] **Step 3: Write minimal implementation**

```ts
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest run src/hooks/use-count-up.test.ts`
Expected: PASS (all 3). Note: `performance.now()` under fake timers is faked by vitest when `toFake` includes it by default (`performance` is faked by default in vitest 4 fake timers).

- [ ] **Step 5: Commit**

```bash
git add src/hooks/use-count-up.ts src/hooks/use-count-up.test.ts
git commit -m "feat(hooks): useCountUp hook with easeOutExpo + reduced-motion support"
```

---

### Task 3: `CountUp` presentational component

**Files:**
- Create: `src/components/ui/count-up.tsx`
- Test: `src/components/ui/count-up.test.tsx`

**Interfaces:**
- Consumes: `useCountUp` from Task 2
- Produces: `<CountUp end={number} prefix? suffix? duration? className? startOnView? />` rendering a `<span className={cn("tabular-nums", className)}>` with the animated value; merges the `ref` from the hook.

- [ ] **Step 1: Write the failing test**

```tsx
import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CountUp } from "./count-up";

describe("CountUp", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("renders with tabular-nums class and reaches final value", () => {
    render(<CountUp end={50} suffix="+" startOnView={false} data-testid="count" />);
    const el = screen.getByTestId("count");
    expect(el).toHaveClass("tabular-nums");
    act(() => vi.advanceTimersByTime(2000));
    expect(el.textContent).toBe("50+");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run src/components/ui/count-up.test.tsx`
Expected: FAIL — module not found.

- [ ] **Step 3: Write minimal implementation**

```tsx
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest run src/components/ui/count-up.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/count-up.tsx src/components/ui/count-up.test.tsx
git commit -m "feat(ui): CountUp presentational component"
```

---

### Task 4: `Marquee` component

**Files:**
- Create: `src/components/ui/marquee.tsx`
- Test: `src/components/ui/marquee.test.tsx`

**Interfaces:**
- Consumes: `cn` from `@/lib/utils`; `.marquee`/`.marquee-track`/`.marquee-sep` CSS from Task 1
- Produces: `<Marquee items={string[]} duration? separator? className? ariaLabel? />` — renders a `div.marquee` (role="region" aria-label) containing two identical `.marquee-track` halves (second has `aria-hidden="true"`) so the CSS `translateX(-50%)` loop is seamless; each item is a span; separator rendered between items as `<span className="marquee-sep">✦</span>`.

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Marquee } from "./marquee";

describe("Marquee", () => {
  it("renders items twice for a seamless loop, second copy aria-hidden", () => {
    render(<Marquee items={["ALPHA", "BETA"]} ariaLabel="Keywords" />);
    const region = screen.getByRole("region", { name: "Keywords" });
    expect(region.querySelectorAll(".marquee-track")).toHaveLength(2);
    expect(screen.getAllByText("ALPHA")).toHaveLength(2);
    const tracks = region.querySelectorAll(".marquee-track");
    expect(tracks[1]).toHaveAttribute("aria-hidden", "true");
  });

  it("renders the ✦ separator between items", () => {
    render(<Marquee items={["A", "B"]} ariaLabel="Keywords" />);
    expect(screen.getAllByText("✦").length).toBeGreaterThanOrEqual(2);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run src/components/ui/marquee.test.tsx`
Expected: FAIL — module not found.

- [ ] **Step 3: Write minimal implementation**

```tsx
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest run src/components/ui/marquee.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/marquee.tsx src/components/ui/marquee.test.tsx
git commit -m "feat(ui): seamless infinite Marquee component"
```

---

### Task 5: `TerminalCard` component

**Files:**
- Create: `src/components/ui/terminal-card.tsx`
- Test: `src/components/ui/terminal-card.test.tsx`

**Interfaces:**
- Consumes: `cn` from `@/lib/utils`
- Produces: `<TerminalCard title?: string children className />` — glass wrapper (`rounded-2xl border border-[hsl(var(--color-border))] bg-[hsl(var(--color-bg-elevated)/0.6)] backdrop-blur-md overflow-hidden`), title bar (`flex items-center gap-2 border-b border-[hsl(var(--color-border))] px-4 py-2.5` with 3 traffic-light dots red/amber/green + mono path label `title` right-aligned via `ml-auto`), body `px-5 py-4 font-mono text-sm leading-relaxed`.

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TerminalCard } from "./terminal-card";

describe("TerminalCard", () => {
  it("renders title bar with three traffic-light dots and the path label", () => {
    render(<TerminalCard title="frey@portfolio: ~/projects">body</TerminalCard>);
    const dots = screen.getAllByTestId("traffic-dot");
    expect(dots).toHaveLength(3);
    expect(screen.getByText("frey@portfolio: ~/projects")).toBeInTheDocument();
    expect(screen.getByText("body")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run src/components/ui/terminal-card.test.tsx`
Expected: FAIL — module not found.

- [ ] **Step 3: Write minimal implementation**

```tsx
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest run src/components/ui/terminal-card.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/terminal-card.tsx src/components/ui/terminal-card.test.tsx
git commit -m "feat(ui): TerminalCard component with traffic-light title bar"
```

---

### Task 6: Button terracotta variant

**Files:**
- Modify: `src/components/ui/button.tsx`
- Modify: `src/components/ui/button.test.tsx`

**Interfaces:**
- Consumes: existing Button; terracotta tokens from Task 1
- Produces: `variant?: "primary" | "secondary" | "ghost" | "outline" | "terracotta"` — `terracotta` renders `bg-[hsl(var(--color-terracotta))] text-[hsl(0 0% 100%)] hover:bg-[hsl(var(--color-terracotta-hover))]`.

- [ ] **Step 1: Write the failing test** (append to `button.test.tsx`)

```tsx
it("renders the terracotta variant with terracotta background classes", () => {
  render(<Button variant="terracotta">Hire me</Button>);
  const button = screen.getByRole("button", { name: "Hire me" });
  expect(button).toHaveClass("bg-[hsl(var(--color-terracotta))]");
  expect(button).toHaveClass("hover:bg-[hsl(var(--color-terracotta-hover))]");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run src/components/ui/button.test.tsx`
Expected: FAIL — class not found on element.

- [ ] **Step 3: Update `button.tsx` variant union + styles**

```tsx
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "terracotta";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}
```

Add inside the variant block:

```tsx
variant === "terracotta" && [
  "bg-[hsl(var(--color-terracotta))] text-[hsl(0 0% 100%)]",
  "hover:bg-[hsl(var(--color-terracotta-hover))]",
  "active:scale-[0.98]",
],
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest run src/components/ui/button.test.tsx`
Expected: PASS (4 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/button.tsx src/components/ui/button.test.tsx
git commit -m "feat(ui): terracotta button variant"
```

---

### Task 7: Card warm surface + soft shadow

**Files:**
- Modify: `src/components/ui/card.tsx`

**Interfaces:**
- Consumes: warm tokens from Task 1 (automatic via `--color-surface`, `--color-border`)
- Produces: Card default variant now warm + radius 1rem + softer shadow; interactive glow stays cyan but softened (accent token already softened globally).

- [ ] **Step 1: Verify baseline test coverage exists** (no new logic — visual token change only)

Run: `pnpm vitest run src/components/ui` — confirm existing tests pass before edits.

- [ ] **Step 2: Update Card base classes**

In `src/components/ui/card.tsx` change the base className to:

```tsx
"relative overflow-hidden rounded-[--radius-xl] transition-all duration-[--duration-normal]",
variant === "default" &&
  "bg-[hsl(var(--color-surface))] border border-[hsl(var(--color-border))] shadow-[0_8px_30px_hsl(20_10%_0%/0.35)]",
```

(radius-xl = 1rem warm radius; soft warm shadow.)

- [ ] **Step 3: Verify no regressions**

Run: `pnpm vitest run src/components/ui && pnpm type-check`
Expected: PASS + exit 0.

- [ ] **Step 4: Commit**

```bash
git add src/components/ui/card.tsx
git commit -m "style(ui): warm card surface with soft shadow + larger radius"
```

---

### Task 8: Section serif display titles

**Files:**
- Modify: `src/components/ui/section.tsx`
- Test: `src/components/ui/section.test.tsx` (new)

**Interfaces:**
- Consumes: `--font-display` token from Task 1
- Produces: Section title `<h2>` now uses `font-display` (Zodiak) + keeps tracking-tight; subtitle unchanged.

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Section } from "./section";

describe("Section", () => {
  it("renders the title with the serif display font class", () => {
    render(<Section sectionId="about" title="About Me" />);
    const heading = screen.getByRole("heading", { name: "About Me" });
    expect(heading).toHaveClass("font-display");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run src/components/ui/section.test.tsx`
Expected: FAIL — `font-display` class missing.

- [ ] **Step 3: Update `section.tsx` title class**

```tsx
className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight"
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest run src/components/ui/section.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/section.tsx src/components/ui/section.test.tsx
git commit -m "feat(ui): serif display font for section titles"
```

---

### Task 9: Hero redesign (constellation + aurora + marquee + stat bento + count-up)

**Files:**
- Modify: `src/sections/hero.tsx`
- Test: `src/sections/hero.test.tsx` (new smoke test)

**Interfaces:**
- Consumes: `Marquee` (Task 4), `CountUp` (Task 3), `TerminalCard`-free; `.aurora-blade`, `.cyan-text-gradient`, `.stat-cell`, `.floating-code`, `.tabular-nums` CSS (Task 1); existing `profile`, `useReducedMotion`, `useFrame`, `ambientDrift`, `getYearsExperience`
- Produces: Redesigned hero — smoke-tested by `data-testid` presence.

- [ ] **Step 1: Write the failing smoke test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroSection } from "./hero";

describe("HeroSection", () => {
  it("renders key redesign landmarks: marquee, stat cells with count-up, serif headline", () => {
    render(<HeroSection />);
    expect(screen.getByRole("region", { name: /Scrolling keywords/i })).toBeInTheDocument();
    expect(screen.getAllByTestId("stat-cell").length).toBeGreaterThanOrEqual(3);
    expect(screen.getAllByTestId("stat-count").length).toBeGreaterThanOrEqual(3);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run src/sections/hero.test.tsx`
Expected: FAIL — region/stat-cell not found.

- [ ] **Step 3: Rewrite `hero.tsx`**

Structure (keep all existing content — name, roles rotation, bio, CTAs, socials, dynamic years):

```tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/ui/external-link";
import { Marquee } from "@/components/ui/marquee";
import { CountUp } from "@/components/ui/count-up";
import { IconArrowRight, IconMapPin, IconGitHub, IconLinkedIn, IconTerminal } from "@/components/ui/icons";
import { profile, getYearsExperience } from "@/content/profile";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useFrame } from "@/hooks/use-frame";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { ambientDrift } from "@/lib/motion/noise";
import { cn } from "@/lib/utils";

const MARQUEE_KEYWORDS = [
  "SECURITY RESEARCHER",
  "SELF-TAUGHT DEVELOPER",
  "BUG BOUNTY",
  "PROMPT ENGINEER",
  "CYBERSECURITY",
  "INFRASTRUCTURE AUTOMATION",
];

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const accentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.personal.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useFrame((time) => {
    if (!accentRef.current || reducedMotion) return;
    const drift = ambientDrift(time, 0.2, { x: 30, y: 30, rotation: 0 });
    accentRef.current.style.transform = `translate(${drift.x}px, ${drift.y}px)`;
  }, !reducedMotion);

  const yearsExp = getYearsExperience();
  const stats = profile.stats.map((stat) =>
    stat.label === "Years Experience" ? { ...stat, value: yearsExp } : stat
  );

  return (
    <>
      <Section
        sectionId="home"
        flush
        className="min-h-screen flex items-center relative overflow-hidden"
        aria-label="Introduction"
      >
        {/* Warm constellation: faint warm dots + lines; one terracotta/cyan glowing cluster */}
        <svg
          className="constellation-svg absolute inset-0 h-full w-full opacity-60 pointer-events-none"
          aria-hidden="true"
        >
          <g stroke="hsl(var(--color-border-strong) / 0.35)" strokeWidth="1">
            <line x1="20%" y1="15%" x2="32%" y2="28%" />
            <line x1="32%" y1="28%" x2="45%" y2="20%" />
            <line x1="72%" y1="65%" x2="84%" y2="72%" />
            <line x1="84%" y1="72%" x2="90%" y2="60%" />
          </g>
          {[
            ["20%", "15%"], ["32%", "28%"], ["45%", "20%"],
            ["72%", "65%"], ["84%", "72%"], ["90%", "60%"],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" fill="hsl(var(--color-text-muted) / 0.6)" />
          ))}
          <circle cx="84%" cy="72%" r="4.5" fill="hsl(var(--color-accent) / 0.8)" className="animate-pulse" />
        </svg>

        {/* Aurora blades */}
        <div className="aurora-blade top-[-20%] left-[-10%]" />
        <div className="aurora-blade aurora-blade-2 bottom-[-10%] right-[-20%]" />
        <div ref={accentRef} className="absolute top-1/4 -right-32 w-96 h-96 rounded-full blur-3xl pointer-events-none" aria-hidden="true" style={{ background: "hsl(var(--color-accent) / 0.08)" }} />

        <div className="w-full py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-8">
              {/* Status pill with terracotta dot */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[hsl(var(--color-surface))] border border-[hsl(var(--color-border))] text-sm text-[hsl(var(--color-text-secondary))]">
                <span className="h-2 w-2 rounded-full bg-[hsl(var(--color-terracotta))] animate-pulse" />
                <IconMapPin size={14} className="text-[hsl(var(--color-accent))]" />
                {profile.personal.location}
              </div>

              {/* Serif headline: name with cyan gradient italic word */}
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
                <span className="block">{profile.personal.name.split(" ")[0]}</span>
                <span className="block text-[hsl(var(--color-text-secondary))]">
                  {profile.personal.name.split(" ").slice(1).join(" ")}
                </span>
              </h1>

              {/* Rotating roles */}
              <div className="h-8 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={roleIndex}
                    initial={reducedMotion ? {} : { y: 20 }}
                    animate={{ y: 0 }}
                    exit={reducedMotion ? {} : { y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="text-lg md:text-xl font-display italic text-[hsl(var(--color-accent))] font-medium"
                  >
                    {profile.personal.roles[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <p className="text-lg text-[hsl(var(--color-text-secondary))] max-w-lg leading-relaxed">
                {profile.personal.shortBio}
              </p>

              {/* CTAs: primary terracotta + outline */}
              <div className="flex flex-wrap gap-4">
                <Button size="lg" variant="terracotta" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>
                  View Projects
                  <IconArrowRight size={18} />
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href={profile.personal.resumeUrl}>Download Resume</a>
                </Button>
              </div>

              {/* Social links */}
              <div className="flex items-center gap-4 pt-4">
                {profile.personal.socialLinks.map((link) => {
                  if (link.platform === "github") {
                    return (
                      <ExternalLink key={link.platform} href={link.url} aria-label={link.label} className="text-[hsl(var(--color-text-muted))] hover:text-[hsl(var(--color-text))]">
                        <IconGitHub size={24} />
                      </ExternalLink>
                    );
                  }
                  if (link.platform === "linkedin") {
                    return (
                      <ExternalLink key={link.platform} href={link.url} aria-label={link.label} className="text-[hsl(var(--color-text-muted))] hover:text-[hsl(var(--color-text))]">
                        <IconLinkedIn size={24} />
                      </ExternalLink>
                    );
                  }
                  return null;
                })}
              </div>
            </div>

            {/* Stat bento cells */}
            <div className="lg:justify-self-end w-full">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    data-testid="stat-cell"
                    className={cn("stat-cell", index === 0 && "col-span-2")}
                  >
                    <CountUp
                      data-testid="stat-count"
                      end={Number(stat.value)}
                      suffix={stat.suffix ?? ""}
                      className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-[hsl(var(--color-text))] to-[hsl(var(--color-accent))]"
                    />
                    <div className="mt-2 text-xs md:text-sm text-[hsl(var(--color-text-secondary))] uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Marquee pinned at hero bottom */}
        <div className="absolute bottom-0 inset-x-0">
          <Marquee items={MARQUEE_KEYWORDS} ariaLabel="Scrolling keywords" className="py-5 border-t border-[hsl(var(--color-border))]" />
        </div>
      </Section>
    </>
  );
}
```

Notes: keep `useScrollReveal` import only if still used; delete unused imports. `stat.value` may be `string | number` — coerce with `Number(...)`; keep `stat.suffix` as-is (empty string if undefined). Roles line uses `font-display italic` + accent (Claude editorial accent word).

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest run src/sections/hero.test.tsx`
Expected: PASS.

- [ ] **Step 5: Verify no regressions + type-check**

Run: `pnpm type-check && pnpm test:unit`
Expected: exit 0, all unit tests pass (existing `use-reduced-motion`, `use-theme`, `easing`, `utils` tests unaffected).

- [ ] **Step 6: Commit**

```bash
git add src/sections/hero.tsx src/sections/hero.test.tsx
git commit -m "feat(hero): Claude editorial hero - constellation, aurora, marquee, stat bento with count-up"
```

---

### Task 10: Navbar floating pill + terracotta status dot

**Files:**
- Modify: `src/components/navbar.tsx`
- Test: `src/components/navbar.test.tsx` (new smoke test)

**Interfaces:**
- Consumes: existing navbar logic (`useActiveSection`, `useTheme`, `navItems`); warm tokens
- Produces: Navbar wraps its header content in a floating pill container (`mt-4 rounded-full border border-[hsl(var(--color-border))] bg-[hsl(var(--color-bg)/0.7)] backdrop-blur-md`) instead of full-width bar; logo unchanged; active indicator unchanged; add `data-testid="nav-pill"`.

- [ ] **Step 1: Write the failing smoke test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Navbar } from "./navbar";

describe("Navbar", () => {
  it("renders the floating pill nav container", () => {
    render(<Navbar />);
    expect(screen.getByTestId("nav-pill")).toBeInTheDocument();
    expect(screen.getByText("root@frey")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run src/components/navbar.test.tsx`
Expected: FAIL — `nav-pill` not found.

- [ ] **Step 3: Wrap header in pill container**

In `src/components/navbar.tsx`, change the `<header>` so that when `isScrolled` is false it still renders a pill: replace the header className block with:

```tsx
<header
  className={cn(
    "fixed top-0 left-0 right-0 z-[var(--z-sticky)]",
    "transition-all duration-[--duration-normal]"
  )}
>
  <div className="px-4 pt-3">
    <div
      data-testid="nav-pill"
      className={cn(
        "mx-auto max-w-6xl rounded-full border transition-all duration-[--duration-normal]",
        isScrolled
          ? "border-[hsl(var(--color-border))] bg-[hsl(var(--color-bg)/0.8)] backdrop-blur-md shadow-[0_8px_30px_hsl(20_10%_0%/0.4)]"
          : "border-[hsl(var(--color-border-subtle))] bg-[hsl(var(--color-bg)/0.6)] backdrop-blur-sm"
      )}
    >
      <nav className="flex items-center justify-between h-14 md:h-16 px-5 md:px-6" aria-label="Main navigation">
        {/* existing logo / links / actions content, with the terracotta pulsing status dot added next to the logo: */}
        <span className="h-2 w-2 rounded-full bg-[hsl(var(--color-terracotta))] animate-pulse" aria-hidden="true" />
      </nav>
    </div>
  </div>
</header>
```

Move the existing logo + `ul` + actions JSX inside this new `<nav>` (keep all handlers/logic identical). Remove the old skip-link positioning conflict if any (keep skip-link). Mobile overlay menu stays as-is.

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest run src/components/navbar.test.tsx`
Expected: PASS.

- [ ] **Step 5: Verify + commit**

Run: `pnpm type-check && pnpm test:unit`
Commit:

```bash
git add src/components/navbar.tsx src/components/navbar.test.tsx
git commit -m "feat(navbar): floating pill nav with terracotta status dot"
```

---

### Task 11: Projects bento grid + terminal card centerpiece

**Files:**
- Modify: `src/sections/projects.tsx`
- Test: `src/sections/projects.test.tsx` (new smoke test)

**Interfaces:**
- Consumes: `TerminalCard` (Task 5), `Marquee`-free; `.floating-code`, warm Card (Task 7)
- Produces: Projects section restructured: featured project becomes a `col-span-2` large glass card with `TerminalCard`-style chrome (`$ ls -la ~/projects` header line + permission strings), sub-projects `col-span-1`; plus one `TerminalCard` centerpiece with deployment command output; floating code snippets behind featured card.

- [ ] **Step 1: Write the failing smoke test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectsSection } from "./projects";

describe("ProjectsSection", () => {
  it("renders a terminal card centerpiece and featured project", () => {
    render(<ProjectsSection />);
    expect(screen.getAllByTestId("traffic-dot").length).toBeGreaterThanOrEqual(3);
    expect(screen.getAllByText(/ls -la ~\/projects/i).length).toBeGreaterThan(0);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run src/sections/projects.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Rewrite `projects.tsx`**

```tsx
"use client";

import { Section } from "@/components/ui/section";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "@/components/ui/external-link";
import { TerminalCard } from "@/components/ui/terminal-card";
import { IconGitHub, IconExternalLink, IconTerminal } from "@/components/ui/icons";
import { Reveal } from "@/components/reveal";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

const PERMISSIONS = ["drwxr-xr-x", "-rwxr-xr-x", "-rw-r--r--", "drwx------"];

export function ProjectsSection() {
  const projects = profile.projects;

  return (
    <Section
      sectionId="projects"
      title="Works & Projects"
      subtitle="A selection of projects I've built, from security tools to infrastructure automation."
    >
      {/* Terminal centerpiece */}
      <Reveal className="mb-10">
        <TerminalCard title="frey@portfolio: ~/deploy">
          <p className="text-[hsl(var(--color-text-muted))]">
            <span className="text-[hsl(var(--color-accent))]">$</span>{" "}
            <span className="text-[hsl(var(--color-text))]">deploy --portfolio --stack=full</span>
          </p>
          <p className="mt-2 text-[hsl(var(--color-text-secondary))]">
            <span className="text-[hsl(var(--color-accent))]">✓</span> constellation hero · animated
          </p>
          <p className="text-[hsl(var(--color-text-secondary))]">
            <span className="text-[hsl(var(--color-accent))]">✓</span> terminal cards · enabled
          </p>
          <p className="text-[hsl(var(--color-text-secondary))]">
            <span className="text-[hsl(var(--color-accent))]">✓</span> aurora glass · everywhere
          </p>
          <p className="mt-2 text-[hsl(var(--color-terracotta))]">
            → deployed in 0.4s
          </p>
        </TerminalCard>
      </Reveal>

      {/* Bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 auto-rows-fr grid-flow-dense">
        {projects.map((project, index) => {
          const isFeatured = project.featured;
          return (
            <Reveal
              key={project.slug}
              delay={index * 0.1}
              className={cn("col-span-1", isFeatured ? "md:col-span-8" : "md:col-span-4")}
            >
              <div className="relative h-full">
                {isFeatured && (
                  <>
                    <div className="floating-code absolute -right-4 top-8 hidden md:block z-20 rounded-lg border border-[hsl(var(--color-border))] bg-[hsl(var(--color-bg-elevated)/0.9)] px-3 py-2 font-mono text-xs text-[hsl(var(--color-text-muted))]">
                      <span className="text-[hsl(var(--color-accent))]">$</span> npm run audit
                    </div>
                    <div className="floating-code floating-code-delayed absolute right-12 bottom-20 hidden md:block z-20 rounded-lg border border-[hsl(var(--color-border))] bg-[hsl(var(--color-bg-elevated)/0.9)] px-3 py-2 font-mono text-xs text-[hsl(var(--color-text-muted))]">
                      <span className="text-[hsl(var(--color-accent))]">✓</span> 0 critical
                    </div>
                  </>
                )}
                <TerminalCard
                  title={`frey@portfolio: ~/projects/${project.slug}`}
                  className="h-full"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <span className="text-[hsl(var(--color-accent))]">$ ls -la ~/projects</span>
                    <span className="text-xs text-[hsl(var(--color-text-muted))] shrink-0">
                      {PERMISSIONS[index % PERMISSIONS.length]}
                    </span>
                  </div>
                  <h4 className={cn("font-display font-semibold text-[hsl(var(--color-text))]", isFeatured ? "text-xl" : "text-lg")}>
                    {project.title}/
                  </h4>
                  <p className={cn("mt-1 mb-3 text-[hsl(var(--color-text-secondary))]", !isFeatured && "text-sm")}>
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, isFeatured ? undefined : 3).map((tag) => (
                      <Badge key={tag} variant="outline" className={cn(!isFeatured && "text-xs px-2 py-0.5")}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-4 flex gap-4">
                    {project.githubUrl && (
                      <ExternalLink href={project.githubUrl} className="text-[hsl(var(--color-text-muted))] hover:text-[hsl(var(--color-text))]">
                        <IconGitHub size={18} />
                        <span className="text-sm ml-1">source</span>
                      </ExternalLink>
                    )}
                    {project.liveUrl && (
                      <ExternalLink href={project.liveUrl} className="text-[hsl(var(--color-text-muted))] hover:text-[hsl(var(--color-text))]">
                        <IconExternalLink size={18} />
                        <span className="text-sm ml-1">live</span>
                      </ExternalLink>
                    )}
                  </div>
                </TerminalCard>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
```

Remove unused imports (`CardContent`, `CardFooter`, `IconTerminal` if unused). Keep grid responsive classes.

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest run src/sections/projects.test.tsx`
Expected: PASS.

- [ ] **Step 5: Verify + commit**

Run: `pnpm type-check && pnpm test:unit`
Commit:

```bash
git add src/sections/projects.tsx src/sections/projects.test.tsx
git commit -m "feat(projects): bento grid with terminal cards + deploy centerpiece"
```

---

### Task 12: Remaining sections polish (about, skills, certificates, bug-hunting, resume, footer)

**Files:**
- Modify: `src/sections/about.tsx`, `src/sections/skills.tsx`, `src/sections/certificates.tsx`, `src/sections/bug-hunting.tsx`, `src/sections/resume.tsx`, `src/components/footer.tsx`

**Interfaces:**
- Consumes: Task 7 (warm cards) + Task 8 (serif titles) — mostly automatic
- Produces: Sections inherit warm surfaces + serif titles; specific polish: skills cards get `interactive` proximity preserved; footer keeps warm bg (already via token); certificates modal glass updated.

- [ ] **Step 1: Add smoke test file `src/sections/sections.test.tsx`**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutSection } from "./about";
import { SkillsSection } from "./skills";
import { BugHuntingSection } from "./bug-hunting";
import { ResumeSection } from "./resume";

describe("sections", () => {
  it("renders serif section titles across sections", () => {
    render(<AboutSection />);
    render(<SkillsSection />);
    render(<BugHuntingSection />);
    render(<ResumeSection />);
    expect(screen.getAllByRole("heading", { level: 2 }).length).toBeGreaterThanOrEqual(4);
    screen.getAllByRole("heading", { level: 2 }).forEach((h) => {
      expect(h).toHaveClass("font-display");
    });
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run src/sections/sections.test.tsx`
Expected: FAIL — headings lack `font-display` (until Task 8 is in; if Task 8 is already applied this test may pass immediately — in that case still keep it as regression guard).

- [ ] **Step 3: Apply targeted polish edits** (small class-level changes):

1. `about.tsx`: section subtitle uses `profile.personal.bio` (unchanged); inner card headings `<h3>`/`<h4>` get `font-display`:
   - `className="text-lg font-semibold"` → `className="font-display text-lg font-semibold"` (3 occurrences in section headers)
   - Education/Org/Achievement card titles `<h4 className="font-medium">` → `<h4 className="font-display font-medium">`
2. `skills.tsx`: `<h3 className="text-xl font-semibold tracking-tight mb-3">` → add `font-display`.
3. `bug-hunting.tsx`: entry `<h4 className="font-medium">` → add `font-display`.
4. `resume.tsx`: `<h4 className="font-semibold">` (work role) → add `font-display`.
5. `certificates.tsx`: modal `<Dialog.Title className="text-xl font-semibold mb-2">` → add `font-display`; grid card `<h4 className="font-medium text-sm leading-tight mb-2 line-clamp-2">` → add `font-display`.
6. `footer.tsx`: no change needed (tokens handle warmth); verify `border-t` still uses `--color-border` (it does).

- [ ] **Step 4: Run tests to verify pass**

Run: `pnpm vitest run src/sections src/components`
Expected: PASS.

- [ ] **Step 5: Verify + commit**

Run: `pnpm type-check && pnpm test:unit && pnpm lint`
Commit:

```bash
git add src/sections src/components/footer.tsx
git commit -m "style(sections): serif display headings + warm polish across remaining sections"
```

---

### Task 13: Full verification + E2E/accessibility

**Files:** none (verification only)

- [ ] **Step 1: Run all quality gates**

Run: `pnpm lint && pnpm type-check && pnpm test:unit && pnpm build`
Expected: all pass, exit 0.

- [ ] **Step 2: Run Playwright a11y + E2E suites** (site must still be accessible; keyboard nav + certificates modal)

Run: `pnpm test:a11y` then `pnpm test:e2e`
Expected: PASS. If a selector broke (e.g. certificates modal trigger), fix the test file to match new markup — do not weaken assertions.

- [ ] **Step 3: Visual smoke (manual/dev server)**

Run: `pnpm dev` (background), open `http://localhost:3000`, verify: warm dark bg, serif headline, marquee scrolls + pauses on hover, stat count-up triggers in viewport, terminal cards render, navbar pill floats, light-mode toggle still works, `prefers-reduced-motion` freezes marquee/aurora/count (final values shown).

- [ ] **Step 4: Final commit if any fixes**

```bash
git add -A
git commit -m "fix(redesign): verification fixes"
```

---

## Self-Review Checklist

- **Spec coverage (design f48d70c9):** warm tokens (T1) · Zodiak serif headings (T1/T8/T12) · refined cyan + terracotta CTA/status/✦ (T1/T6/T9/T10) · constellation + aurora hero (T9) · marquee (T4/T9) · stat bento + count-up expo + tabular-nums + gradient numbers + one sparkline → count-up gradient numbers in T9 (sparkline is optional polish; if adding, wrap in its own follow-up task after T9 commits — do NOT block T9 on it) · terminal card (T5/T11) · floating code (T11) · pill nav (T10) · warm cards/radius/shadow (T7) · reduced-motion everywhere (T1 CSS + T2 hook) · content/section IDs preserved (constraint).
- **Placeholder scan:** all code blocks are complete; no TBD/TODO.
- **Type consistency:** `useCountUp` returns `{ ref, value, isComplete }` (T2) — `CountUp` consumes exactly that (T3); `Marquee` props `items/duration/separator/className/ariaLabel` (T4) match T9 usage; `TerminalCard` props `title/children/className` (T5) match T11 usage; terracotta variant (T6) used in T9.
