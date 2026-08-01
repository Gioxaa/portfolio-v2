# Routes — Page/Route Mapping

File-based routing (Next.js App Router).

| URL | File | Layout | Renders |
|---|---|---|---|
| `/` | `src/app/(main)/page.tsx` | MainLayout | HomePage — 7 sections stacked: Hero, About, Skills, Projects, Certificates, BugHunting, Resume |
| `/resume` | `src/app/resume/page.tsx` | RootLayout only (no navbar/footer) | Print-friendly resume (white bg, gray text, section headings uppercase w/ border-b) |
| (global) | `src/app/loading.tsx` | — | Skeleton loading screen mirroring hero + 3 generic section placeholders |
| (global) | `src/app/template.tsx` | — | Framer Motion fade-in page transition |

## `/` Home Page

`src/app/(main)/page.tsx` — imports all 7 sections from `@/sections`:

```tsx
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <CertificatesSection />
      <BugHuntingSection />
      <ResumeSection />
    </>
  );
}
```

Section order & anchor IDs: `home` → `about` → `skills` → `projects` → `certificates` → `security` (Bug Hunting) → `resume`.

## `/resume` Resume Page

`src/app/resume/page.tsx` — standalone print-oriented document (225 lines): white background `bg-white text-gray-900`, Container max-w-4xl. Sections: header (name h1 3xl bold, title, location + social links), Summary, Experience, Education, Organizations, Skills (2-col grid), Certifications (2-col grid, first 8), Key Achievements, Security Research, Print button (`print:hidden`). Uses plain Tailwind gray palette + `print:` variants — intentionally separate from the site design system.
