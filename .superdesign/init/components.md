# Components — Shared UI Primitives

Framework: React 19 + Next.js 16 (App Router). Styling: Tailwind CSS 4 + CSS custom properties (HSL tokens). No component library — custom primitives.

## Button (`src/components/ui/button.tsx`)

Primary interactive element. Variants: `primary | secondary | ghost | outline`; sizes `sm | md | lg`; supports `asChild` (clone child element with button styles).

```tsx
/**
 * Button Component
 *
 * Primary interactive element with consistent states.
 * Supports `asChild` pattern to render as a different element (e.g., <a>).
 */

import { forwardRef, cloneElement, isValidElement, Children } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  /** Render as the child element instead of a button */
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, children, ...props }, ref) => {
    const buttonClassName = cn(
      // Base styles
      "inline-flex items-center justify-center gap-2",
      "font-medium transition-all duration-[--duration-normal]",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--color-accent))] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(var(--color-bg))]",
      "disabled:pointer-events-none disabled:opacity-50",
      "select-none",

      // Variants
      variant === "primary" && [
        "bg-[hsl(var(--color-accent))] text-[hsl(var(--color-accent-foreground))]",
        "hover:bg-[hsl(var(--color-accent)/0.9)]",
        "active:scale-[0.98]",
      ],
      variant === "secondary" && [
        "bg-[hsl(var(--color-surface))] text-[hsl(var(--color-text))]",
        "border border-[hsl(var(--color-border))]",
        "hover:bg-[hsl(var(--color-surface-hover))] hover:border-[hsl(var(--color-border-strong))]",
        "active:scale-[0.98]",
      ],
      variant === "ghost" && [
        "text-[hsl(var(--color-text-secondary))]",
        "hover:text-[hsl(var(--color-text))] hover:bg-[hsl(var(--color-surface))]",
      ],
      variant === "outline" && [
        "border border-[hsl(var(--color-border))]",
        "text-[hsl(var(--color-text))]",
        "hover:bg-[hsl(var(--color-surface))] hover:border-[hsl(var(--color-accent))]",
        "active:scale-[0.98]",
      ],

      // Sizes
      size === "sm" && "h-8 px-3 text-sm rounded-[--radius-md]",
      size === "md" && "h-10 px-4 text-sm rounded-[--radius-md]",
      size === "lg" && "h-12 px-6 text-base rounded-[--radius-lg]",

      className
    );

    // asChild pattern: clone the child element with button styles
    if (asChild && isValidElement(children)) {
      const child = Children.only(children) as React.ReactElement<{ className?: string }>;
      return cloneElement(child, {
        className: cn(buttonClassName, child.props.className),
      });
    }

    return (
      <button ref={ref} aria-disabled={props.disabled} className={buttonClassName} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
```

## Card (`src/components/ui/card.tsx`)

Container with proximity-reactive effects (3D tilt + border glow driven by CSS vars `--px/--py/--pd`). Variants: `default` (surface bg + border) | `glass` (glassmorphism). `interactive` enables proximity field.

```tsx
/**
 * Card Component
 *
 * Container with proximity-reactive effects.
 */

"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { useProximity } from "@/hooks/use-proximity";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Enable proximity field effects */
  interactive?: boolean;
  /** Proximity detection radius */
  proximityRadius?: number;
  /** Visual variant of the card */
  variant?: "default" | "glass";
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      interactive = false,
      proximityRadius = 300,
      variant = "default",
      children,
      role = "article",
      ...props
    },
    ref
  ) => {
    const proximityElementRef = useProximity<HTMLDivElement>({
      radius: proximityRadius,
      active: interactive,
    });
    const reducedMotion = useReducedMotion();

    // Merge refs
    const mergedRef = (node: HTMLDivElement | null) => {
      proximityElementRef.current = node;
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    };

    return (
      <div
        ref={interactive ? mergedRef : ref}
        role={role}
        className={cn(
          "relative overflow-hidden rounded-[--radius-lg] transition-all duration-[--duration-normal]",
          variant === "default" &&
            "bg-[hsl(var(--color-surface))] border border-[hsl(var(--color-border))]",
          variant === "glass" && ["glass", "shadow-[inset_0_1px_0_0_hsl(var(--color-text)/0.05)]"],
          interactive &&
            !reducedMotion && [
              "proximity-field",
              "will-change-transform",
              "touch-manipulation",
              // Subtle transform based on proximity
              "[transform:perspective(1000px)_rotateX(calc(var(--py)*-2deg))_rotateY(calc(var(--px)*2deg))_translateZ(calc(var(--pd)*5px))]",
              // Border glow on proximity
              "[box-shadow:0_0_calc(var(--pd)*30px)_hsl(var(--color-accent)/calc(var(--pd)*0.15))]",
              // Enhanced feedback on touch
              "[&.is-touched]:border-[hsl(var(--color-accent)/0.5)]",
            ],
          className
        )}
        {...props}
      >
        {interactive && !reducedMotion && (
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: "var(--pd)",
              background: `radial-gradient(600px circle at calc((var(--px) + 1) * 50%) calc((var(--py) + 1) * 50%), hsl(var(--color-accent) / 0.15), transparent 40%)`,
              willChange: "background, opacity",
            }}
          />
        )}
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export const CardHeader = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col gap-1.5 p-6", className)} {...props} />
  )
);
CardHeader.displayName = "CardHeader";

export const CardTitle = forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn("text-lg font-semibold leading-tight", className)} {...props} />
  )
);
CardTitle.displayName = "CardTitle";

export const CardDescription = forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-[hsl(var(--color-text-secondary))]", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

export const CardContent = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("p-6", className)} {...props} />
);
CardContent.displayName = "CardContent";

export const CardFooter = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center gap-2 p-6", className)} {...props} />
  )
);
CardFooter.displayName = "CardFooter";
```

## Section (`src/components/ui/section.tsx`)

Page section wrapper with anchor ID, centered title/subtitle header, container sizing, vertical padding (`py-16 md:py-24 lg:py-32` by default, `flush` to remove).

```tsx
/**
 * Section Component
 * 
 * Page section wrapper with consistent spacing and ID for navigation.
 */

import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** ID for anchor navigation */
  sectionId?: string;
  /** Section title */
  title?: string;
  /** Section subtitle/description */
  subtitle?: string;
  /** Container size */
  containerSize?: "sm" | "md" | "lg" | "xl" | "full";
  /** Remove vertical padding */
  flush?: boolean;
}

export const Section = forwardRef<HTMLElement, SectionProps>(
  (
    {
      className,
      sectionId,
      title,
      subtitle,
      containerSize = "lg",
      flush = false,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <section
        ref={ref}
        id={sectionId}
        className={cn(
          "relative",
          !flush && "py-16 md:py-24 lg:py-32",
          className
        )}
        aria-labelledby={title ? `${sectionId}-title` : undefined}
        {...props}
      >
        <Container size={containerSize}>
          {(title || subtitle) && (
            <header className="mb-12 md:mb-16">
              {title && (
                <h2
                  id={`${sectionId}-title`}
                  className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight"
                >
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-4 text-lg text-[hsl(var(--color-text-secondary))] max-w-2xl">
                  {subtitle}
                </p>
              )}
            </header>
          )}
          {children}
        </Container>
      </section>
    );
  }
);

Section.displayName = "Section";
```

## Badge (`src/components/ui/badge.tsx`)

Small pill status indicator. Variants: `default` (accent-subtle bg), `outline` (border), `severity` (critical/high/medium/low colored).

```tsx
/**
 * Badge Component
 * 
 * Small status indicator with severity variants.
 */

import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import type { BugSeverity } from "@/content/profile";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "severity";
  severity?: BugSeverity;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "default", severity, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center px-2.5 py-0.5 rounded-[--radius-full]",
          "text-xs font-medium",
          "transition-colors duration-[--duration-fast]",
          
          // Default variant
          variant === "default" && [
            "bg-[hsl(var(--color-accent-subtle))]",
            "text-[hsl(var(--color-accent))]",
          ],
          
          // Outline variant
          variant === "outline" && [
            "border border-[hsl(var(--color-border))]",
            "text-[hsl(var(--color-text-secondary))]",
          ],
          
          // Severity variants
          variant === "severity" && severity === "critical" && [
            "bg-[hsl(var(--color-critical)/0.15)]",
            "text-[hsl(var(--color-critical))]",
            "border border-[hsl(var(--color-critical)/0.3)]",
          ],
          variant === "severity" && severity === "high" && [
            "bg-[hsl(var(--color-high)/0.15)]",
            "text-[hsl(var(--color-high))]",
            "border border-[hsl(var(--color-high)/0.3)]",
          ],
          variant === "severity" && severity === "medium" && [
            "bg-[hsl(var(--color-medium)/0.15)]",
            "text-[hsl(var(--color-medium))]",
            "border border-[hsl(var(--color-medium)/0.3)]",
          ],
          variant === "severity" && severity === "low" && [
            "bg-[hsl(var(--color-low)/0.15)]",
            "text-[hsl(var(--color-low))]",
            "border border-[hsl(var(--color-low)/0.3)]",
          ],
          
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";
```

## Container (`src/components/ui/container.tsx`)

Responsive max-width wrapper. Sizes: `sm` max-w-2xl, `md` max-w-4xl, `lg` max-w-6xl, `xl` max-w-7xl, `full`. Padding: `px-4 sm:px-6 lg:px-8`.

```tsx
/**
 * Container Component
 * 
 * Responsive max-width wrapper.
 */

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size = "lg", children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "mx-auto w-full px-4 sm:px-6 lg:px-8",
          size === "sm" && "max-w-2xl",
          size === "md" && "max-w-4xl",
          size === "lg" && "max-w-6xl",
          size === "xl" && "max-w-7xl",
          size === "full" && "max-w-full",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Container.displayName = "Container";
```

## ExternalLink (`src/components/ui/external-link.tsx`)

Secure external link (`target="_blank" rel="noopener noreferrer"`), accent colored, optional external-link icon.

```tsx
/**
 * External Link Component
 * 
 * Secure external links with proper rel attributes.
 */

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ExternalLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Show external link icon */
  showIcon?: boolean;
}

export const ExternalLink = forwardRef<HTMLAnchorElement, ExternalLinkProps>(
  ({ className, href, children, showIcon = false, ...props }, ref) => {
    return (
      <a
        ref={ref}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex items-center gap-1",
          "text-[hsl(var(--color-accent))] hover:underline",
          "transition-colors duration-[--duration-fast]",
          className
        )}
        {...props}
      >
        {children}
        {showIcon && (
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        )}
      </a>
    );
  }
);

ExternalLink.displayName = "ExternalLink";
```

## MagneticButton (`src/components/ui/magnetic-button.tsx`)

Button wrapped with magnetic cursor attraction (spring physics). Props: `magnetic` (default true), `strength` (0-1, default 0.5), `radius` (default 100).

```tsx
"use client";

import * as React from "react";
import { Button, ButtonProps } from "@/components/ui/button";
import { useMagnetic } from "@/hooks/use-magnetic";
import { cn } from "@/lib/utils";

export interface MagneticButtonProps extends ButtonProps {
  /** Whether the magnetic effect is enabled. Default: true */
  magnetic?: boolean;
  /** Strength of the magnetic pull (0-1). Default: 0.5 */
  strength?: number;
  /** Radius in pixels where the effect is active. Default: 100 */
  radius?: number;
}

export const MagneticButton = React.forwardRef<HTMLButtonElement, MagneticButtonProps>(
  (
    { magnetic = true, strength = 0.5, radius = 100, className, style, disabled, ...props },
    ref
  ) => {
    // Determine effective strength - disabled buttons shouldn't move
    const effectiveStrength = disabled ? 0 : strength;
    const isMagnetic = magnetic && !disabled;

    const {
      ref: magneticElementRef,
      x,
      y,
    } = useMagnetic<HTMLButtonElement>({
      strength: effectiveStrength,
      radius,
    });

    // Combine refs to ensure both the hook and the parent get access to the element
    const setRefs = React.useCallback(
      (node: HTMLButtonElement | null) => {
        // Update magnetic ref
        magneticElementRef.current = node;

        // Update forwarded ref
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          (ref as React.MutableRefObject<HTMLButtonElement | null>).current = node;
        }
      },
      [magneticElementRef, ref]
    );

    const transformStyle = isMagnetic ? { transform: `translate3d(${x}px, ${y}px, 0)` } : {};

    return (
      <Button
        ref={setRefs}
        className={cn("will-change-transform", className)}
        style={{ ...style, ...transformStyle }}
        disabled={disabled}
        aria-disabled={disabled}
        {...props}
      />
    );
  }
);

MagneticButton.displayName = "MagneticButton";
```

## Skeleton (`src/components/ui/skeleton.tsx`)

Loading placeholder. Variants: `text | circular | rectangular`. Custom pulse keyframes, static at 0.6 opacity under reduced motion.

```tsx
import { cn } from "@/lib/utils";

/**
 * Skeleton Primitive Component
 * 
 * A loading placeholder that mimics the shape of content.
 * Uses CSS keyframes for a custom pulse animation (0.4 -> 1 -> 0.4 opacity).
 * Respects prefers-reduced-motion by becoming static at 0.6 opacity.
 */

// Define styles as a constant to ensure consistent injection
// Using a unique class name to avoid conflicts
const SKELETON_STYLES = `
  @keyframes skeleton-pulse {
    0% { opacity: 0.4; }
    50% { opacity: 1; }
    100% { opacity: 0.4; }
  }
  
  .skeleton-primitive {
    /* Use surface-hover token which provides the correct luminance shift for both light (darker) and dark (lighter) modes */
    background-color: hsl(var(--color-surface-hover));
    animation: skeleton-pulse 1.5s ease-in-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    .skeleton-primitive {
      animation: none !important;
      opacity: 0.6 !important;
    }
  }
`;

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "circular" | "rectangular";
  width?: string | number;
  height?: string | number;
}

export function Skeleton({
  className,
  variant = "text",
  width,
  height,
  style,
  ...props
}: SkeletonProps) {
  return (
    <>
      <style>{SKELETON_STYLES}</style>
      <div
        className={cn(
          "skeleton-primitive",
          // Text variant default sizing
          variant === "text" && "h-4 w-full rounded-sm",
          // Shape variants
          variant === "circular" && "rounded-full",
          variant === "rectangular" && "rounded-md",
          className
        )}
        style={{
          width,
          height,
          ...style,
        }}
        {...props}
      />
    </>
  );
}
```

## NoiseOverlay (`src/components/ui/noise-overlay.tsx`)

Fullscreen fixed SVG fractal-noise overlay (opacity 0.05, mix-blend-overlay, z-9999). Film grain texture over everything.

```tsx
import { cn } from "@/lib/utils";

interface NoiseOverlayProps {
  className?: string;
  opacity?: number;
}

export function NoiseOverlay({ className, opacity = 0.05 }: NoiseOverlayProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-[9999] h-full w-full select-none mix-blend-overlay",
        className
      )}
      style={{ opacity }}
    >
      <filter id="noise">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.8"
          numOctaves="3"
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#noise)" />
    </svg>
  );
}
```

## Reveal (`src/components/reveal.tsx`)

Scroll-reveal wrapper — fades/slides children in on scroll via `useScrollReveal` (damped animation on global ticker).

```tsx
"use client";

import type { ReactNode } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const { ref } = useScrollReveal<HTMLDivElement>({ delay });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
```

## ScrollToTop (`src/components/scroll-to-top.tsx`)

Floating circular secondary button bottom-right, appears after 500px scroll, smooth scrolls to top.

```tsx
/**
 * Scroll to Top Button
 */

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { IconChevronUp } from "@/components/ui/icons";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed bottom-6 right-6 z-[var(--z-sticky)]"
        >
          <Button
            variant="secondary"
            size="sm"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="w-10 h-10 p-0 rounded-full shadow-lg"
          >
            <IconChevronUp size={20} />
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

## PrintButton (`src/components/print-button.tsx`)

Plain gray button (`bg-gray-900 text-white`) that calls `window.print()`, hidden in print.

```tsx
"use client";

export function PrintButton() {
  return (
    <div className="mt-8 text-center print:hidden">
      <button
        onClick={() => window.print()}
        className="px-6 py-2 bg-gray-900 text-white rounded hover:bg-gray-800 transition-colors"
      >
        Print Resume
      </button>
      <p className="text-sm text-gray-500 mt-2">
        Use Ctrl+P / Cmd+P for best results
      </p>
    </div>
  );
}
```

## DebugPanel (`src/components/debug-panel.tsx`)

Dev-only floating panel (bottom-right, z-9999, mono font, toggle button "🔧") showing mouse X/Y, velocity, active section, and CSS var legend (`--px`, `--py`, `--pv`, `--pd`). Returns null outside development.

```tsx
"use client";

import { useState, useEffect } from "react";
import { mouse } from "@/lib/motion";

/**
 * Debug Panel - Dev-only component for inspecting motion variables
 * Displays: cursor velocity, proximity strength, active section
 * Only visible in development mode
 */
export function DebugPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [motionData, setMotionData] = useState({
    mouseX: 0,
    mouseY: 0,
    velocity: 0,
    activeSection: "home",
  });

  // Only render in development
  if (process.env.NODE_ENV !== "development") {
    return null;
  }

  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    const interval = setInterval(() => {
      const state = mouse.get();
      const activeEl = document.querySelector("[data-section].active");
      setMotionData({
        mouseX: Math.round(state.current.x),
        mouseY: Math.round(state.current.y),
        velocity: Math.round(state.normalizedSpeed * 100) / 100,
        activeSection: activeEl?.getAttribute("data-section") || "unknown",
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-[9999] font-mono text-xs">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-surface border border-border px-2 py-1 rounded hover:bg-muted transition-colors"
        aria-label="Toggle debug panel"
      >
        {isOpen ? "×" : "🔧"}
      </button>

      {isOpen && (
        <div className="absolute bottom-full right-0 mb-2 bg-surface border border-border rounded p-3 min-w-[200px] shadow-lg">
          <h4 className="font-semibold text-accent mb-2 border-b border-border pb-1">
            Motion Debug
          </h4>
          <div className="space-y-1 text-muted">
            <div className="flex justify-between">
              <span>Mouse X:</span>
              <span className="text-foreground">{motionData.mouseX}px</span>
            </div>
            <div className="flex justify-between">
              <span>Mouse Y:</span>
              <span className="text-foreground">{motionData.mouseY}px</span>
            </div>
            <div className="flex justify-between">
              <span>Velocity:</span>
              <span className="text-foreground">{motionData.velocity}</span>
            </div>
            <div className="flex justify-between">
              <span>Active:</span>
              <span className="text-accent">{motionData.activeSection}</span>
            </div>
          </div>
          <div className="mt-2 pt-2 border-t border-border text-muted/60">
            <div>--px: cursor proximity X</div>
            <div>--py: cursor proximity Y</div>
            <div>--pv: cursor velocity</div>
            <div>--pd: cursor distance</div>
          </div>
        </div>
      )}
    </div>
  );
}
```

## Icons (`src/components/ui/icons.tsx`)

Self-contained inline SVG icon components (no external icon lib). All accept `size` and `className`; stroke icons use `strokeWidth={2}` + `fill="none"`. Full list: IconGitHub, IconLinkedIn, IconTwitter, IconMail, IconMapPin, IconArrowRight, IconDownload, IconExternalLink, IconSun, IconMoon, IconMenu, IconX, IconChevronUp, IconShield, IconAward, IconBriefcase, IconGraduationCap, IconTerminal, IconCode. (Full source is 386 lines — key shapes: GitHub octocat filled path, LinkedIn box, Twitter X, shield outline `M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10`, award ribbon `M15.477 12.89 17 22l-5-3-5 3 1.523-9.11`, terminal chevron `M4 17l6-6-6-6` + line `M12 19h8`.)
