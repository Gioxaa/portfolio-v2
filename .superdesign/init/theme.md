# Theme — Design Tokens

## Part 1 — Compact Token Summary

Tailwind CSS 4 with CSS custom properties. **All colors are HSL channel triplets** (`H S% L%`) applied via `hsl(var(--token))`. Dark is the default/root theme; `.light` class on `<html>` overrides.

### Colors (dark = `:root`)

| Token | Dark (HSL) | Light (HSL) |
|---|---|---|
| `--color-bg` | 0 0% 4% | 0 0% 98% |
| `--color-bg-elevated` | 0 0% 7% | 0 0% 100% |
| `--color-bg-overlay` | 0 0% 10% | 0 0% 96% |
| `--color-surface` | 0 0% 9% | 0 0% 100% |
| `--color-surface-hover` | 0 0% 12% | 0 0% 96% |
| `--color-surface-active` | 0 0% 14% | 0 0% 94% |
| `--color-text` | 0 0% 95% | 0 0% 9% |
| `--color-text-secondary` | 0 0% 65% | 0 0% 35% |
| `--color-text-muted` | 0 0% 60% | 0 0% 32% |
| `--color-border` | 0 0% 15% | 0 0% 88% |
| `--color-border-subtle` | 0 0% 12% | 0 0% 92% |
| `--color-border-strong` | 0 0% 25% | 0 0% 78% |
| **`--color-accent`** | **186 100% 50% (cyan)** | **186 100% 19%** |
| `--color-accent-foreground` | 0 0% 0% | 0 0% 100% |
| `--color-accent-muted` | 186 60% 35% | 186 60% 45% |
| `--color-accent-subtle` | 186 40% 20% | 186 40% 90% |
| `--color-success` | 142 71% 45% | (inherits) |
| `--color-warning` | 38 92% 50% | (inherits) |
| `--color-error` | 0 84% 60% | (inherits) |
| `--color-info` | 199 89% 48% | (inherits) |
| `--color-critical` | 0 84% 60% (red) | (inherits) |
| `--color-high` | 25 95% 53% (orange) | (inherits) |
| `--color-medium` | 45 93% 47% (amber) | (inherits) |
| `--color-low` | 142 71% 45% (green) | (inherits) |

### Typography

- Sans: **Geist Sans** (`--font-geist-sans`), Mono: **Geist Mono** (`--font-geist-mono`) — both via CSS variables on `<html>`.
- Type scale: xs 0.75 / sm 0.875 / base 1 / lg 1.125 / xl 1.25 / 2xl 1.5 / 3xl 1.875 / 4xl 2.25 / 5xl 3 / 6xl 3.75 / 7xl 4.5 rem.
- Leading: tight 1.1, snug 1.25, normal 1.5, relaxed 1.625. Tracking: tight -0.025em, normal 0, wide 0.025em.

### Spacing

0, 1(0.25rem), 2(0.5), 3(0.75), 4(1), 5(1.25), 6(1.5), 8(2), 10(2.5), 12(3), 16(4), 20(5), 24(6), 32(8).

### Radius

sm 0.25 / md 0.5 / lg 0.75 / xl 1 / 2xl 1.5 / full 9999px.

### Shadows

sm/md/lg/xl standard black-alpha shadows + `--shadow-glow: 0 0 20px hsl(var(--color-accent)/0.3)`.

### Transitions & Easing

fast 150ms / normal 250ms / slow 400ms / slower 600ms. ease-out `cubic-bezier(0.33,1,0.68,1)`, ease-in-out `(0.65,0,0.35,1)`, ease-spring `(0.34,1.56,0.64,1)`.

### Z-Index

base 0 / elevated 10 / dropdown 100 / sticky 200 / overlay 300 / modal 400 / toast 500 / tooltip 600.

### Motion CSS Variables (set by RAF engine)

`--mx`, `--my` (mouse px), `--mv` (normalized velocity 0-1), `--scroll-progress`; per-element proximity vars `--px`, `--py` (-1..1), `--pd` (0..1 distance), `--pv` (velocity).

### Glassmorphism

`.glass`: `bg-bg-elevated/0.15 + backdrop-blur(12px) saturate(180%) + border-strong/0.2 + shadow`. `.glass-subtle`: half-strength.

### Breakpoints

Tailwind default (sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536).

## Part 2 — Raw Source

Full `src/app/globals.css` (409 lines):

```css
@import "tailwindcss";

/* ==========================================================================
   DESIGN TOKENS
   Token-based design system with CSS custom properties.
   All values are HSL channels (H S% L%) to support opacity modifiers.
   ========================================================================== */

:root {
  /* ---------- Color Tokens ---------- */
  /* Background layers */
  --color-bg: 0 0% 4%;
  --color-bg-elevated: 0 0% 7%;
  --color-bg-overlay: 0 0% 10%;
  
  /* Surface colors */
  --color-surface: 0 0% 9%;
  --color-surface-hover: 0 0% 12%;
  --color-surface-active: 0 0% 14%;
  
  /* Text colors */
  --color-text: 0 0% 95%;
  --color-text-secondary: 0 0% 65%;
  --color-text-muted: 0 0% 60%;
  
  /* Border colors */
  --color-border: 0 0% 15%;
  --color-border-subtle: 0 0% 12%;
  --color-border-strong: 0 0% 25%;
  
  /* Accent - Single accent color (cyan/teal) */
  --color-accent: 186 100% 50%;
  --color-accent-foreground: 0 0% 0%;
  --color-accent-muted: 186 60% 35%;
  --color-accent-subtle: 186 40% 20%;
  
  /* Semantic colors */
  --color-success: 142 71% 45%;
  --color-warning: 38 92% 50%;
  --color-error: 0 84% 60%;
  --color-info: 199 89% 48%;
  
  /* Severity colors for bug hunting */
  --color-critical: 0 84% 60%;
  --color-high: 25 95% 53%;
  --color-medium: 45 93% 47%;
  --color-low: 142 71% 45%;
  
  /* ---------- Spacing Scale ---------- */
  --space-0: 0;
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-20: 5rem;
  --space-24: 6rem;
  --space-32: 8rem;
  
  /* ---------- Typography Scale ---------- */
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;
  --text-4xl: 2.25rem;
  --text-5xl: 3rem;
  --text-6xl: 3.75rem;
  --text-7xl: 4.5rem;
  
  --leading-tight: 1.1;
  --leading-snug: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.625;
  
  --tracking-tight: -0.025em;
  --tracking-normal: 0;
  --tracking-wide: 0.025em;
  
  /* ---------- Radius Tokens ---------- */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-xl: 1rem;
  --radius-2xl: 1.5rem;
  --radius-full: 9999px;
  
  /* ---------- Shadow Tokens ---------- */
  --shadow-sm: 0 1px 2px 0 hsl(0 0% 0% / 0.05);
  --shadow-md: 0 4px 6px -1px hsl(0 0% 0% / 0.1), 0 2px 4px -2px hsl(0 0% 0% / 0.1);
  --shadow-lg: 0 10px 15px -3px hsl(0 0% 0% / 0.15), 0 4px 6px -4px hsl(0 0% 0% / 0.1);
  --shadow-xl: 0 20px 25px -5px hsl(0 0% 0% / 0.2), 0 8px 10px -6px hsl(0 0% 0% / 0.15);
  --shadow-glow: 0 0 20px hsl(var(--color-accent) / 0.3);
  
  /* ---------- Transition Tokens ---------- */
  --duration-fast: 150ms;
  --duration-normal: 250ms;
  --duration-slow: 400ms;
  --duration-slower: 600ms;
  
  --ease-out: cubic-bezier(0.33, 1, 0.68, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  
  /* ---------- Z-Index Scale ---------- */
  --z-base: 0;
  --z-elevated: 10;
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-overlay: 300;
  --z-modal: 400;
  --z-toast: 500;
  --z-tooltip: 600;
  
  /* ---------- Motion Variables (set by RAF engine) ---------- */
  --mx: 0;
  --my: 0;
  --mv: 0;
  --scroll-progress: 0;

  /* ---------- Glassmorphism Tokens ---------- */
  --glass-blur: 12px;
  --glass-saturation: 180%;
  --glass-opacity: 0.15;
  --glass-border-opacity: 0.2;
  --glass-shadow-opacity: 0.25;
}

/* Light theme */
.light {
  --color-bg: 0 0% 98%;
  --color-bg-elevated: 0 0% 100%;
  --color-bg-overlay: 0 0% 96%;
  
  --color-surface: 0 0% 100%;
  --color-surface-hover: 0 0% 96%;
  --color-surface-active: 0 0% 94%;
  
  --color-text: 0 0% 9%;
  --color-text-secondary: 0 0% 35%;
  --color-text-muted: 0 0% 32%; /* WCAG AA compliance */
  
  --color-border: 0 0% 88%;
  --color-border-subtle: 0 0% 92%;
  --color-border-strong: 0 0% 78%;
  
  --color-accent: 186 100% 19%;
  --color-accent-foreground: 0 0% 100%;
  --color-accent-muted: 186 60% 45%;
  --color-accent-subtle: 186 40% 90%;
}

/* ==========================================================================
   TAILWIND THEME EXTENSION
   ========================================================================== */

@theme inline {
  --color-bg: hsl(var(--color-bg));
  --color-bg-elevated: hsl(var(--color-bg-elevated));
  --color-bg-overlay: hsl(var(--color-bg-overlay));
  
  --color-surface: hsl(var(--color-surface));
  --color-surface-hover: hsl(var(--color-surface-hover));
  --color-surface-active: hsl(var(--color-surface-active));
  
  --color-foreground: hsl(var(--color-text));
  --color-foreground-secondary: hsl(var(--color-text-secondary));
  --color-foreground-muted: hsl(var(--color-text-muted));
  
  --color-border: hsl(var(--color-border));
  --color-border-subtle: hsl(var(--color-border-subtle));
  --color-border-strong: hsl(var(--color-border-strong));
  
  --color-accent: hsl(var(--color-accent));
  --color-accent-foreground: hsl(var(--color-accent-foreground));
  --color-accent-muted: hsl(var(--color-accent-muted));
  --color-accent-subtle: hsl(var(--color-accent-subtle));
  
  --color-success: hsl(var(--color-success));
  --color-warning: hsl(var(--color-warning));
  --color-error: hsl(var(--color-error));
  --color-info: hsl(var(--color-info));
  
  --color-critical: hsl(var(--color-critical));
  --color-high: hsl(var(--color-high));
  --color-medium: hsl(var(--color-medium));
  --color-low: hsl(var(--color-low));
  
  --font-sans: var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, monospace;
}

/* ==========================================================================
   BASE STYLES
   ========================================================================== */

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

body {
  min-height: 100dvh;
  background: hsl(var(--color-bg));
  color: hsl(var(--color-text));
  font-family: var(--font-sans);
  line-height: var(--leading-normal);
}

/* ==========================================================================
   FOCUS STYLES (Accessibility)
   ========================================================================== */

:focus-visible {
  outline: 2px solid hsl(var(--color-accent));
  outline-offset: 2px;
}

/* Skip link for keyboard navigation */
.skip-link {
  position: absolute;
  top: -100%;
  left: 0;
  padding: var(--space-2) var(--space-4);
  background: hsl(var(--color-accent));
  color: hsl(0 0% 0%);
  z-index: var(--z-tooltip);
  text-decoration: none;
  font-weight: 600;
}

.skip-link:focus {
  top: 0;
}

/* ==========================================================================
   SCROLLBAR STYLES
   ========================================================================== */

::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

::-webkit-scrollbar-track {
  background: hsl(var(--color-bg));
}

::-webkit-scrollbar-thumb {
  background: hsl(var(--color-border-strong));
  border-radius: var(--radius-full);
  border: 2px solid hsl(var(--color-bg));
}

::-webkit-scrollbar-thumb:hover {
  background: hsl(var(--color-text-muted));
}

/* ==========================================================================
   SELECTION STYLES
   ========================================================================== */

::selection {
  background: hsl(var(--color-accent) / 0.3);
  color: hsl(var(--color-text));
}

/* ==========================================================================
   MOTION UTILITY CLASSES
   ========================================================================== */

/* Glassmorphism effects */
.glass {
  background: hsl(var(--color-bg-elevated) / var(--glass-opacity));
  backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturation));
  -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturation));
  border: 1px solid hsl(var(--color-border-strong) / var(--glass-border-opacity));
  box-shadow: 0 8px 32px 0 hsl(0 0% 0% / var(--glass-shadow-opacity));
}

.glass-subtle {
  background: hsl(var(--color-bg-elevated) / calc(var(--glass-opacity) * 0.5));
  backdrop-filter: blur(calc(var(--glass-blur) * 0.5)) saturate(var(--glass-saturation));
  -webkit-backdrop-filter: blur(calc(var(--glass-blur) * 0.5)) saturate(var(--glass-saturation));
  border: 1px solid hsl(var(--color-border) / var(--glass-border-opacity));
}

/* Proximity-reactive element (values set by motion engine) */
.proximity-field {
  --px: 0;
  --py: 0;
  --pd: 1;
  --pv: 0;
}

/* Masked text reveal animation */
.text-reveal {
  clip-path: inset(0 100% 0 0);
  animation: text-reveal var(--duration-slow) var(--ease-out) forwards;
}

@keyframes text-reveal {
  to {
    clip-path: inset(0 0 0 0);
  }
}

/* Ambient drift base */
.ambient-drift {
  animation: ambient-drift 20s ease-in-out infinite;
}

@keyframes ambient-drift {
  0%, 100% {
    transform: translate(0, 0);
  }
  25% {
    transform: translate(5px, -5px);
  }
  50% {
    transform: translate(-3px, 3px);
  }
  75% {
    transform: translate(4px, 2px);
  }
}

/* ==========================================================================
   PRINT STYLES
   ========================================================================== */

@media print {
  @page {
    size: A4;
    margin: 15mm 15mm 15mm 15mm;
  }

  /* Remove browser headers/footers by using margin: 0 and adding our own padding */
  @page :first {
    margin-top: 10mm;
  }

  html, body {
    height: auto !important;
    overflow: visible !important;
  }

  body {
    background: white !important;
    color: black !important;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  
  .no-print {
    display: none !important;
  }
  
  /* Don't append URLs to links in print (cleaner) */
  a[href]::after {
    content: none !important;
  }
}

/* ==========================================================================
   CUSTOM ANIMATIONS
   ========================================================================== */

@keyframes shimmer {
  from {
    transform: translateX(-100%) skewX(-12deg);
  }
  to {
    transform: translateX(200%) skewX(-12deg);
  }
}

.animate-shimmer {
  animation: shimmer 2.5s infinite linear;
}
```
