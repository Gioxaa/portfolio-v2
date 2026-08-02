"use client";

import { Section } from "@/components/ui/section";
import { TerminalCard } from "@/components/ui/terminal-card";
import { ExternalLink } from "@/components/ui/external-link";
import { openSourceContributions } from "@/content/profile";
import { cn } from "@/lib/utils";

export function OpenSourceSection() {
  const mergedCount = openSourceContributions.filter((c) => c.status === "merged").length;

  return (
    <Section
      sectionId="open-source"
      title="Open Source"
      subtitle={`${mergedCount} pull requests merged into third-party projects — fixes, translations, and hardening across the AI tooling ecosystem.`}
    >
      <TerminalCard title="frey@github: ~/contributions">
        <p className="text-[hsl(var(--color-text-muted))]">
          <span className="text-[hsl(var(--color-accent))]">$</span>{" "}
          <span className="text-[hsl(var(--color-text))]">git log --oneline --author=reyhan</span>
        </p>
        <div className="mt-3 space-y-2">
          {openSourceContributions.map((c, i) => {
            const tone =
              c.status === "merged"
                ? "text-[hsl(var(--color-accent))]"
                : c.status === "open"
                  ? "text-[hsl(var(--color-terracotta))]"
                  : "text-[hsl(var(--color-text-muted))]";
            const glyph = c.status === "merged" ? "✓" : c.status === "open" ? "○" : "×";
            const issueNumber = c.url.includes("/pull/")
              ? c.url.split("/pull/")[1]
              : c.url.split("/issues/")[1];

            return (
              <div
                key={i}
                data-testid="contribution-row"
                className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm"
              >
                <span className={cn("font-mono", tone)}>{glyph}</span>
                <span className="font-mono text-[hsl(var(--color-text-secondary))]">{c.repo}</span>
                <span className="text-[hsl(var(--color-text-muted))]">{c.description}</span>
                <span className={cn("ml-auto shrink-0 text-xs font-medium", tone)}>
                  {c.status.toUpperCase()}
                </span>
                <ExternalLink href={c.url} className="text-xs font-mono">
                  #{issueNumber}
                </ExternalLink>
              </div>
            );
          })}
        </div>
      </TerminalCard>
    </Section>
  );
}
