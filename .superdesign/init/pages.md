# Pages — Component Dependency Trees

## / (Home Page)
Entry: `src/app/(main)/page.tsx`
Layout: `src/app/(main)/layout.tsx` (MainLayout)

Dependencies:
- src/app/(main)/layout.tsx
  - src/components/navbar.tsx
    - src/hooks/use-active-section.ts
    - src/hooks/use-theme.ts
    - src/components/ui/container.tsx
    - src/components/ui/button.tsx
    - src/components/ui/icons.tsx
    - src/content/profile.ts
  - src/components/footer.tsx
    - src/components/ui/container.tsx
    - src/components/ui/external-link.tsx
    - src/components/ui/icons.tsx
    - src/content/profile.ts
  - src/components/motion-provider.tsx
    - src/lib/motion/mouse.ts
    - src/lib/motion/ticker.ts
    - src/hooks/use-reduced-motion.ts
  - src/components/scroll-to-top.tsx
    - src/components/ui/button.tsx
    - src/components/ui/icons.tsx
  - src/components/debug-panel.tsx (dev only)
    - src/lib/motion/mouse.ts
- src/sections/hero.tsx
  - src/components/ui/section.tsx → container.tsx
  - src/components/ui/button.tsx
  - src/components/ui/external-link.tsx
  - src/components/ui/icons.tsx
  - src/content/profile.ts
  - src/hooks/use-reduced-motion.ts, use-frame.ts, use-scroll-reveal.ts
  - src/lib/motion/noise.ts
- src/sections/about.tsx
  - src/components/ui/section.tsx, card.tsx, icons.tsx
  - src/content/profile.ts
  - src/hooks/use-scroll-reveal.ts
- src/sections/skills.tsx
  - src/components/ui/section.tsx, card.tsx, badge.tsx
  - src/components/reveal.tsx
  - src/content/profile.ts
- src/sections/projects.tsx
  - src/components/ui/section.tsx, card.tsx, badge.tsx, external-link.tsx, icons.tsx
  - src/components/reveal.tsx
  - src/content/profile.ts
- src/sections/certificates.tsx
  - @radix-ui/react-dialog
  - framer-motion (motion, AnimatePresence)
  - src/components/ui/section.tsx, card.tsx, button.tsx, badge.tsx, icons.tsx, external-link.tsx
  - src/components/reveal.tsx
  - src/content/profile.ts
  - src/hooks/use-reduced-motion.ts
- src/sections/bug-hunting.tsx
  - src/components/ui/section.tsx, card.tsx, badge.tsx, icons.tsx
  - src/components/reveal.tsx
  - src/content/profile.ts
- src/sections/resume.tsx
  - src/components/ui/section.tsx, card.tsx, button.tsx, badge.tsx, icons.tsx
  - src/components/reveal.tsx
  - src/content/profile.ts

Shared leaf deps everywhere: src/lib/utils/index.ts (cn), src/lib/motion/* (easing, ticker, mouse, noise), src/hooks/* (use-reduced-motion, use-frame, use-scroll-reveal, use-proximity, use-magnetic).

## /resume (Resume Page)
Entry: `src/app/resume/page.tsx`
Layout: RootLayout only (src/app/layout.tsx) — no navbar/footer

Dependencies:
- src/components/ui/container.tsx
- src/content/profile.ts
- (self-contained print styles, plain gray palette)

## Section structure summary (Home)

- **HeroSection** (`flush`, min-h-screen, 2-col lg grid): left = location pill badge (IconMapPin), huge name (split 2 lines, 4xl-7xl bold), rotating role line (AnimatePresence, every 3s), short bio, CTA row (primary "View Projects" + outline "Download Resume"), social icons (GitHub/LinkedIn); right = 3 stats cards (value 3xl-5xl accent + label). Background: blurred accent circle drifting via ambientDrift.
- **AboutSection**: 3-col grid (md:2, lg:3) — Education / Organizations / Key Achievements cards with icon chips (IconGraduationCap, IconBriefcase, IconAward).
- **SkillsSection**: 2-col grid of interactive proximity cards (radius 400), category title + description + tag-cloud outline badges.
- **ProjectsSection**: 12-col grid, featured = md:col-span-8 glass interactive card w/ footer links (Code/Live), regular = md:col-span-4 outline badges max 3 tags.
- **CertificatesSection**: 4-col grid of award cards (icon chip + title + issuer + date) opening Radix Dialog modal w/ framer-motion overlay/content, verify credential link.
- **BugHuntingSection**: 4 stat cards (Critical/High/Medium counts + Total Bounties) then journal entries sorted by severity, shield icon color-coded, severity badge, platform/date/bounty/CVE on right.
- **ResumeSection**: centered "View Printable Resume" button + alternating vertical timeline (center line, dots, cards left/right).
