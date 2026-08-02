"use client";

import { Container } from "@/components/ui";
import { Button } from "@/components/ui/button";
import { IconDownload, IconGitHub } from "@/components/ui/icons";
import {
  profile,
  openSourceContributions,
  type OpenSourceContribution,
} from "@/content/profile";
import { cn } from "@/lib/utils";

const LEVEL_LABEL: Record<string, string> = {
  critical: "CRITICAL",
  high: "HIGH",
  medium: "MEDIUM",
  low: "LOW",
};

const LEVEL_TONE: Record<string, string> = {
  critical: "bg-[hsl(var(--color-critical)/0.12)] text-[hsl(0_80%_38%)]",
  high: "bg-[hsl(var(--color-high)/0.12)] text-[hsl(25_90%_40%)]",
  medium: "bg-[hsl(var(--color-medium)/0.12)] text-[hsl(40_90%_30%)]",
  low: "bg-[hsl(var(--color-low)/0.12)] text-[hsl(142_60%_30%)]",
};

const LINK_TONE = "text-[hsl(15_55%_42%)] hover:underline print:text-gray-700 print:no-underline";

function groupContributions(contributions: OpenSourceContribution[]) {
  const groups = new Map<string, OpenSourceContribution[]>();
  for (const c of contributions) {
    const list = groups.get(c.repo) ?? [];
    list.push(c);
    groups.set(c.repo, list);
  }
  return [...groups.entries()].sort((a, b) => b[1].length - a[1].length);
}

function formatDateRange(start: string, end: string | null): string {
  const fmt = (s: string): string => {
    const [y, m] = s.split("-");
    if (!m) return y;
    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];
    return `${months[Number(m) - 1]} ${y}`;
  };
  return `${fmt(start)} — ${end ? fmt(end) : "Present"}`;
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-lg font-semibold text-gray-900 mb-2 uppercase tracking-wide border-b border-gray-200 pb-1 print:text-black print:border-gray-400">
      {children}
    </h2>
  );
}

export default function ResumePage() {
  const currentYear = new Date().getFullYear();
  const yearsExperience = currentYear - profile.personal.startYear;
  const mergedCount = openSourceContributions.filter((c) => c.status === "merged").length;
  const grouped = groupContributions(openSourceContributions);
  const projects = [...profile.projects]
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 3);

  return (
    <div
      data-resume
      className="resume-document bg-[hsl(var(--color-bg))] print:bg-white"
    >
      <Container
        size="md"
        className="py-8 print:py-0"
      >
        <div className="bg-white text-gray-900 print:text-black rounded-2xl border border-[hsl(var(--color-border-strong))] shadow-lg print:rounded-none print:border-0 print:shadow-none">
          <div className="p-8 md:p-10 space-y-6">
            <header className="border-b-2 border-gray-200 pb-6 mb-2 print:border-gray-400">
              <h1 className="font-display text-3xl font-bold text-gray-900 print:text-black">
                {profile.personal.name}
              </h1>
              <p className="text-lg text-gray-600 mt-1 print:text-gray-700">
                {profile.personal.title}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm text-gray-600 print:text-gray-700">
                <span>{profile.personal.location}</span>
                {profile.personal.socialLinks.map((link) => (
                  <a
                    key={link.platform}
                    href={link.platform === "email" ? `mailto:${link.url}` : link.url}
                    className={LINK_TONE}
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </header>

            <section>
              <SectionHeading>Summary</SectionHeading>
              <p className="text-gray-700 leading-relaxed print:text-gray-800">
                {profile.personal.bio}
              </p>
              <p className="text-sm text-gray-600 mt-2 print:text-gray-700">
                {yearsExperience}+ years of self-directed development · {openSourceContributions.length}{" "}
                open-source PRs merged · 17 vulnerabilities disclosed via responsible disclosure
              </p>
            </section>

            <section>
              <SectionHeading>Security Research</SectionHeading>
              <div className="space-y-4">
                {profile.bugHunting.map((bug) => (
                  <div key={bug.id} className="print:break-inside-avoid">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-gray-900 print:text-black">
                        {bug.title}
                      </h3>
                      <span
                        className={cn(
                          "px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold rounded-full",
                          LEVEL_TONE[bug.severity]
                        )}
                      >
                        {LEVEL_LABEL[bug.severity]}
                      </span>
                      <span className="text-sm text-gray-500 print:text-gray-600 ml-auto">
                        {bug.date}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mt-1 leading-relaxed print:text-gray-800">
                      {bug.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <SectionHeading>Open Source Contributions</SectionHeading>
              <p className="text-sm text-gray-600 mb-3 print:text-gray-700">
                {mergedCount} pull requests merged into third-party projects — working within
                existing codebases, responding to maintainer review, and following contribution
                conventions.
              </p>
              <div className="space-y-3">
                {grouped.map(([repo, entries]) => (
                  <div key={repo} className="print:break-inside-avoid">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-900 text-sm print:text-black">
                        {repo}
                      </h3>
                      <span className="text-sm text-gray-500 print:text-gray-600">
                        {entries.filter((e) => e.status === "merged").length} merged ·{" "}
                        {entries.length} total
                      </span>
                    </div>
                    <ul className="mt-1 text-sm text-gray-700 list-disc list-inside print:text-gray-800">
                      {entries
                        .filter((e) => e.status === "merged")
                        .slice(0, 2)
                        .map((e, i) => (
                          <li key={i}>{e.description}</li>
                        ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <SectionHeading>Projects</SectionHeading>
              <div className="space-y-3">
                {projects.map((project) => (
                  <div key={project.slug} className="print:break-inside-avoid">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-900 print:text-black">
                        {project.title}
                        {project.featured && (
                          <span className="ml-2 text-xs font-medium text-gray-500 uppercase tracking-wide print:text-gray-600">
                            Featured
                          </span>
                        )}
                      </h3>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn("inline-flex items-center gap-1 text-sm", LINK_TONE)}
                        >
                          <IconGitHub size={14} />
                          <span className="ml-1">Source</span>
                        </a>
                      )}
                    </div>
                    <p className="text-sm text-gray-700 mt-1 print:text-gray-800">
                      {project.description}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5 print:text-gray-600">
                      {project.tags.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <SectionHeading>Skills</SectionHeading>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 print:gap-2">
                {profile.skillCategories.map((category) => (
                  <div key={category.name} className="print:break-inside-avoid">
                    <h3 className="font-medium text-gray-900 text-sm print:text-black">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-600 print:text-gray-700">
                      {category.skills
                        .slice(0, 3)
                        .map((s) => s.name)
                        .join(", ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <SectionHeading>Education</SectionHeading>
              <div className="space-y-3">
                {profile.education.map((edu, index) => (
                  <div key={index} className="flex justify-between items-start print:break-inside-avoid">
                    <div>
                      <h3 className="font-semibold text-gray-900 print:text-black">
                        {edu.institution}
                      </h3>
                      <p className="text-gray-600 print:text-gray-700">
                        {edu.degree}
                        {edu.field ? ` — ${edu.field}` : ""}
                      </p>
                    </div>
                    <span className="text-sm text-gray-500 print:text-gray-600 whitespace-nowrap">
                      {edu.startYear} – {edu.endYear || "Present"}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <SectionHeading>Certifications</SectionHeading>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                {profile.certificates.map((cert) => (
                  <div key={cert.id} className="flex justify-between print:break-inside-avoid">
                    <span className="text-gray-700 print:text-gray-800">{cert.title}</span>
                    <span className="text-gray-500 print:text-gray-600">{cert.issuer}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <SectionHeading>Organizations & Leadership</SectionHeading>
              <div className="space-y-3">
                {profile.organizations.map((org, index) => (
                  <div key={index} className="print:break-inside-avoid">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-900 print:text-black">
                          {org.role}
                        </h3>
                        <p className="text-gray-600 print:text-gray-700">{org.name}</p>
                      </div>
                      <span className="text-sm text-gray-500 print:text-gray-600 whitespace-nowrap">
                        {formatDateRange(org.startDate, org.endDate)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mt-1 print:text-gray-800">
                      {org.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <div className="mt-8 text-center print:hidden">
              <Button
                variant="terracotta"
                size="lg"
                onClick={() => window.print()}
              >
                <IconDownload size={18} />
                Print Resume
              </Button>
              <p className="text-sm text-gray-500 mt-2">
                Tip: In print dialog, disable &quot;Headers and footers&quot; for clean output
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
