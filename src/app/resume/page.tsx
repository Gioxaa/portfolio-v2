"use client";

import { Container } from "@/components/ui";
import { profile, openSourceContributions } from "@/content/profile";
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
    <h2 className="text-lg font-semibold text-gray-900 mb-2 uppercase tracking-wide border-b border-gray-200 pb-1 print:text-black print:border-gray-400">
      {children}
    </h2>
  );
}

export default function ResumePage() {
  const currentYear = new Date().getFullYear();
  const yearsExperience = currentYear - profile.personal.startYear;
  const projects = [...profile.projects]
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 3);

  return (
    <div data-resume className="resume-document min-h-screen bg-white text-gray-900 print:text-black">
      <Container size="md" className="py-8">
        <header className="border-b-2 border-gray-200 pb-6 mb-6 print:border-gray-400">
          <h1 className="text-3xl font-bold text-gray-900 print:text-black">
            {profile.personal.name}
          </h1>
          <p className="text-lg text-gray-600 mt-1 print:text-gray-700">
            {profile.personal.title}
          </p>
          <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-600 print:text-gray-700">
            <span>{profile.personal.location}</span>
            {profile.personal.socialLinks.map((link) => (
              <a
                key={link.platform}
                href={link.platform === "email" ? `mailto:${link.url}` : link.url}
                className="text-gray-700 hover:text-gray-900 hover:underline print:text-gray-700 print:no-underline"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        </header>

        <section className="mb-6">
          <SectionHeading>Summary</SectionHeading>
          <p className="text-gray-700 leading-relaxed print:text-gray-800">
            {profile.personal.bio}
          </p>
          <p className="text-sm text-gray-600 mt-2 print:text-gray-700">
            {yearsExperience}+ years of self-directed development ·{" "}
            {openSourceContributions.length} open-source PRs merged into third-party projects · 17
            vulnerabilities disclosed via responsible disclosure
          </p>
        </section>

        <section className="mb-6">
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

        <section className="mb-6">
          <SectionHeading>Projects</SectionHeading>
          <div className="space-y-4">
            {projects.map((project) => (
              <div key={project.slug} className="print:break-inside-avoid">
                <h3 className="font-semibold text-gray-900 print:text-black">
                  {project.title}
                  {project.featured && (
                    <span className="ml-2 text-xs font-medium text-gray-500 uppercase tracking-wide print:text-gray-600">
                      Featured
                    </span>
                  )}
                </h3>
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

        <section className="mb-6">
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

        <section className="mb-6">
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

        <section className="mb-6">
          <SectionHeading>Certifications</SectionHeading>
          <div className="space-y-2 text-sm">
            {profile.certificates.map((cert) => (
              <div key={cert.id} className="flex justify-between print:break-inside-avoid">
                <span className="text-gray-700 print:text-gray-800">{cert.title}</span>
                <span className="text-gray-500 print:text-gray-600">{cert.issuer}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-6">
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
      </Container>
    </div>
  );
}
