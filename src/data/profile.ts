export type Metric = {
  value: string;
  label: string;
};

export type Capability = {
  title: string;
  description: string;
};

export type Project = {
  title: string;
  year: string;
  description: string;
  stack: string[];
  outcome: string;
  href?: string;
};

export type TimelineItem = {
  period: string;
  title: string;
  description: string;
};

export type ContactLink = {
  label: string;
  href: string;
};

export const profile = {
  name: "Shih Siang Yan",
  role: "Product-Focused Software Engineer",
  location: "Ho Chi Minh City, Vietnam",
  email: "ssyan110@gmail.com",
  availability: "Available for selected freelance and product collaborations",
  intro:
    "I design and build polished digital products with a strong bias for clarity, fast iteration, and premium user experience. My work sits at the intersection of frontend craft, structured data, and pragmatic product execution.",
  summary:
    "Recent projects span financial tooling, travel planning, education platforms, and Chinese-learning products. I care about interfaces that feel deliberate, reliable systems behind them, and shipping work that is useful on day one.",
  metrics: [
    { value: "4+", label: "Shipped product directions across finance, travel, education, and language learning" },
    { value: "3", label: "Core disciplines blended in delivery: interface design, application engineering, product thinking" },
    { value: "24/7", label: "Bias toward maintainable builds, responsive layouts, and production-ready structure" },
  ] satisfies Metric[],
  capabilities: [
    {
      title: "Frontend Systems",
      description:
        "Responsive React interfaces, reusable component structures, and visual systems that aim for premium feel without bloated complexity.",
    },
    {
      title: "Product Engineering",
      description:
        "Turning fuzzy product ideas into structured flows, data models, and deliverable software with clear next steps for iteration.",
    },
    {
      title: "Domain Translation",
      description:
        "Bridging technical builds with real user contexts in investment tracking, bilingual education, travel planning, and learning tools.",
    },
  ] satisfies Capability[],
  highlights: [
    "Liquid-glass inspired visual execution with strong mobile and desktop responsiveness",
    "Comfortable shaping projects from concept to deployable product",
    "Focus on useful interfaces, clean information architecture, and maintainable codebases",
  ],
  projects: [
    {
      title: "Investment Tracker",
      year: "2025",
      description:
        "A professional personal investment tracking system with portfolio analytics, ledger integrity, and a premium mobile-first interface.",
      stack: ["React", "TypeScript", "Vite", "Supabase"],
      outcome: "Built around structured accounting logic, glassmorphism UI, and production-minded data flows.",
      href: "https://github.com/ssyan110/investment-tracker",
    },
    {
      title: "Ho Chi Minh Trip Planner",
      year: "2025",
      description:
        "A travel planning experience organizing itinerary details, maps, and city exploration into a clear, usable companion.",
      stack: ["React", "Vite", "Responsive UI"],
      outcome: "Focused on practical information architecture for fast scanning and smooth on-the-go usage.",
    },
    {
      title: "VNFT Speaking Test",
      year: "2025",
      description:
        "An AI-assisted application workflow for speaking-test experiences, structured for fast setup and guided user interaction.",
      stack: ["Web App", "AI Studio", "JavaScript"],
      outcome: "Designed to reduce friction in setup while keeping the user journey understandable and direct.",
    },
    {
      title: "Traditional Chinese Learning Product",
      year: "2025",
      description:
        "A Taiwan-focused learning concept for Vietnamese users mastering writing, pronunciation, and practical study pathways.",
      stack: ["Product Design", "Flutter", "Learning UX"],
      outcome: "Positioned around bilingual guidance, structured practice, and clear niche differentiation.",
    },
  ] satisfies Project[],
  timeline: [
    {
      period: "Now",
      title: "Building deliberate digital products",
      description:
        "Working across independent software projects with an emphasis on interface quality, useful workflows, and production readiness.",
    },
    {
      period: "Recent",
      title: "Expanding into multi-domain product work",
      description:
        "Explored finance, travel, education, and language-learning experiences while refining both technical delivery and product framing.",
    },
    {
      period: "Ongoing",
      title: "Sharpening execution and design taste",
      description:
        "Improving the craft of turning ideas into coherent user-facing products with cleaner structure and stronger visual identity.",
    },
  ] satisfies TimelineItem[],
  contacts: [
    { label: "Email", href: "mailto:ssyan110@gmail.com" },
    { label: "GitHub", href: "https://github.com/ssyan110" },
  ] satisfies ContactLink[],
} as const;
