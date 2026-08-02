# Layouts — Shared Layout Components

## RootLayout (`src/app/layout.tsx`)

Base HTML shell only: Geist Sans + Geist Mono fonts (as CSS variables `--font-geist-sans` / `--font-geist-mono`), `lang="en"`, forced `dark` class on `<html>`, `<body className="min-h-screen flex flex-col">` rendering children + `<NoiseOverlay />`. Metadata: title "Muhammad Reyhan | Self-taught Developer & Security Enthusiast", OpenGraph id_ID.

```tsx
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { NoiseOverlay } from "@/components/ui/noise-overlay";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Reyhan | Self-taught Developer & Security Enthusiast",
  description:
    "Self-taught developer passionate about programming, cybersecurity, and prompt engineering. Building tools and exploring the intersection of AI and security.",
  keywords: [
    "self-taught developer",
    "security enthusiast",
    "prompt engineering",
    "cybersecurity",
    "portfolio",
    "indonesia",
  ],
  authors: [{ name: "Muhammad Reyhan" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: "Muhammad Reyhan | Self-taught Developer & Security Enthusiast",
    description:
      "Self-taught developer passionate about programming, cybersecurity, and prompt engineering.",
    siteName: "Muhammad Reyhan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Reyhan | Self-taught Developer & Security Enthusiast",
    description:
      "Self-taught developer passionate about programming, cybersecurity, and prompt engineering.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

/**
 * Root Layout - Base HTML structure only
 * Navbar/Footer handled by (main) route group layout
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col">
        {children}
        <NoiseOverlay />
      </body>
    </html>
  );
}
```

## MainLayout (`src/app/(main)/layout.tsx`)

Route-group layout for pages needing navbar/footer: `<MotionProvider><Navbar /><main className="flex-1">{children}</main><Footer /><ScrollToTop /><DebugPanel /></MotionProvider>`.

```tsx
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { MotionProvider } from "@/components/motion-provider";
import { ScrollToTop } from "@/components/scroll-to-top";
import { DebugPanel } from "@/components/debug-panel";

/**
 * Main Layout - Used for pages that need navbar/footer
 * Route group (main) doesn't affect URL structure
 */
export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MotionProvider>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <ScrollToTop />
      <DebugPanel />
    </MotionProvider>
  );
}
```

## Template (`src/app/template.tsx`)

Page-transition wrapper (remounts on navigation): Framer Motion fade+slide-up (opacity 0→1, y 8→0, 0.4s, ease `[0.33,1,0.68,1]`); disabled entirely under reduced motion.

```tsx
/**
 * Template
 * 
 * Page transitions with Framer Motion.
 * Unlike layout, template remounts on navigation.
 */

"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        ease: [0.33, 1, 0.68, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
```

## Navbar (`src/components/navbar.tsx`)

Fixed top header (z-sticky=200), transparent → blurred glass when scrolled (`bg-bg/80 backdrop-blur-md border-b`). Logo: `IconTerminal` + `root@frey` (bold). Desktop: nav items with animated underline indicator (`motion.span layoutId="navbar-indicator"` spring 380/30) for active section. Right: theme toggle (sun/moon) + mobile hamburger. Mobile: fullscreen overlay menu (bg-bg/95 backdrop-blur, stacked 2xl items, accent for active). Skip link `#home` top-left. Smooth scroll via `scrollIntoView`.

```tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useActiveSection } from "@/hooks/use-active-section";
import { useTheme } from "@/hooks/use-theme";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { IconSun, IconMoon, IconMenu, IconX, IconTerminal } from "@/components/ui/icons";
import { navItems, sectionIds } from "@/content/profile";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection([...sectionIds]);
  const { theme, toggleTheme } = useTheme();

  // Track scroll position for background opacity
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      e.preventDefault();
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setIsMobileMenuOpen(false);
      }
    },
    []
  );

  return (
    <>
      {/* Skip Link */}
      <a href="#home" className="skip-link">
        Skip to main content
      </a>

      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-[var(--z-sticky)]",
          "transition-all duration-[--duration-normal]",
          isScrolled
            ? "bg-[hsl(var(--color-bg)/0.8)] backdrop-blur-md border-b border-[hsl(var(--color-border))]"
            : "bg-transparent"
        )}
      >
        <Container>
          <nav
            className="flex items-center justify-between h-16 md:h-20"
            aria-label="Main navigation"
          >
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "home")}
              className="flex items-center gap-2 text-lg font-bold tracking-tight hover:text-[hsl(var(--color-accent))] transition-colors"
            >
              <IconTerminal size={20} className="text-[hsl(var(--color-accent))]" />
              <span>root@frey</span>
            </a>

            {/* Desktop Navigation */}
            <ul className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={cn(
                      "relative px-3 py-2 text-sm font-medium",
                      "transition-colors duration-[--duration-fast]",
                      activeSection === item.id
                        ? "text-[hsl(var(--color-text))]"
                        : "text-[hsl(var(--color-text-muted))] hover:text-[hsl(var(--color-text-secondary))]"
                    )}
                  >
                    {item.label}
                    {activeSection === item.id && (
                      <motion.span
                        layoutId="navbar-indicator"
                        className="absolute inset-x-1 -bottom-px h-0.5 bg-[hsl(var(--color-accent))]"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                className="w-9 h-9 p-0"
              >
                {theme === "dark" ? (
                  <IconSun size={18} />
                ) : (
                  <IconMoon size={18} />
                )}
              </Button>

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
                className="md:hidden w-9 h-9 p-0"
              >
                {isMobileMenuOpen ? (
                  <IconX size={20} />
                ) : (
                  <IconMenu size={20} />
                )}
              </Button>
            </div>
          </nav>
        </Container>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[calc(var(--z-sticky)-1)] bg-[hsl(var(--color-bg)/0.95)] backdrop-blur-sm md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <nav
            className="flex flex-col items-center justify-center h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <ul className="flex flex-col items-center gap-4">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={cn(
                      "text-2xl font-medium",
                      "transition-colors duration-[--duration-fast]",
                      activeSection === item.id
                        ? "text-[hsl(var(--color-accent))]"
                        : "text-[hsl(var(--color-text-secondary))] hover:text-[hsl(var(--color-text))]"
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </motion.div>
      )}
    </>
  );
}
```

## Footer (`src/components/footer.tsx`)

Border-top footer (`py-8`), centered row: `© {year} Muhammad Reyhan. All rights reserved.` (muted) left, social icon links (github/linkedin/twitter, 20px, muted → text hover) right.

```tsx
/**
 * Footer Component
 */

import { Container } from "@/components/ui/container";
import { ExternalLink } from "@/components/ui/external-link";
import { IconGitHub, IconLinkedIn, IconTwitter } from "@/components/ui/icons";
import { profile } from "@/content/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  const socialIcons = {
    github: IconGitHub,
    linkedin: IconLinkedIn,
    twitter: IconTwitter,
  };

  return (
    <footer className="border-t border-[hsl(var(--color-border))] py-8 mt-auto">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[hsl(var(--color-text-muted))]">
            &copy; {currentYear} {profile.personal.name}. All rights reserved.
          </p>
          
          <div className="flex items-center gap-4">
            {profile.personal.socialLinks
              .filter((link) => link.platform !== "email")
              .map((link) => {
                const Icon = socialIcons[link.platform as keyof typeof socialIcons];
                if (!Icon) return null;
                
                return (
                  <ExternalLink
                    key={link.platform}
                    href={link.url}
                    aria-label={link.label}
                    className="text-[hsl(var(--color-text-muted))] hover:text-[hsl(var(--color-text))]"
                  >
                    <Icon size={20} />
                  </ExternalLink>
                );
              })}
          </div>
        </div>
      </Container>
    </footer>
  );
}
```

## MotionProvider (`src/components/motion-provider.tsx`)

Client-only initializer: on mount (unless reduced motion), calls `mouse.init()` and subscribes `mouse.update(delta)` to the global RAF ticker; cleans up on unmount. Renders children passthrough.

```tsx
/**
 * Motion Provider
 * 
 * Initializes the motion engine and provides context.
 */

"use client";

import { useEffect } from "react";
import { mouse } from "@/lib/motion/mouse";
import { globalTicker } from "@/lib/motion/ticker";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface MotionProviderProps {
  children: React.ReactNode;
}

export function MotionProvider({ children }: MotionProviderProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    // Initialize mouse tracking
    mouse.init();

    // Add mouse update to global ticker
    const cleanup = globalTicker.add((_time, delta) => {
      mouse.update(delta);
    });

    return () => {
      cleanup();
      mouse.destroy();
    };
  }, [reducedMotion]);

  return <>{children}</>;
}
```
