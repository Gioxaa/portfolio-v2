/**
 * Profile Content
 * 
 * All portfolio content is defined here with full TypeScript types.
 * Edit this file to customize the portfolio.
 */

// =============================================================================
// TYPE DEFINITIONS
// =============================================================================

export interface SocialLink {
  platform: "github" | "linkedin" | "twitter" | "email" | "website";
  url: string;
  label: string;
}

export interface Stat {
  value: number | string;
  label: string;
  suffix?: string;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  startYear: number;
  endYear: number | null;
  description?: string;
}

export interface Organization {
  name: string;
  role: string;
  startDate: string;
  endDate: string | null;
  description: string;
}

export interface Achievement {
  title: string;
  description: string;
  year: number;
  icon?: string;
}

export interface SkillCategory {
  name: string;
  description: string;
  skills: Skill[];
  relatedProjects?: RelatedProject[];
}

export interface RelatedProject {
  label: string;
  url: string;
}

export interface Skill {
  name: string;
  level: "Familiar" | "Proficient" | "Expert";
  yearsUsed?: number;
  description?: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription?: string;
  tags: string[];
  imageUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: number;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  credentialUrl?: string;
  imageUrl?: string;
  description?: string;
}

export type BugSeverity = "critical" | "high" | "medium" | "low";

export interface BugHuntingEntry {
  id: string;
  title: string;
  platform: string;
  severity: BugSeverity;
  date: string;
  description: string;
  tags: string[];
  bounty?: string;
  cveId?: string;
}

export interface WorkExperience {
  company: string;
  role: string;
  startDate: string;
  endDate: string | null;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface OpenSourceContribution {
  repo: string;
  description: string;
  status: "merged" | "open" | "closed";
  url: string;
  date: string;
  kind?: "pr" | "issue";
}

export interface ProfileData {
  personal: {
    name: string;
    title: string;
    roles: string[];
    location: string;
    bio: string;
    shortBio: string;
    avatarUrl?: string;
    resumeUrl: string;
    socialLinks: SocialLink[];
    startYear: number;
  };
  stats: Stat[];
  education: Education[];
  organizations: Organization[];
  achievements: Achievement[];
  skillCategories: SkillCategory[];
  projects: Project[];
  certificates: Certificate[];
  bugHunting: BugHuntingEntry[];
  workExperience: WorkExperience[];
}

// =============================================================================
// PROFILE DATA
// =============================================================================

export const profile: ProfileData = {
  personal: {
    name: "Muhammad Reyhan",
    title: "Cybersecurity Enthusiast",
    roles: [
      "Independent Developer",
      "Security Researcher",
      "AI Tooling Builder",
    ],
    location: "Pekanbaru, Riau",
    bio: "Security-focused developer with 4+ years of hands-on building: 17 vulnerabilities disclosed through responsible disclosure (including a CVSS 10.0 finding), 14+ pull requests merged into third-party open-source projects, and 37 public repositories shipped. Currently studying Informatics at Universitas Riau. I combine software engineering with a security-first mindset — building production web apps, hardening systems, and documenting my work in public. What I bring to a team: proven independent learning, a track record of shipping real code others trust, and an eye for the vulnerabilities most developers miss.",
    shortBio: "I learn in public and ship what I build — across AI tooling, security research, and open source. I find real bugs and build real products.",
    resumeUrl: "/resume",
    startYear: 2022,
    socialLinks: [
      {
        platform: "github",
        url: "https://github.com/Gioxaa",
        label: "GitHub",
      },
      {
        platform: "email",
        url: "freyrey222@gmail.com",
        label: "Email",
      },
      {
        platform: "linkedin",
        url: "https://www.linkedin.com/in/muhammad-reyhan-gx/",
        label: "LinkedIn",
      },
    ],
  },

  stats: [
    { value: 37, label: "Public Repos" },
    { value: 4, label: "Years Experience", suffix: "+" },
    { value: 6, label: "Certifications", suffix: "+" },
    { value: 17, label: "Security Findings" },
  ],

  education: [
    {
      institution: "SMA Negeri 2 Rambah Hilir",
      degree: "High School Graduate",
      field: "Science",
      startYear: 2022,
      endYear: 2025,
      description: "Foundation in science; taught myself programming and cybersecurity alongside formal studies — building projects and finding real vulnerabilities before university.",
    },
    {
      institution: "Universitas Riau",
      degree: "Undergraduate Student Bachelor",
      field: "Informatics",
      startYear: 2025,
      endYear: null,
      description: "Pursuing Informatics with a focus on software engineering, artificial intelligence, and application security.",
    }
  ],

  organizations: [
    {
      name: "OSIS SMA Negeri 2 Rambah Hilir",
      role: "Secretary",
      startDate: "2023-10",
      endDate: "2024-11",
      description: "Managed organizational documentation and coordinated student activities across multiple committees.",
    },
    {
      name: "Computer Journalism Club",
      role: "Head of Computer Journalism",
      startDate: "2022-10",
      endDate: "2024-11",
      description: "Led a team producing digital content and covering school events — scheduling, editing, and publishing.",
    },
    {
      name: "SMANung Intelligence Team",
      role: "Member",
      startDate: "2022-10",
      endDate: "2023-11",
      description: "Competed in academic olympiads and facilitated knowledge-sharing sessions with peers.",
    },
  ],

  achievements: [
    {
      title: "Critical Vulnerability Research",
      description:
        "17 findings disclosed in a bug bounty program — including SSRF with arbitrary file read (CVSS 10.0), full server credential leak, and an RCE path — via responsible disclosure.",
      year: 2026,
    },
    {
      title: "3rd Place in Journalism Competition",
      description: "Rokan Hulu Regency Level",
      year: 2023,
    },
    {
      title: "3rd Place in Short Film Competition",
      description: "Rokan Hulu Regency Level",
      year: 2024,
    },
    {
      title: "3rd Place in OSN Informatics",
      description: "Rokan Hulu Regency Level - National Science Olympiad",
      year: 2024,
    },
    {
      title: "Finalist in Indonesian Debate Competition",
      description: "Riau Provincial Level",
      year: 2024,
    },
  ],

  skillCategories: [
    {
      name: "Programming",
      description: "Web development technologies for building modern, accessible applications",
      relatedProjects: [
        { label: "raso-minang-website", url: "https://github.com/Gioxaa/raso-minang-website" },
        { label: "portfolio-v2", url: "https://github.com/Gioxaa/portfolio-v2" },
      ],
      skills: [
        { name: "HTML5", level: "Expert", yearsUsed: 3, description: "Semantic markup, forms, canvas, accessible structure" },
        { name: "CSS3", level: "Expert", yearsUsed: 3, description: "Flexbox/Grid layouts, custom properties, responsive design, animations" },
        { name: "JavaScript", level: "Proficient", yearsUsed: 2, description: "ES2024+, async patterns, DOM APIs, automation scripts" },
        { name: "React", level: "Proficient", yearsUsed: 2, description: "Hooks, state management, component architecture" },
        { name: "Node.js", level: "Proficient", yearsUsed: 2, description: "REST APIs, automation tooling" },
        { name: "Python", level: "Proficient", yearsUsed: 2, description: "Automation, Flask apps, bots" },
        { name: "MySQL", level: "Familiar", yearsUsed: 1, description: "Schema design, indexed queries, relational modeling" },
        { name: "Git", level: "Proficient", yearsUsed: 2, description: "Branching, rebasing, CI workflows" },
      ],
    },
    {
      name: "Cybersecurity",
      description: "Offensive & defensive security testing with responsible disclosure experience",
      relatedProjects: [
        { label: "Bug Hunting Journal", url: "#security" },
      ],
      skills: [
        { name: "SSRF", level: "Proficient", yearsUsed: 1, description: "Arbitrary file read via file:// — CVSS 10.0 finding" },
        { name: "Command Injection", level: "Proficient", yearsUsed: 1, description: "Detection & exploitation of shell execution paths" },
        { name: "Remote Code Execution", level: "Familiar", yearsUsed: 1, description: "File-upload to RCE chain (source-code analysis)" },
        { name: "SQL Injection", level: "Proficient", yearsUsed: 2, description: "Union-based, blind & time-based detection techniques" },
        { name: "XSS Attacks", level: "Proficient", yearsUsed: 2, description: "Stored, reflected & DOM-based vector testing" },
        { name: "IDOR", level: "Proficient", yearsUsed: 2, description: "Object-level authorization flaws" },
        { name: "CSRF Token Reuse", level: "Familiar", yearsUsed: 1, description: "Token validation gaps & state-changing request forgery" },
        { name: "File Upload Bypass", level: "Familiar", yearsUsed: 1, description: "Extension & MIME validation bypass testing" },
        { name: "API Security Testing", level: "Proficient", yearsUsed: 1, description: "Auth bypass, payment callback forgery" },
        { name: "Vulnerability Assessment", level: "Proficient", yearsUsed: 2, description: "OWASP-aligned recon, mapping, PoC validation" },
        { name: "Security Headers", level: "Familiar", yearsUsed: 1, description: "CSP, HSTS, X-Frame-Options audit & hardening" },
      ],
    },
    {
      name: "AI & Tooling",
      description: "Configuring and orchestrating AI coding agents — harnesses, protocols, and tooling",
      relatedProjects: [
        { label: "OmniRoute", url: "https://github.com/Gioxaa/OmniRoute" },
        { label: "opencode-discord-presence", url: "https://github.com/Gioxaa/opencode-discord-presence" },
      ],
      skills: [
        { name: "Agent Harness Configuration (OpenCode, Claude Code, Codex CLI)", level: "Expert", yearsUsed: 2, description: "Configs, hooks, skills, permissions" },
        { name: "MCP (Model Context Protocol)", level: "Proficient", yearsUsed: 1, description: "Server/client setup; MCP fixes upstream (OmniRoute)" },
        { name: "LSP (Language Server Protocol)", level: "Proficient", yearsUsed: 1, description: "Language servers & editor tooling" },
        { name: "Multi-Agent Orchestration", level: "Proficient", yearsUsed: 1, description: "Parallel agents, subagents, review loops" },
        { name: "AI Gateway & Model Routing", level: "Proficient", yearsUsed: 1, description: "OmniRoute: 160+ providers, auto-fallback" },
        { name: "LLM APIs (OpenAI/Claude/Gemini)", level: "Proficient", yearsUsed: 2, description: "Chat, reasoning & vision models — streaming, tool use" },
        { name: "Agent Hooks & Skills", level: "Proficient", yearsUsed: 1, description: "Custom hooks, guardrails, verify loops" },
        { name: "Prompt Engineering", level: "Proficient", yearsUsed: 2, description: "System prompts, few-shot, structured output" },
        { name: "Token Optimization", level: "Proficient", yearsUsed: 1, description: "Compression, caching, context budgeting" },
        { name: "Session Management & Continuation", level: "Proficient", yearsUsed: 1, description: "Session resume, transcript continuity" },
      ],
    },
    {
      name: "Microsoft Office & Editing",
      description: "Documentation, data analysis, and creative editing for clear communication",
      skills: [
        { name: "Microsoft Word", level: "Expert", yearsUsed: 4, description: "Document formatting, templates, mail merge" },
        { name: "Microsoft Excel", level: "Proficient", yearsUsed: 3, description: "Formulas, pivot tables, data analysis" },
        { name: "Microsoft PowerPoint", level: "Expert", yearsUsed: 4, description: "Presentation design & storytelling decks" },
        { name: "Canva", level: "Proficient", yearsUsed: 2, description: "Social media & marketing graphics" },
        { name: "Photoshop", level: "Familiar", yearsUsed: 1, description: "Image editing & retouching" },
        { name: "Figma", level: "Familiar", yearsUsed: 1, description: "UI mockups & design collaboration" },
        { name: "Notion", level: "Familiar", yearsUsed: 2, description: "Knowledge base & project documentation" },
      ],
    },
    {
      name: "Cloud & Infrastructure",
      description: "Cloud platforms and infrastructure management for production deployments",
      relatedProjects: [
        { label: "keygen-roblox", url: "https://github.com/Gioxaa/keygen-roblox" },
        { label: "mobilesocks-changeip-scheduled", url: "https://github.com/Gioxaa/mobilesocks-changeip-scheduled" },
        { label: "portfolio-v2", url: "https://github.com/Gioxaa/portfolio-v2" },
      ],
      skills: [
        { name: "AWS", level: "Familiar", yearsUsed: 1, description: "EC2, S3, IAM — core service provisioning" },
        { name: "Google Cloud", level: "Familiar", yearsUsed: 1, description: "Compute & storage fundamentals" },
        { name: "Docker", level: "Familiar", yearsUsed: 1, description: "Containerized apps, multi-stage builds, compose" },
        { name: "Digital Ocean", level: "Proficient", yearsUsed: 2, description: "Droplets, managed databases, networking" },
        { name: "Azure", level: "Familiar", yearsUsed: 1, description: "Cloud service fundamentals" },
        { name: "Kubernetes", level: "Familiar", yearsUsed: 1, description: "Pods, deployments, services, scaling" },
        { name: "Linux", level: "Proficient", yearsUsed: 2, description: "Server administration, shell scripting, systemd" },
        { name: "Nginx", level: "Familiar", yearsUsed: 1, description: "Reverse proxy, TLS termination, caching" },
        { name: "Apache", level: "Familiar", yearsUsed: 1, description: "Virtual hosts & configuration" },
        { name: "Cloudflare", level: "Familiar", yearsUsed: 1, description: "DNS, CDN, WAF, caching" },
        { name: "Vercel", level: "Familiar", yearsUsed: 1, description: "Serverless deploys & preview environments" },
        { name: "Netlify", level: "Familiar", yearsUsed: 1, description: "Static hosting, functions, forms" },
        { name: "Firebase", level: "Familiar", yearsUsed: 1, description: "Auth, Firestore, hosting" },
      ],
    }
  ],

  projects: [
    {
      slug: "raso-minang-website",
      title: "Raso Minang Website",
      description: "Production-grade full-stack web app for Padang cuisine: menu system, gallery, reservations, and WCAG 2.1 accessibility. Built with Next.js App Router, TypeScript, Radix UI, and Framer Motion.",
      tags: ["Next.js", "TypeScript", "Radix UI", "Framer Motion"],
      featured: true,
      year: 2026,
      githubUrl: "https://github.com/Gioxaa/raso-minang-website",
    },
    {
      slug: "keygen-roblox",
      title: "Roblox Keygen",
      description: "Self-hosted license server proving security-engineering skills: HWID verification, RS256 JWT, Redis revocation, SQLite audit logs, admin dashboard, Discord integration — Docker-deployable monorepo.",
      tags: ["TypeScript", "JWT", "Redis", "Docker"],
      featured: false,
      year: 2025,
      githubUrl: "https://github.com/Gioxaa/keygen-roblox",
    },
    {
      slug: "portfolio-v2",
      title: "Portfolio Website",
      description: "This portfolio — Next.js 16, TypeScript, Tailwind 4, custom RAF motion engine, dark/light theme, print-ready resume, and WCAG-accessible — engineered for performance.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      featured: false,
      year: 2026,
      githubUrl: "https://github.com/Gioxaa/portfolio-v2.git",
    },
    {
      slug: "roblox-hwidkey",
      title: "Roblox HWID Key",
      description: "Self-hosted license infrastructure: HWID verification, JWT tokens, audit logs, admin dashboard, and optional Discord slash commands.",
      tags: ["JavaScript", "JWT", "License"],
      featured: false,
      year: 2025,
      githubUrl: "https://github.com/Gioxaa/roblox-hwidkey",
    },
    {
      slug: "autorename",
      title: "AutoRename",
      description: "Flask web app that splits PDFs and auto-renames files by content keywords — drag-drop upload, preview, batch processing, and ZIP download.",
      tags: ["Python", "Flask", "PDF"],
      featured: false,
      year: 2025,
      githubUrl: "https://github.com/Gioxaa/AutoRename",
    },
    {
      slug: "warranty-stock-bot",
      title: "Warranty & Stock Bot Discord",
      description: "Discord support bot handling warranty claims, stock management, and payment information — built to reduce manual support workload.",
      tags: ["Python", "discord.py", "Bot"],
      featured: false,
      year: 2024,
      githubUrl: "https://github.com/Gioxaa/WarrantyAndStockBot-Discord",
    },
    {
      slug: "socksv5-proxy",
      title: "SOCKS5 Proxy Server",
      description: "SOCKS5 proxy server with username/password authentication — Node.js implementation with practical networking fundamentals.",
      tags: ["JavaScript", "Node.js", "Networking"],
      featured: false,
      year: 2025,
      githubUrl: "https://github.com/Gioxaa/socksv5-proxy",
    },
  ],

  certificates: [
    {
      id: "journalism-2023",
      title: "3rd Place in Journalism Competition",
      issuer: "PUSPRESNAS",
      date: "2023-05",
      description: "3rd place in the Journalism Competition at Rokan Hulu Regency level.",
    },
    {
      id: "shortfilm-2024",
      title: "3rd Place in Short Film Competition",
      issuer: "PUSPRESNAS",
      date: "2024-05",
      description: "3rd place in the Short Film Competition at Rokan Hulu Regency level.",
    },
    {
      id: "osn-informatics-2024",
      title: "3rd Place in OSN Informatics",
      issuer: "PUSPRESNAS",
      date: "2024-05",
      description: "3rd place in the National Science Olympiad (Informatics) at Rokan Hulu Regency level.",
    },
    {
      id: "debate-2024",
      title: "Finalist in Indonesian Debate Competition",
      issuer: "PUSPRESNAS",
      date: "2024-09",
      description: "Finalist in the Indonesian Debate Competition at Riau Provincial level.",
    },
    {
      id: "siber-corner-2023",
      title: "Zero to Hero Security Engineer",
      issuer: "Siber Corner",
      date: "2023-10",
      description: "Comprehensive training on the basics of cyber security and Security Engineering techniques.",
    },
    {
      id: "big-geospatial-2023",
      title: "Geospatial Competition",
      issuer: "Badan Informasi Geospasial (BIG)",
      date: "2023-10",
      description: "National Geospatial Competition for high school students. Participated in mapping exercises, GIS, and spatial data analysis.",
    },
  ],

  bugHunting: [
    {
      id: "cebanmatters-2026",
      title: "cebanmatters.com — Vulnerability Disclosure",
      platform: "cebanmatters.com (bug bounty)",
      severity: "critical",
      date: "2026-02",
      description:
        "17 vulnerabilities disclosed (6 critical, 9 high, 2 medium), including SSRF arbitrary file read (CVSS 10.0) leading to full .env credential leak, payment callback forgery with zero signature verification, production payment gateway key exposure, mass user data leak (1,114 accounts), and admin file upload leading to a Remote Code Execution path (CVSS 9.1). Responsible disclosure.",
      tags: ["SSRF", "CVSS 10.0", "RCE", "responsible disclosure", "Laravel"],
    },
    {
      id: "bug-bounty-2025",
      title: "DPRD Prov Riau",
      platform: "DPRD Prov Riau",
      severity: "medium",
      date: "2025-05",
      description: "XML-RPC Vulnerability, user enumeration, and other security vulnerabilities. Access to wp-cron.php, server banner, and other information.",
      tags: ["bug bounty", "security", "vulnerability research"],
    },
  ],

  workExperience: [],
};

export const openSourceContributions: OpenSourceContribution[] = [
  {
    repo: "diegosouzapw/OmniRoute",
    description: "fix(translator): translate Codex agent messages for Chat",
    status: "open",
    date: "2026-08-01",
    url: "https://github.com/diegosouzapw/OmniRoute/pull/9171",
  },
  {
    repo: "diegosouzapw/OmniRoute",
    description: "fix(mcp): prevent Node 24 MCP startup crash from auth cycle",
    status: "open",
    date: "2026-08-01",
    url: "https://github.com/diegosouzapw/OmniRoute/pull/9162",
  },
  {
    repo: "diegosouzapw/OmniRoute",
    description: "fix(openai-responses): emit reasoning summary as delta.reasoning",
    status: "merged",
    date: "2026-05-11",
    url: "https://github.com/diegosouzapw/OmniRoute/pull/2159",
  },
  {
    repo: "diegosouzapw/OmniRoute",
    description: "fix(openai-responses): propagate include so chat clients stream",
    status: "merged",
    date: "2026-05-11",
    url: "https://github.com/diegosouzapw/OmniRoute/pull/2154",
  },
  {
    repo: "diegosouzapw/OmniRoute",
    description: "fix(kiro): avoid treating high-traffic 429s as quota exhaustion",
    status: "merged",
    date: "2026-05-11",
    url: "https://github.com/diegosouzapw/OmniRoute/pull/2153",
  },
  {
    repo: "diegosouzapw/OmniRoute",
    description: "fix(kiro): synthesize tools schema when history references them",
    status: "merged",
    date: "2026-05-11",
    url: "https://github.com/diegosouzapw/OmniRoute/pull/2149",
  },
  {
    repo: "diegosouzapw/OmniRoute",
    description: "fix(kiro): merge adjacent user history turns after role normalization",
    status: "merged",
    date: "2026-05-10",
    url: "https://github.com/diegosouzapw/OmniRoute/pull/2105",
  },
  {
    repo: "decolua/9router",
    description: "fix(claude): stop leaking think tags in OpenAI streams",
    status: "open",
    date: "2026-05-09",
    url: "https://github.com/decolua/9router/pull/980",
  },
  {
    repo: "decolua/9router",
    description: "fix(codex): preserve reasoning summary deltas",
    status: "open",
    date: "2026-05-09",
    url: "https://github.com/decolua/9router/pull/976",
  },
  {
    repo: "stablyai/orca",
    description: "fix(mobile): recover relay during pending direct dial",
    status: "open",
    date: "2026-07-27",
    url: "https://github.com/stablyai/orca/pull/10852",
  },
  {
    repo: "FyyWannaFly/FyyUI",
    description: "fix(ui): stabilize scaled window layout v0.13.1",
    status: "open",
    date: "2026-07-23",
    url: "https://github.com/FyyWannaFly/FyyUI/pull/3",
  },
  {
    repo: "FyyWannaFly/FyyUI",
    description: "fix(ui): repair built-in theme switching",
    status: "merged",
    date: "2026-07-23",
    url: "https://github.com/FyyWannaFly/FyyUI/pull/2",
  },
  {
    repo: "FyyWannaFly/FyyUI",
    description: "feat: harden FyyUI through v0.13.0",
    status: "merged",
    date: "2026-07-23",
    url: "https://github.com/FyyWannaFly/FyyUI/pull/1",
  },
  {
    repo: "diegosouzapw/OmniRoute",
    description: "[BUG] Build fails on release/v3.8.0 — missing src/domain/modelAvailability",
    status: "closed",
    kind: "issue",
    date: "2026-05-11",
    url: "https://github.com/diegosouzapw/OmniRoute/issues/2160",
  },
];

// =============================================================================
// COMPUTED VALUES
// =============================================================================

/**
 * Calculate years of experience from profile start year
 */
export function getYearsExperience(): number {
  return new Date().getFullYear() - profile.personal.startYear;
}

/**
 * Get featured projects only
 */
export function getFeaturedProjects(): Project[] {
  return profile.projects.filter((p) => p.featured);
}

/**
 * Get section IDs for navigation
 */
export const sectionIds = [
  "home",
  "about",
  "skills",
  "projects",
  "open-source",
  "certificates",
  "security",
  "resume",
] as const;

export type SectionId = typeof sectionIds[number];

/**
 * Navigation items
 */
export const navItems: { id: SectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Works & Projects" },
  { id: "open-source", label: "Open Source" },
  { id: "certificates", label: "Certificates" },
  { id: "security", label: "Bug Hunting" },
  { id: "resume", label: "Resume" },
];
