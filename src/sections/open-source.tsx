"use client";

import { useState } from "react";
import { Section } from "@/components/ui/section";
import { TerminalCard } from "@/components/ui/terminal-card";
import { ExternalLink } from "@/components/ui/external-link";
import { githubContributions } from "@/content/github-contributions.generated";
import { openSourceContributions } from "@/content/profile";
import { cn } from "@/lib/utils";

type SortMode = "date" | "repo";

export function OpenSourceSection() {
  const [sortMode, setSortMode] = useState<SortMode>("date");
  const contributions =
    githubContributions.length > 0 ? githubContributions : openSourceContributions;
  const mergedCount = contributions.filter((c) => c.status === "merged").length;

  const sorted = [...contributions].sort((a, b) => {
    if (sortMode === "repo") {
      const byRepo = a.repo.localeCompare(b.repo);
      if (byRepo !== 0) return byRepo;
      return b.date.localeCompare(a.date);
    }
    return b.date.localeCompare(a.date);
  });

  return (
    <Section
      sectionId="open-source"
      title="Open Source"
      subtitle={`${mergedCount} pull requests merged into third-party projects — fixes, translations, and hardening across the AI tooling ecosystem.`}
    >
      <TerminalCard title="frey@github: ~/contributions">
        <p className="flex flex-wrap items-center gap-4 text-[hsl(var(--color-text-muted))]">
          <span className="font-mono">
            <span className="text-[hsl(var(--color-accent))]">$</span>{" "}
            <span className="text-[hsl(var(--color-text))]">git log --oneline --author=reyhan</span>
          </span>
          <span className="ml-auto flex items-center gap-1 text-xs">
            {(["date", "repo"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={sortMode === mode}
                onClick={() => setSortMode(mode)}
                className={cn(
                  "rounded-full border px-3 py-1 transition-colors",
                  sortMode === mode
                    ? "border-[hsl(var(--color-accent)/0.5)] bg-[hsl(var(--color-accent)/0.1)] text-[hsl(var(--color-accent))]"
                    : "border-[hsl(var(--color-border))] text-[hsl(var(--color-text-muted))] hover:text-[hsl(var(--color-text))]"
                )}
              >
                {mode === "date" ? "Newest" : "By repo"}
              </button>
            ))}
          </span>
        </p>
        <div className="mt-3 space-y-2">
          {sorted.map((c, i) => {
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
                <span className={cn("font-mono", tone)}>
                  {glyph}
                  {" "}
                </span>
                <span className="font-mono text-[hsl(var(--color-text-secondary))]">
                  {c.repo}
                  {" "}
                </span>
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
