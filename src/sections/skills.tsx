"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";
import { IconX, IconArrowRight, IconGitHub } from "@/components/ui/icons";
import { profile, type SkillCategory, type Skill } from "@/content/profile";
import { cn } from "@/lib/utils";

type SkillLevel = Skill["level"];

const LEVEL_BADGE: Record<SkillLevel, string> = {
  Expert:
    "bg-[hsl(var(--color-accent))] text-[hsl(0_0%_4%)] shadow-[0_0_12px_hsl(var(--color-accent)/0.4)]",
  Proficient:
    "border border-[hsl(var(--color-terracotta)/0.5)] text-[hsl(var(--color-terracotta))]",
  Familiar:
    "border border-[hsl(var(--color-border))] text-[hsl(var(--color-text-muted))]",
};

const LEVEL_DOT: Record<SkillLevel, string> = {
  Expert: "bg-[hsl(var(--color-accent))]",
  Proficient: "bg-[hsl(var(--color-terracotta))]",
  Familiar: "bg-[hsl(var(--color-text-muted))]",
};

const LEVELS: SkillLevel[] = ["Expert", "Proficient", "Familiar"];

export function SkillsSection() {
  const [selected, setSelected] = useState<SkillCategory | null>(null);
  const open = selected !== null;

  const countLevel = (category: SkillCategory, level: SkillLevel): number =>
    category.skills.filter((s) => s.level === level).length;

  return (
    <Section
      sectionId="skills"
      title="Skills & Expertise"
      subtitle="Technologies and domains I work with."
    >
      <Dialog.Root
        open={open}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) setSelected(null);
        }}
      >
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {profile.skillCategories.map((category, index) => (
            <Reveal key={category.name} delay={index * 0.1}>
              <Card
                interactive
                proximityRadius={400}
                className="h-full border-[hsl(var(--color-border))]/50 bg-[hsl(var(--color-card))]/50 backdrop-blur-sm"
              >
                <CardContent className="p-6 flex flex-col h-full">
                  <h3 className="font-display text-xl font-semibold tracking-tight mb-3">
                    {category.name}
                  </h3>

                  <p className="text-sm text-[hsl(var(--color-text-secondary))] mb-5 leading-relaxed">
                    {category.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {category.skills.slice(0, 6).map((skill) => (
                      <Badge
                        key={skill.name}
                        variant="outline"
                        className="text-sm px-3 py-1 border-[hsl(var(--color-border))] hover:border-[hsl(var(--color-accent))]/50 hover:text-[hsl(var(--color-accent))] transition-colors"
                      >
                        {skill.name}
                      </Badge>
                    ))}
                    {category.skills.length > 6 && (
                      <Badge
                        variant="outline"
                        className="text-sm px-3 py-1 border-[hsl(var(--color-border))] text-[hsl(var(--color-text-muted))]"
                      >
                        +{category.skills.length - 6} more
                      </Badge>
                    )}
                  </div>

                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-xs text-[hsl(var(--color-text-muted))]">
                      {category.skills.length} skills
                    </span>
                    <Dialog.Trigger asChild>
                      <button
                        type="button"
                        onClick={() => setSelected(category)}
                        className="inline-flex items-center gap-1 text-sm font-medium text-[hsl(var(--color-terracotta))] hover:text-[hsl(var(--color-terracotta-hover))] transition-colors"
                      >
                        View details
                        <IconArrowRight size={14} />
                      </button>
                    </Dialog.Trigger>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>

        <AnimatePresence>
          {selected && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild forceMount>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[var(--z-overlay)] bg-[hsl(0_0%_0%/0.8)] backdrop-blur-sm"
                />
              </Dialog.Overlay>

              <Dialog.Content
                forceMount
                onCloseAutoFocus={(event) => event.preventDefault()}
                className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-[var(--z-modal)] md:max-w-lg md:w-full outline-none"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
                  className="relative"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,hsl(var(--color-accent)/0.12),transparent_70%)] blur-[60px] pointer-events-none"
                  />
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[hsl(var(--color-bg-elevated)/0.75)] backdrop-blur-[35px] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_24px_60px_-24px_rgba(0,0,0,0.7)]">
                    <div className="flex items-start justify-between gap-4 p-6 pb-4">
                      <div className="min-w-0">
                        <Dialog.Title className="font-display text-2xl font-semibold text-[hsl(var(--color-text))]">
                          {selected.name}
                        </Dialog.Title>
                        <Dialog.Description className="mt-2 text-sm text-[hsl(var(--color-text-secondary))] leading-relaxed">
                          {selected.description}
                        </Dialog.Description>
                      </div>
                      <Dialog.Close asChild>
                        <button
                          type="button"
                          aria-label="Close skills details"
                          className="w-8 h-8 shrink-0 inline-flex items-center justify-center rounded-full border border-[hsl(var(--color-border))] text-[hsl(var(--color-text-muted))] hover:text-[hsl(var(--color-text))] hover:bg-[hsl(var(--color-surface))] transition-colors"
                        >
                          <IconX size={16} />
                        </button>
                      </Dialog.Close>
                    </div>

                    {selected.relatedProjects && selected.relatedProjects.length > 0 && (
                      <div className="px-6 pb-4">
                        <p className="font-mono text-xs uppercase tracking-wider text-[hsl(var(--color-text-muted))]">
                          Related Projects
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {selected.relatedProjects.map((project) => (
                            <a
                              key={project.label}
                              href={project.url}
                              target={project.url.startsWith("#") ? undefined : "_blank"}
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-[hsl(var(--color-border))] bg-white/5 px-3 py-1 text-xs text-[hsl(var(--color-text-secondary))] hover:border-[hsl(var(--color-accent)/0.5)] hover:text-[hsl(var(--color-text))] transition-colors"
                            >
                              <IconGitHub size={12} className="text-[hsl(var(--color-accent))]" />
                              {project.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="px-6 pb-4 flex flex-wrap gap-2">
                      {LEVELS.map((level) => (
                        <span
                          key={level}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-[hsl(var(--color-text-secondary))]"
                        >
                          <span className={cn("h-2 w-2 rounded-full", LEVEL_DOT[level])} />
                          {level} {countLevel(selected, level)}
                        </span>
                      ))}
                    </div>

                    <div className="px-6 pb-6 space-y-1">
                      {selected.skills.map((skill) => (
                        <div
                          key={skill.name}
                          data-testid="skill-row"
                          className="group flex items-center justify-between gap-4 rounded-lg border border-transparent px-3 py-2 transition-colors hover:bg-[hsl(var(--color-surface-hover))] hover:border-[hsl(var(--color-border))]"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[hsl(var(--color-text))]">
                              {skill.name}
                            </p>
                            {skill.description && (
                              <p className="mt-0.5 text-xs text-[hsl(var(--color-text-muted))]">
                                {skill.description}
                              </p>
                            )}
                          </div>
                          <span
                            className={cn(
                              "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium",
                              LEVEL_BADGE[skill.level]
                            )}
                          >
                            {skill.level}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between border-t border-[hsl(var(--color-border))] px-6 py-4">
                      <span className="text-xs text-[hsl(var(--color-text-muted))]">
                        {selected.skills.length} skills total
                      </span>
                      <Dialog.Close asChild>
                        <button
                          type="button"
                          className="rounded-full border border-[hsl(var(--color-border))] px-4 py-1.5 text-xs font-medium text-[hsl(var(--color-text-secondary))] hover:text-[hsl(var(--color-text))] hover:bg-[hsl(var(--color-surface))] transition-colors"
                        >
                          Close
                        </button>
                      </Dialog.Close>
                    </div>
                  </div>
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </Section>
  );
}
