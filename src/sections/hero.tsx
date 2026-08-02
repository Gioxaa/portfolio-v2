/**
 * Hero Section
 *
 * Editorial landing section: warm constellation, aurora blades,
 * serif headline, rotating roles, stat bento with count-up, and
 * a keyword marquee pinned to the bottom.
 */

"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/ui/external-link";
import { Marquee } from "@/components/ui/marquee";
import { CountUp } from "@/components/ui/count-up";
import { Sparkline } from "@/components/ui/sparkline";
import { BarSparkline } from "@/components/ui/bar-sparkline";
import { ProgressRing } from "@/components/ui/progress-ring";
import {
  IconArrowRight,
  IconMapPin,
  IconGitHub,
  IconLinkedIn,
} from "@/components/ui/icons";
import { profile, getYearsExperience } from "@/content/profile";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useFrame } from "@/hooks/use-frame";
import { ambientDrift } from "@/lib/motion/noise";
import { cn } from "@/lib/utils";

const MARQUEE_KEYWORDS = [
  "SECURITY RESEARCHER",
  "SELF-TAUGHT DEVELOPER",
  "BUG BOUNTY",
  "CYBERSECURITY",
  "INFRASTRUCTURE AUTOMATION",
];

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const accentRef = useRef<HTMLDivElement>(null);

  // Rotate through roles every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.personal.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Ambient drift for the background accent glow
  useFrame((time) => {
    if (!accentRef.current || reducedMotion) return;
    const drift = ambientDrift(time, 0.2, { x: 30, y: 30, rotation: 0 });
    accentRef.current.style.transform = `translate(${drift.x}px, ${drift.y}px)`;
  }, !reducedMotion);

  // Compute years experience dynamically
  const yearsExp = getYearsExperience();
  const stats = profile.stats.map((stat) =>
    stat.label === "Years Experience" ? { ...stat, value: yearsExp } : stat
  );

  const handleScrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Section
        sectionId="home"
        flush
        className="min-h-screen flex items-center relative overflow-hidden"
        aria-label="Introduction"
      >
        {/* Warm constellation: faint warm dots + lines; one terracotta/cyan glowing cluster */}
        <svg
          className="constellation-svg absolute inset-0 h-full w-full opacity-60 pointer-events-none"
          aria-hidden="true"
        >
          <g stroke="hsl(var(--color-border-strong) / 0.35)" strokeWidth="1">
            <line x1="20%" y1="15%" x2="32%" y2="28%" />
            <line x1="32%" y1="28%" x2="45%" y2="20%" />
            <line x1="72%" y1="65%" x2="84%" y2="72%" />
            <line x1="84%" y1="72%" x2="90%" y2="60%" />
          </g>
          {[
            ["20%", "15%"],
            ["32%", "28%"],
            ["45%", "20%"],
            ["72%", "65%"],
            ["84%", "72%"],
            ["90%", "60%"],
          ].map(([cx, cy]) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="3"
              fill="hsl(var(--color-text-muted) / 0.6)"
            />
          ))}
          <circle
            cx="84%"
            cy="72%"
            r="4.5"
            fill="hsl(var(--color-accent) / 0.8)"
            className="animate-pulse"
          />
        </svg>

        {/* Aurora blades */}
        <div className="aurora-blade top-[-20%] left-[-10%]" />
        <div className="aurora-blade aurora-blade-2 bottom-[-10%] right-[-20%]" />
        <div
          ref={accentRef}
          className="absolute top-1/4 -right-32 w-96 h-96 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
          style={{ background: "hsl(var(--color-accent) / 0.08)" }}
        />

        <div className="w-full py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div className="space-y-8">
              {/* Status pill with terracotta dot */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[hsl(var(--color-surface))] border border-[hsl(var(--color-border))] text-sm text-[hsl(var(--color-text-secondary))]">
                <span className="h-2 w-2 rounded-full bg-[hsl(var(--color-terracotta))] animate-pulse" />
                <IconMapPin size={14} className="text-[hsl(var(--color-accent))]" />
                {profile.personal.location}
              </div>

              {/* Serif headline: name split on two lines */}
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
                <span className="block">{profile.personal.name.split(" ")[0]}</span>
                <span className="block text-[hsl(var(--color-text-secondary))]">
                  {profile.personal.name.split(" ").slice(1).join(" ")}
                </span>
              </h1>

              {/* Rotating roles */}
              <div className="h-8 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={roleIndex}
                    initial={reducedMotion ? {} : { y: 20 }}
                    animate={{ y: 0 }}
                    exit={reducedMotion ? {} : { y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="text-lg md:text-xl font-display italic text-[hsl(var(--color-accent))] font-medium"
                  >
                    {profile.personal.roles[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Bio */}
              <p className="text-lg text-[hsl(var(--color-text-secondary))] max-w-lg leading-relaxed">
                {profile.personal.shortBio}
              </p>

              {/* CTAs: primary terracotta + outline */}
              <div className="flex flex-wrap gap-4">
                <Button size="lg" variant="terracotta" onClick={handleScrollToProjects}>
                  View Projects
                  <IconArrowRight size={18} />
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href={profile.personal.resumeUrl}>Download Resume</a>
                </Button>
              </div>

              {/* Social links */}
              <div className="flex items-center gap-4 pt-4">
                {profile.personal.socialLinks.map((link) => {
                  if (link.platform === "github") {
                    return (
                      <ExternalLink
                        key={link.platform}
                        href={link.url}
                        aria-label={link.label}
                        className="text-[hsl(var(--color-text-muted))] hover:text-[hsl(var(--color-text))]"
                      >
                        <IconGitHub size={24} />
                      </ExternalLink>
                    );
                  }
                  if (link.platform === "linkedin") {
                    return (
                      <ExternalLink
                        key={link.platform}
                        href={link.url}
                        aria-label={link.label}
                        className="text-[hsl(var(--color-text-muted))] hover:text-[hsl(var(--color-text))]"
                      >
                        <IconLinkedIn size={24} />
                      </ExternalLink>
                    );
                  }
                  return null;
                })}
              </div>
            </div>

            {/* Stat bento cells */}
            <div className="lg:justify-self-end w-full">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    data-testid="stat-cell"
                    className={cn("stat-cell", index === 0 && "col-span-2")}
                  >
                    <CountUp
                      data-testid="stat-count"
                      end={Number(stat.value)}
                      suffix={stat.suffix ?? ""}
                      className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-[hsl(var(--color-text))] to-[hsl(var(--color-accent))]"
                    />
                    <div className="mt-2 text-xs md:text-sm text-[hsl(var(--color-text-secondary))] uppercase tracking-wider">
                      {stat.label}
                    </div>
                    {index === 0 && (
                      <BarSparkline
                        data-testid="stat-bar"
                        data={[3, 5, 8, 12, 18, 25, 31, 37]}
                        className="mt-3 h-10"
                        ariaLabel="Public repos growth"
                      />
                    )}
                    {index === 1 && (
                      <ProgressRing
                        data-testid="stat-ring"
                        value={4}
                        max={5}
                        className="mt-3"
                        ariaLabel="Years experience progress"
                      />
                    )}
                    {index === 2 && (
                      <Sparkline
                        data-testid="stat-area"
                        data={[1, 2, 3, 4, 5, 6]}
                        className="mt-3 h-10"
                        ariaLabel="Certifications growth"
                      />
                    )}
                    {index === 3 && (
                      <Sparkline
                        data-testid="stat-sparkline"
                        data={[2, 5, 8, 12, 15, 17]}
                        className="mt-3 h-10"
                        ariaLabel="Security findings growth"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Marquee pinned at hero bottom */}
        <div className="absolute bottom-0 inset-x-0">
          <Marquee
            items={MARQUEE_KEYWORDS}
            ariaLabel="Scrolling keywords"
            className="py-5 border-t border-[hsl(var(--color-border))]"
          />
        </div>
      </Section>
    </>
  );
}
