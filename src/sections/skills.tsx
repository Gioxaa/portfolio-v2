"use client";

import { useEffect, useState } from "react";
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

const LEVELS: SkillLevel[] = ["Expert", "Proficient", "Familiar"];

export function SkillsSection() {
  const [selected, setSelected] = useState<SkillCategory | null>(null);
  const open = selected !== null;

  useEffect(() => {
    if (open) {
      document.body.dataset.modalOpen = "true";
    } else {
      delete document.body.dataset.modalOpen;
    }
    return () => {
      delete document.body.dataset.modalOpen;
    };
  }, [open]);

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {profile.skillCategories.map((category, index) => (
            <Reveal key={category.name} delay={index * 0.1}>
              <Card
                interactive={!open}
                proximityRadius={400}
                className="group h-full border-[hsl(var(--color-border))]/50 bg-[hsl(var(--color-card))]/50 backdrop-blur-sm hover:border-[hsl(var(--color-accent)/0.3)]"
              >
                <CardContent className="p-6 flex flex-col h-full">
                  <h3 className="font-display text-xl font-semibold tracking-tight mb-3">
                    {category.name}
                  </h3>

                  <p className="text-sm text-[hsl(var(--color-text-secondary))] mb-5 leading-relaxed line-clamp-2">
                    {category.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {category.skills.slice(0, 6).map((skill) => (
                      <Badge
                        key={skill.name}
                        variant="outline"
                        className="text-xs px-3 py-1 border-[hsl(var(--color-border))] hover:border-[hsl(var(--color-accent))]/50 hover:text-[hsl(var(--color-accent))] transition-colors"
                      >
                        {skill.name}
                      </Badge>
                    ))}
                    {category.skills.length > 6 && (
                      <Badge
                        variant="outline"
                        className="text-xs px-3 py-1 border-[hsl(var(--color-border))] text-[hsl(var(--color-text-muted))]"
                      >
                        +{category.skills.length - 6} more
                      </Badge>
                    )}
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-[hsl(var(--color-border))]/50">
                    <span className="text-xs font-mono text-[hsl(var(--color-text-muted))]">
                      {category.skills.length} skills
                    </span>
                    <Dialog.Trigger asChild>
                      <button
                        type="button"
                        onClick={() => setSelected(category)}
                        className="inline-flex items-center gap-1 text-sm font-medium text-[hsl(var(--color-terracotta))] hover:text-[hsl(var(--color-terracotta-hover))] group-hover:gap-2 transition-all"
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
                  className="fixed inset-0 z-[var(--z-overlay)] bg-[hsl(0_0%_0%/0.8)]"
                />
              </Dialog.Overlay>

              <Dialog.Content
                forceMount
                onCloseAutoFocus={(event) => event.preventDefault()}
                className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-[var(--z-modal)] md:max-w-2xl md:w-full outline-none"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                  className="relative"
                >
                  <div
                    aria-hidden="true"
                    className="absolute w-[80%] h-[80%] bg-[hsl(var(--color-accent)/0.15)] blur-[80px] rounded-full pointer-events-none"
                  />
                  <div className="relative w-full max-h-[85vh] overflow-hidden rounded-[20px] flex flex-col">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[20px] pointer-events-none p-[1px] bg-gradient-to-b from-white/25 via-white/5 to-white/0"
                    />
                    <div className="relative rounded-[19px] bg-[hsl(var(--color-bg-elevated))] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)] flex flex-col max-h-[85vh]">
                      <div className="flex items-start justify-between gap-4 p-6 border-b border-[hsl(var(--color-border))]">
                        <div className="min-w-0">
                          <Dialog.Title className="font-display text-2xl md:text-3xl font-medium text-[hsl(var(--color-text))]">
                            {selected.name}
                          </Dialog.Title>
                          <Dialog.Description className="mt-2 text-sm text-[hsl(var(--color-text-secondary))] leading-relaxed max-w-lg">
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

                      <div className="p-6 overflow-y-auto flex-grow">
                        {selected.relatedProjects && selected.relatedProjects.length > 0 && (
                          <div className="mt-1">
                            <p className="font-mono text-xs uppercase tracking-wider text-[hsl(var(--color-text-muted))]">
                              Related Projects
                            </p>
                            <div className="mt-3 flex flex-wrap gap-3">
                              {selected.relatedProjects.map((project) => (
                                <a
                                  key={project.label}
                                  href={project.url}
                                  target={project.url.startsWith("#") ? undefined : "_blank"}
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-[hsl(var(--color-text-secondary))] hover:border-[hsl(var(--color-accent)/0.5)] hover:bg-white/10 hover:text-[hsl(var(--color-text))] transition-all"
                                >
                                  <IconGitHub size={12} className="text-[hsl(var(--color-accent))]" />
                                  {project.label}
                                </a>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="flex flex-wrap items-center gap-4 mt-6 pt-5 border-t border-white/10">
                          {LEVELS.map((level) => (
                            <span
                              key={level}
                              className="inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/5 backdrop-blur-sm text-[hsl(var(--color-text-secondary))]"
                            >
                              <span
                                className={cn(
                                  "h-2 w-2 rounded-full",
                                  level === "Expert" && "bg-[hsl(var(--color-accent))] shadow-[0_0_8px_hsl(var(--color-accent)/0.5)]",
                                  level === "Proficient" && "border border-[hsl(var(--color-terracotta))]",
                                  level === "Familiar" && "border border-[hsl(var(--color-text-muted))]"
                                )}
                              />
                              {level} {countLevel(selected, level)}
                            </span>
                          ))}
                        </div>

                        <div className="mt-5 space-y-1">
                          {selected.skills.map((skill) => (
                            <div
                              key={skill.name}
                              data-testid="skill-row"
                              className="group relative flex items-center justify-between gap-4 rounded-lg px-3 py-2 transition-colors hover:bg-[hsl(var(--color-surface-hover))]"
                            >
                              <span
                                aria-hidden="true"
                                className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-0 bg-[hsl(var(--color-accent))] group-hover:h-3/4 transition-all duration-300 ease-out"
                              />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-[hsl(var(--color-text))]">
                                  {skill.name}
                                </p>
                                {skill.description && (
                                  <p className="text-xs text-[hsl(var(--color-text-muted))] mt-0.5 leading-relaxed">
                                    {skill.description}
                                  </p>
                                )}
                              </div>
                              <span
                                className={cn(
                                  "flex-shrink-0 px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold rounded-full",
                                  LEVEL_BADGE[skill.level]
                                )}
                              >
                                {skill.level}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-6 border-t border-[hsl(var(--color-border))] bg-[hsl(var(--color-bg)/0.4)] rounded-b-[19px] flex items-center justify-between">
                        <span className="text-sm text-[hsl(var(--color-text-muted))]">
                          Total: {selected.skills.length} skills in category
                        </span>
                        <Dialog.Close asChild>
                          <button
                            type="button"
                            className="px-4 py-2 rounded-lg bg-transparent border border-[hsl(var(--color-border))] text-[hsl(var(--color-text))] hover:bg-[hsl(var(--color-surface))] hover:text-white transition-colors text-sm font-medium"
                          >
                            Close details
                          </button>
                        </Dialog.Close>
                      </div>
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
