/**
 * Projects Section
 *
 * Bento grid of terminal-window project cards with a deployment
 * terminal centerpiece.
 */

"use client";

import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "@/components/ui/external-link";
import { TerminalCard } from "@/components/ui/terminal-card";
import { IconGitHub, IconExternalLink } from "@/components/ui/icons";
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
