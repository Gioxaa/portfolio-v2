# Extractable Components

Candidates for Superdesign DraftComponents (reusable across pages/sections).

## Layout Components

### NavBar
- Source: `src/components/navbar.tsx`
- Category: layout
- Description: Fixed top nav with terminal logo, section links with animated active underline, theme toggle, mobile fullscreen menu
- Extractable props: activeItem (string, default: "home"), theme (string, default: "dark")
- Hardcoded: "root@frey" logo text + IconTerminal, nav item labels (Home/About Me/Skills/Works & Projects/Certificates/Bug Hunting/Resume), icon names, all CSS

### Footer
- Source: `src/components/footer.tsx`
- Category: layout
- Description: Border-top footer with copyright text and social icon links
- Extractable props: (none — static)
- Hardcoded: copyright line format, social icon names, all CSS

## Basic Components

### SectionHeader
- Source: `src/components/ui/section.tsx`
- Category: basic
- Description: Section wrapper with centered title (3xl-5xl bold) + subtitle, container + vertical padding
- Extractable props: title (string), subtitle (string), sectionId (string)
- Hardcoded: header spacing (mb-12 md:mb-16), typography classes, all CSS

### Card
- Source: `src/components/ui/card.tsx`
- Category: basic
- Description: Surface container with optional proximity-interactive 3D tilt + glow
- Extractable props: variant (string: default|glass), interactive (boolean)
- Hardcoded: proximity CSS vars wiring, inner radial gradient overlay, all CSS

### Reveal
- Source: `src/components/reveal.tsx`
- Category: basic
- Description: Scroll-reveal wrapper (fade + translate up on intersection)
- Extractable props: delay (number, default 0)
- Hardcoded: animation mechanics (damped RAF), all CSS

### IconChip
- Source: pattern in sections (e.g. `about.tsx` line 30: `w-10 h-10 rounded-[--radius-lg] bg-[hsl(var(--color-accent-subtle))] flex items-center justify-center` with accent icon inside)
- Category: basic
- Description: 40px rounded square chip with accent-subtle bg + accent-colored icon (used in About, Resume, BugHunting, Certificates)
- Extractable props: icon (string), size (number, default 20)
- Hardcoded: chip size/radius/colors, all CSS
