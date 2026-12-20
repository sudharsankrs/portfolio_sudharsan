export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: "systems" | "web" | "tools";
  categoryLabel: string;
  year: string;
  featured: boolean;
  flagship?: boolean;
  stack: string[];
  roles: string[];
  github: string;
  liveUrl?: string;
  writeup?: string;
  stars: number;
  metrics: { value: string; label: string }[];
}

export interface RecognitionItem {
  name: string;
  abbr: string;
  sector: string;
  badge: string;
}

export interface AdvisoryHighlight {
  id: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  title: string;
  subtitle: string;
  status: string;
  year: string;
  url: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  year: string;
  readTime: string;
  category: "Engineering" | "Architecture" | "Case Studies" | "Notes";
  tags: string[];
  excerpt: string;
  content: {
    type: "p" | "h2" | "h3" | "code" | "quote" | "ul";
    text?: string;
    items?: string[];
    lang?: string;
  }[];
}

export interface ExperienceItem {
  title: string;
  org: string;
  period: string;
  meta: string;
  summary: string;
  kind: "role" | "cert";
}

export interface ResumeWorkItem {
  company: string;
  role: string;
  mode: string;
  period: string;
  bullets: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
}

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Single source of truth for Sudharsan's portfolio.
 * Edit this file to customize every section, badge detail, link, project,
 * blog post, and resume entry in one place.
 */
export const SITE = {
  brandHandle: "sudharsan",
  brandAlias: "dev",
  name: "Sudharsan",
  fullName: "Sudharsan",
  handle: "sudharsan",
  twitterHandle: "@sudharsan_dev",
  lanyardText: "SUDHARSAN  ·  ",
  domain: "sudharsan.dev",
  siteUrl: "https://sudharsan.dev",
  role: "Software Engineer & Systems Builder",
  heroBadgeSubtitle: "Software engineer · Full-stack systems · India",
  heroHeadlinePrefix: "Hi, I’m Sudharsan.",
  heroHeadline: "Software engineer — I build fast, resilient products and clean systems.",
  shortBio:
    "Focused on full-stack web architecture, distributed APIs, developer tooling, and shipping crisp, high-craft open-source software.",
  availability: "available",
  location: "India",
  email: "hello@sudharsan.dev",
  status: "Open to software engineering, full-stack & product builder roles",
  avatar: `${BASE_PATH}/avatar.svg`,
  githubUsername: "sudharsan",
  spotify: {
    enabled: true,
    track: "Midnight City",
    artist: "M83",
    album: "Hurry Up, We're Dreaming",
    status: "Now Playing (Replace with live endpoint)",
    url: "https://open.spotify.com/",
  },
  socials: {
    github: "https://github.com/sudharsan",
    linkedin: "https://www.linkedin.com/in/sudharsan/",
    twitter: "https://x.com/sudharsan_dev",
    medium: "https://medium.com/@sudharsan",
    rss: "/rss.xml",
  },
  stats: [
    { value: "15+", label: "Shipped Projects" },
    { value: "99.9%", label: "Target Uptime" },
    { value: "10+", label: "Open-Source Tools" },
    { value: "4+", label: "Core Certs & Awards" },
  ],
  footerHeadline: "Open for software engineering, full-stack roles, and interesting builds.",
  footerBody:
    "Whether you’re hiring, want to collaborate on open-source tooling, or want to trade notes on a tough engineering problem — my inbox and DMs are open.",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "pulse-gateway",
    title: "Pulse Gateway",
    tagline: "High-throughput API inspection & routing proxy",
    description:
      "A lightweight local developer proxy pairing a desktop dashboard with a fast async forwarding engine. Built around live request inspection, editable replays, rate-limit simulation, and zero-config TLS debugging.",
    category: "tools",
    categoryLabel: "Dev Tooling",
    year: "2026",
    featured: true,
    flagship: true,
    stack: ["TypeScript", "React", "Electron", "Node.js", "HTTP/2"],
    roles: ["DEV TOOLING", "DESKTOP APP", "NETWORK ENGINE"],
    github: "https://github.com/sudharsan/pulse-gateway",
    liveUrl: "https://sudharsan.dev/projects",
    writeup: "/blog/building-local-http-proxy/",
    stars: 42,
    metrics: [
      { value: "Dual-Core", label: "UI + Async Proxy Engine" },
      { value: "Live Diff", label: "Editable Request Replay" },
      { value: "< 5ms", label: "Median Local Overhead" },
    ],
  },
  {
    id: "orbit-ui",
    title: "Orbit UI",
    tagline: "Zero-runtime accessible component kit",
    description:
      "A crisp React + Tailwind v4 component library focused on keyboard navigation, tactile micro-interactions, reduced-motion safety, and effortless theme tokens for dark/light apps.",
    category: "web",
    categoryLabel: "Web Platform",
    year: "2026",
    featured: true,
    stack: ["React", "TypeScript", "Tailwind v4", "Radix"],
    roles: ["DESIGN SYSTEM", "ACCESSIBILITY"],
    github: "https://github.com/sudharsan/orbit-ui",
    liveUrl: "https://sudharsan.dev/projects",
    writeup: "/blog/designing-motion-safe-interfaces/",
    stars: 28,
    metrics: [
      { value: "30+", label: "Accessible Primitives" },
      { value: "100%", label: "Keyboard Navigable" },
      { value: "4.2 KB", label: "Core Token Footprint" },
    ],
  },
  {
    id: "traceflow",
    title: "TraceFlow",
    tagline: "Lightweight telemetry & log stream viewer",
    description:
      "Real-time structured log aggregator and flamegraph viewer designed for solo engineers and small teams who want fast local diagnostics without spinning up heavy observability stacks.",
    category: "systems",
    categoryLabel: "Systems",
    year: "2026",
    featured: true,
    stack: ["Go", "WebSockets", "SQLite", "React"],
    roles: ["SYSTEMS", "OBSERVABILITY"],
    github: "https://github.com/sudharsan/traceflow",
    stars: 19,
    metrics: [
      { value: "50k/s", label: "Structured Log Ingest" },
      { value: "Single Bin", label: "Zero External Services" },
    ],
  },
  {
    id: "now-playing-svg",
    title: "Now Playing SVG",
    tagline: "Dynamic SVG activity card for GitHub READMEs",
    description:
      "Multi-user OAuth 2.0 service that generates crisp theme-aware SVG cards showing live playback activity, embedded directly on personal sites and GitHub profiles with edge caching.",
    category: "web",
    categoryLabel: "Web Platform",
    year: "2026",
    featured: true,
    stack: ["TypeScript", "Express", "OAuth 2.0", "SVG"],
    roles: ["API SERVICE", "SVG RENDERER"],
    github: "https://github.com/sudharsan/now-playing-svg",
    liveUrl: "https://sudharsan.dev/projects",
    stars: 14,
    metrics: [
      { value: "Dynamic", label: "Auto Dark / Light SVG" },
      { value: "OAuth 2.0", label: "Multi-User Support" },
    ],
  },
  {
    id: "flowguard",
    title: "FlowGuard",
    tagline: "Real-time anomaly detection pipeline",
    description:
      "Streaming metadata pipeline that scores traffic bursts, unexpected latency spikes, and malformed request patterns using sliding-window statistics and configurable alert webhooks.",
    category: "systems",
    categoryLabel: "Systems",
    year: "2026",
    featured: false,
    stack: ["Python", "FastAPI", "Redis", "Docker", "Pytest"],
    roles: ["STREAMING", "BACKEND"],
    github: "https://github.com/sudharsan/flowguard",
    stars: 11,
    metrics: [{ value: "Streaming", label: "Sliding-Window Scoring" }],
  },
  {
    id: "envcheck",
    title: "EnvCheck CLI",
    tagline: "Fast schema validator for .env configurations",
    description:
      "Zero-dependency CLI that validates environment files against typed JSON schemas in CI pipelines, preventing broken production deploys from missing or malformed secrets.",
    category: "tools",
    categoryLabel: "Dev Tooling",
    year: "2025",
    featured: false,
    stack: ["TypeScript", "Node.js", "CLI", "Vitest"],
    roles: ["CLI TOOL", "DX"],
    github: "https://github.com/sudharsan/envcheck",
    stars: 9,
    metrics: [{ value: "0 Deps", label: "Instant CI Startup" }],
  },
  {
    id: "snapnote",
    title: "SnapNote",
    tagline: "Keyboard-first local markdown scratchpad",
    description:
      "Offline-ready snippet and architecture note manager with instant fuzzy search, fenced code previews, and one-key export to Markdown or static HTML.",
    category: "tools",
    categoryLabel: "Dev Tooling",
    year: "2025",
    featured: false,
    stack: ["React", "IndexedDB", "Tailwind"],
    roles: ["PRODUCT", "FRONTEND"],
    github: "https://github.com/sudharsan/snapnote",
    stars: 7,
    metrics: [{ value: "Offline", label: "Local-First Storage" }],
  },
];

export const RECOGNITIONS_STATS = [
  { value: "12+", label: "Projects & Teams Shipped" },
  { value: "3", label: "Featured Awards & Milestones" },
];

export const RECOGNITIONS: RecognitionItem[] = [
  { name: "Company / Org One", abbr: "CO", sector: "Fintech · Platform", badge: "Featured" },
  { name: "Company / Org Two", abbr: "C2", sector: "Developer Tools", badge: "Shipped" },
  { name: "Cloud Labs", abbr: "CL", sector: "Cloud Infra", badge: "Verified" },
  { name: "Open Source Guild", abbr: "OS", sector: "Community", badge: "Contributor" },
  { name: "Campus Tech Club", abbr: "CT", sector: "Engineering", badge: "Lead" },
  { name: "FinStack Demo", abbr: "FS", sector: "Payments", badge: "Built" },
  { name: "DataPulse", abbr: "DP", sector: "Analytics", badge: "Shipped" },
  { name: "Hackathon Finals", abbr: "HF", sector: "National Event", badge: "Finalist" },
];

export const ADVISORIES: AdvisoryHighlight[] = [
  {
    id: "MILESTONE-2026-01",
    severity: "High",
    title: "National Hackathon Winner / Finalist Placeholder",
    subtitle: "Awarded for real-time systems engineering & prototype execution",
    status: "Verified · 2026",
    year: "2026",
    url: "https://github.com/sudharsan",
  },
  {
    id: "MILESTONE-2026-02",
    severity: "High",
    title: "Open-Source Maintainer Milestone",
    subtitle: "Published modular tooling adopted by fellow developers",
    status: "Active · 2026",
    year: "2026",
    url: "https://github.com/sudharsan",
  },
  {
    id: "MILESTONE-2026-03",
    severity: "Medium",
    title: "Technical Speaker & Workshop Lead",
    subtitle: "Hosted hands-on sessions on APIs, Git workflows, and web performance",
    status: "Completed · 2026",
    year: "2026",
    url: "https://github.com/sudharsan",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "building-local-http-proxy",
    title: "Building a Local HTTP Inspection Proxy from Scratch",
    date: "Oct 28, 2026",
    year: "2026",
    readTime: "5 min read",
    category: "Engineering",
    tags: ["networking", "typescript", "tooling"],
    excerpt:
      "Notes on designing a low-overhead request interceptor with live replay tabs, streaming body decoding, and predictable backpressure.",
    content: [
      {
        type: "p",
        text: "Every time I debug a flaky webhook or inspect an unfamiliar API contract, I end up reaching for a proxy that feels heavy for simple edits. So I built a focused alternative around fast inspection and keyboard-first replay.",
      },
      { type: "h2", text: "Core Architecture" },
      {
        type: "p",
        text: "Separating the desktop UI from the forwarding engine keeps frame pacing silky even when hundreds of requests stream through per second.",
      },
      {
        type: "code",
        lang: "ts",
        text: `export interface InterceptedRequest {
  id: string;
  method: string;
  url: string;
  headers: Record<string, string>;
  durationMs: number;
  status: number;
}`,
      },
      {
        type: "quote",
        text: "Tip: replace this placeholder writeup in src/data/site.ts with your own technical post or engineering case study.",
      },
      { type: "h2", text: "What I Learned" },
      {
        type: "ul",
        items: [
          "Stream large payloads instead of buffering entire bodies in memory.",
          "Deduplicate header normalization so diffing replays stays accurate.",
          "Persist tab state locally so restarts never lose a debugging session.",
        ],
      },
    ],
  },
  {
    slug: "designing-motion-safe-interfaces",
    title: "Designing Tactile, Motion-Safe Web Interfaces",
    date: "Oct 20, 2026",
    year: "2026",
    readTime: "6 min read",
    category: "Architecture",
    tags: ["ui", "motion", "accessibility"],
    excerpt:
      "How to pair spring physics, cursor spotlights, and canvas trails with strict prefers-reduced-motion guards and 60fps budgets.",
    content: [
      {
        type: "p",
        text: "Great micro-interactions feel physical without getting in the way of reading. That means keeping ambient effects subtle, honoring reduced-motion settings, and sticking to GPU-friendly transforms.",
      },
      { type: "h2", text: "Three Rules I Follow" },
      {
        type: "ul",
        items: [
          "Only enable pointer-following trails and spotlights on fine-pointer hover devices.",
          "Gate canvas animation loops behind prefers-reduced-motion checks.",
          "Stop requestAnimationFrame loops automatically when no particles are active.",
        ],
      },
    ],
  },
  {
    slug: "zero-downtime-api-migrations",
    title: "Zero-Downtime Schema Migrations for Growing APIs",
    date: "Sep 06, 2026",
    year: "2026",
    readTime: "7 min read",
    category: "Case Studies",
    tags: ["backend", "postgres", "reliability"],
    excerpt:
      "A practical expand-and-contract checklist for evolving production schemas without locking hot tables or breaking older clients.",
    content: [
      {
        type: "p",
        text: "Most migration outages happen when application code and database structure assume they roll out at the exact same millisecond. Treating schema changes as multi-step releases eliminates that race.",
      },
      {
        type: "code",
        lang: "sql",
        text: `-- Step 1: Add nullable column without rewriting the table
ALTER TABLE users ADD COLUMN display_handle TEXT;`,
      },
    ],
  },
  {
    slug: "practical-command-palettes",
    title: "Why Every Portfolio Deserves a Command Palette",
    date: "May 28, 2026",
    year: "2026",
    readTime: "4 min read",
    category: "Notes",
    tags: ["dx", "shortcuts", "react"],
    excerpt:
      "Building an instant Cmd+K / Ctrl+K switcher for pages, articles, theme toggling, and clipboard actions in under 180 lines.",
    content: [
      {
        type: "p",
        text: "Keyboard navigation makes a site feel crafted. A lightweight command palette lets recruiters and fellow engineers jump straight to your resume, copy your email, or open a project in two keystrokes.",
      },
    ],
  },
  {
    slug: "shipping-static-nextjs-fast",
    title: "Shipping Static Next.js Portfolios with Zero Runtime Cost",
    date: "May 21, 2026",
    year: "2026",
    readTime: "5 min read",
    category: "Engineering",
    tags: ["nextjs", "performance", "hosting"],
    excerpt:
      "Exporting App Router builds as pure HTML/CSS/JS bundles for instant edge delivery on GitHub Pages, Vercel, or Cloudflare Pages.",
    content: [
      {
        type: "p",
        text: "With output: 'export', you keep React Server Component ergonomics at build time while deploying immutable static files that load in milliseconds worldwide.",
      },
    ],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    title: "Software Engineer & Open-Source Builder",
    org: "Independent · Replace with your company",
    period: "2025 - Present",
    meta: "Full-Stack & Systems",
    summary:
      "Designing web applications, REST/GraphQL APIs, developer tooling, and high-craft interactive interfaces with TypeScript, React, Node.js, and Python.",
    kind: "role",
  },
  {
    title: "Technical Lead & Hackathon Builder",
    org: "University / Community Engineering Team",
    period: "2024 - 2026",
    meta: "Leadership & Infra",
    summary:
      "Led project architecture, CI/CD automation, and live workshop sessions for peers and hackathon teams building under tight deadlines.",
    kind: "role",
  },
  {
    title: "Cloud Practitioner Certification (Placeholder)",
    org: "Cloud Provider · Replace with your cert",
    period: "2026",
    meta: "Cloud Architecture",
    summary: "Validated core skills in deployment pipelines, networking, IAM, and observability.",
    kind: "cert",
  },
  {
    title: "Full-Stack Web Engineering Certificate",
    org: "Accredited Program · Replace with your cert",
    period: "2025",
    meta: "TypeScript & APIs",
    summary: "Hands-on curriculum covering React, SQL modeling, authentication, and automated testing.",
    kind: "cert",
  },
  {
    title: "Algorithms & Systems Problem Solving",
    org: "Competitive & Coursework Track",
    period: "2025",
    meta: "DSA & Performance",
    summary: "Strong foundations in data structures, graph algorithms, concurrency, and complexity analysis.",
    kind: "cert",
  },
  {
    title: "Open-Source Contributor Badge",
    org: "GitHub Community",
    period: "2024 - 2026",
    meta: "Collaboration",
    summary: "Regularly shipping pull requests, documentation fixes, and reusable libraries.",
    kind: "cert",
  },
];

export const RESUME = {
  education: [
    {
      school: "Your University Name, City, India",
      degree: "Bachelor of Technology, Computer Science & Engineering",
      period: "2022 - 2026",
    },
    {
      school: "Your Higher Secondary School, City, India",
      degree: "Higher Secondary Education (PCM / CS)",
      period: "2020 - 2022",
    },
  ] as EducationItem[],
  skills: [
    {
      group: "Languages",
      items: ["TypeScript", "JavaScript", "Python", "Go", "SQL", "HTML/CSS"],
    },
    {
      group: "Frontend & UI",
      items: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Canvas 2D", "Accessibility"],
    },
    {
      group: "Backend & Systems",
      items: ["Node.js", "Express", "FastAPI", "PostgreSQL", "Redis", "REST / WebSockets"],
    },
    {
      group: "Tooling & Cloud",
      items: ["Git", "Docker", "Linux", "CI/CD", "Cloudflare", "Automated Testing"],
    },
  ],
  experience: [
    {
      company: "Your Company / Organization",
      role: "Software Engineer Intern",
      mode: "Remote / Hybrid",
      period: "2025 - Present",
      bullets: [
        "Built and shipped end-to-end features using Next.js, TypeScript, and PostgreSQL with clean API contracts.",
        "Reduced p95 page load and API latency by profiling bottlenecks and tightening bundle/query behavior.",
        "Automated CI checks and component tests to prevent regressions across rapid releases.",
      ],
    },
    {
      company: "Open-Source / Engineering Club",
      role: "Project Maintainer & Technical Lead",
      mode: "Campus / Remote",
      period: "2024 - 2025",
      bullets: [
        "Architected shared starter templates, deployment workflows, and documentation for student developers.",
        "Mentored peers on Git collaboration, code reviews, and responsive UI engineering.",
      ],
    },
  ] as ResumeWorkItem[],
  certifications: [
    "Cloud Practitioner Certification — Replace with issuer (2026)",
    "Full-Stack Web Engineering — Replace with issuer (2025)",
    "Data Structures & Systems Foundations (2025)",
  ],
  achievements: [
    "Replace with your top hackathon win, scholarship, or competition ranking.",
    "Shipped 10+ open-source tools and web projects with clean documentation.",
    "Recognized for building high-craft, accessible user interfaces and reliable backends.",
    "Active writer documenting engineering lessons and architectural deep dives.",
  ],
};

export const PRINCIPLES = [
  {
    title: "Craft over clutter",
    body: "Clean typography, crisp spacing, keyboard-friendly navigation, and subtle physics that make software feel intentional.",
  },
  {
    title: "Ship real systems",
    body: "I learn fastest by building end-to-end tools — from database schemas and APIs to the final pixel on screen.",
  },
  {
    title: "Performance by default",
    body: "Static-first rendering, reduced-motion safety, minimal bundle overhead, and thoughtful caching keep things instant.",
  },
  {
    title: "Document what breaks",
    body: "Clear writeups, reproducible demos, and honest post-mortems turn one-off fixes into durable engineering knowledge.",
  },
];
