# Design System — Muhammad Reyhan Portfolio

## Product Context

Personal portfolio website for **Muhammad Reyhan** ("root@frey"), a self-taught developer & cybersecurity/bug-bounty enthusiast from Indonesia. Single-page portfolio (7 sections) + a print-ready `/resume` page. Audience: recruiters, fellow security researchers, dev community. The site doubles as a **security persona showcase** — bug hunting journal, certificates, bounties — mixed with developer projects.

Key personality: terminal/hacker vibe (`root@frey` logo, terminal icon, mono accents) fused with a polished, minimal, professional developer portfolio.

## Branding & Styling

- **Palette**: Near-black neutral grays (bg 4% lightness → text 95%) with a **single cyan accent** (`hsl(186 100% 50%)` in dark, `hsl(186 100% 19%)` in light). Severity colors for security: red (critical), orange (high), amber (medium), green (low). Dark mode is default.
- **Typography**: Geist Sans (UI/headings) + Geist Mono (data/code accents). Heading scale 3xl→7xl bold tracking-tight; body lg text-secondary.
- **Shape language**: rounded-lg/xl cards (0.75-1rem), pill badges (full radius), 40px "icon chip" squares (accent-subtle bg + accent icon). Thin 1px borders (`--color-border`, 15% lightness).
- **Surfaces**: flat `surface` cards + optional **glassmorphism** (`.glass`: blur 12px, 15% opacity elevated bg) for featured items (featured project cards, navbar when scrolled).
- **Texture**: full-screen fractal noise overlay at 5% opacity (mix-blend-overlay) for film grain.
- **Spacing**: generous section padding (py-16/24/32), 12-col grid for projects, 2-4 col grids for content.

## Motion / Animation Patterns (CORE — must be preserved)

The site has a **custom RAF motion engine** — this is its signature:

1. **Global ticker** — single requestAnimationFrame loop all animations subscribe to.
2. **Mouse tracking** — smoothed cursor position (frame-rate independent damping) written to CSS vars `--mx/--my/--mv` on `<html>`.
3. **Proximity-reactive cards** — cards tilt in 3D toward cursor + glow border + radial light-follow (`--px/--py/--pd/--pv`), radius 300-400px. Featured project cards & skill cards use this.
4. **Magnetic buttons** — spring-physics attraction to cursor (strength 0.5, radius 100).
5. **Scroll reveal** — damped fade+translate-up on intersection (global ticker, delays 0-0.5s).
6. **Ambient drift** — fBm noise-driven floating accent (hero blurred circle).
7. **Micro-interactions**: active:scale-[0.98] on buttons, rotating role text in hero (every 3s, AnimatePresence), navbar active underline (spring 380/30), page transition fade (0.4s).
8. **Reduced motion**: EVERYTHING degrades gracefully — `prefers-reduced-motion` disables tilt/magnetic/drift/ticker, scroll reveal becomes instant, animations collapse.

Design variations MUST keep this interactive DNA — the redesign is about visual language, not removing the motion engine.

## Layout Structure

- Fixed glass navbar (h-16/20) with logo left, section links center, theme toggle + hamburger right; mobile = fullscreen overlay menu.
- Sections flow vertically: Hero (full viewport) → About → Skills → Projects → Certificates → Bug Hunting → Resume → Footer.
- Hero: 2-col on lg — left content (pill, name, rotating role, bio, CTAs, socials), right stats (3 cards). Blurred accent orb behind.
- Content max-w-6xl (`container-lg`), section padding py-16 md:py-24 lg:py-32.

## Specific Requirements

- Keep all content from `src/content/profile.ts` (name, roles, stats, projects w/ featured flag, certificates, bug hunting entries w/ severity, work experience, education, organizations, achievements, skills categories).
- Keep `root@frey` terminal branding + IconTerminal logo.
- Keep section IDs (home/about/skills/projects/certificates/security/resume) for anchor nav.
- Keep severity color-coding for bug hunting badges/stats.
- Featured vs regular project cards must remain visually distinct.
- Dark mode default + light mode toggle must keep working.
- Accessibility: contrast AA, focus-visible rings, skip link, keyboard nav, reduced motion.
- The `/resume` page stays a clean print document (separate plain style).

## Design Tokens Reference (see .superdesign/init/theme.md for full source)

CSS custom properties, HSL format: `--color-bg` (0 0% 4%), `--color-surface` (0 0% 9%), `--color-text` (0 0% 95%), `--color-text-secondary` (0 0% 65%), `--color-border` (0 0% 15%), `--color-accent` (186 100% 50%), severity `critical 0 84% 60% / high 25 95% 53% / medium 45 93% 47% / low 142 71% 45%`. Radius lg 0.75rem / xl 1rem. Fonts: Geist Sans + Geist Mono.
