import type { ProjectType } from "@/types";

export const profile = {
  name: "Willow Diamada",
  initials: "WD",
  role: "Software Developer",
  tagline:
    "I build practical software that helps teams expand, upgrade, and maintain the systems they rely on.",
  location: "Pasig, Metro Manila",
  email: "wddiamada@gmail.com",
  phone: "0981 620 3802",
  availability: "Open to part-time and project-based work",
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const skillGroups = [
  {
    title: "Frontend",
    description: "Interfaces that stay fast and readable as they grow.",
    items: [
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Bootstrap",
      "HTML & CSS",
    ],
  },
  {
    title: "Mobile & Cross-platform",
    description: "One codebase, Android and iOS from the same source.",
    items: ["Flutter", "Firebase"],
  },
  {
    title: "Backend & Data",
    description: "Services, pipelines and the data behind the screens.",
    items: [
      "Python",
      "Django",
      "Node.js",
      "MySQL",
      "PostgreSQL",
      "PHP",
      "Docker",
      "Redis",
      "Kafka",
    ],
  },
  {
    title: "ERP & Platforms",
    description: "Enterprise workflows and the environment they run in.",
    items: ["Odoo", "Linux", "Nginx", "Git", "GitHub"],
  },
] as const;

export interface ExperienceEntry {
  role: string;
  company: string;
  summary: string;
  highlights: string[];
  current?: boolean;
  /** First month of the role, as `YYYY-MM`. */
  start: string;
  /** Last month of the role, as `YYYY-MM`. `null` means the role is current. */
  end: string | null;
  /** Number of products shipped or maintained while in this role. */
  productCount: number;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

/** Formats a `YYYY-MM` value as `Month YYYY`. */
function formatMonth(value: string): string {
  const [year, month] = value.split("-");
  return `${MONTH_NAMES[Number(month) - 1]} ${year}`;
}

/**
 * Formats a role's period as `Month YYYY - Month YYYY`.
 *
 * A `null` end means the role is current, so it reads `Month YYYY - Present`.
 */
export function formatPeriod(start: string, end: string | null): string {
  return `${formatMonth(start)} - ${end ? formatMonth(end) : "Present"}`;
}

/** Inclusive month count between two `YYYY-MM` values. */
function monthsBetween(start: string, end: string): number {
  const [startYear, startMonth] = start.split("-").map(Number);
  const [endYear, endMonth] = end.split("-").map(Number);
  return (endYear - startYear) * 12 + (endMonth - startMonth) + 1;
}

/** Current month as `YYYY-MM`, used for roles that are still ongoing. */
function currentMonth(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

export const experience: ExperienceEntry[] = [
  {
    role: "Software Engineer",
    company: "The Medical City",
    summary:
      "Hospital software maintained end to end — from the client-facing app to the APIs and servers behind it.",
    highlights: [
      "Maintain the hospital's enterprise cross-platform client-facing application.",
      "Develop APIs essential for healthcare operations.",
      "Manage servers and deploy code releases.",
    ],
    current: true,
    start: "2026-10",
    end: null,
    productCount: 2,
  },
  {
    role: "Software Developer | Release Manager",
    company: "EFS SystemCore",
    summary:
      "Digitized legacy business processes and ERP workflows to improve cross-departmental data accuracy and operational transparency.",
    highlights: [
      "Automated inventory and procurement modules, cutting manual data entry by roughly 40% and accelerating order fulfillment.",
      "Built a utility workbench web system that automates common HR operations.",
      "Shipped a mobile app for attendance, event and personal data management.",
      "Translated business processes into Odoo-compatible flows so daily operations followed standardized ERP workflows.",
      "Centralized operational data and workflow handling to remove manual process friction.",
    ],
    start: "2025-06",
    end: "2026-09",
    productCount: 2,
  },
  {
    role: "Software Engineer",
    company: "Department of the Interior and Local Government",
    summary:
      "Built a web system for DILG - Aloran that digitalizes report submission from barangay secretaries and feedback provision for DILG staff.",
    highlights: [
      "Delivered a robust web system covering report submission from barangay secretaries and feedback provision for DILG staff and related persons.",
    ],
    start: "2025-01",
    end: "2025-05",
    productCount: 1,
  },
  {
    role: "Software Developer",
    company: "Marathon Tracking System (Project-based)",
    summary:
      "Built an administrative dashboard with a real-time monitoring interface for concurrent device trackers.",
    highlights: [
      "Delivered a secure end-to-end data pipeline connecting hardware trackers to backend services.",
    ],
    start: "2024-08",
    end: "2024-12",
    productCount: 1,
  },
  {
    role: "Software Developer",
    company: "E-Wallet Kiosk System (Project-based)",
    summary:
      "Built a computer-vision currency recognition system trained on Philippine Peso denominations.",
    highlights: [
      "Reached high-accuracy detection and classification of peso bills.",
      "Centralized auditing and device management into one application.",
    ],
    start: "2024-05",
    end: "2024-08",
    productCount: 1,
  },
];

/** Total months of experience, summing every role. */
export const totalExperienceMonths = experience.reduce(
  (total, entry) =>
    total + monthsBetween(entry.start, entry.end ?? currentMonth()),
  0,
);

/** Total number of products shipped or maintained across every role. */
export const totalProducts = experience.reduce(
  (total, entry) => total + entry.productCount,
  0,
);

export const heroStats = [
  {
    value: `${Math.floor(totalExperienceMonths / 12)}+ years`,
    label: "Professional software delivery",
  },
  {
    value: `${totalProducts} products`,
    label: "Shipped or maintained",
  },
  { value: "Full-stack", label: "Web, mobile, APIs" },
] as const;

const projectEntries: ProjectType[] = [
  {
    name: "MABISA",
    order: 1,
    problem:
      "Barangays needed a centralized way to submit and track governance compliance documents for DILG programs.",
    contribution:
      "Implemented document upload flows, role-based access and reporting features as part of the development team.",
    outcome:
      "Enabled structured submissions and streamlined reviewer validation across Aloran's 38 barangays.",
    link: "https://mabisa-aloran.com",
    ghLink: "https://github.com/spectrMeltdown/mabisa2.0",
  },
  {
    name: "Marathon Tracker",
    order: 2,
    problem:
      "Device and organization tracking required a centralized interface for administration and monitoring.",
    contribution:
      "Developed an admin portal for managing tracker devices and organization-level setup.",
    outcome:
      "Improved visibility and control over device management workflows from a single web interface.",
    link: "https://marathon-tracking-device.web.app/",
    ghLink: "",
  },
  {
    name: "Five Nines",
    order: 3,
    problem:
      "Players and developers need a safe, practical way to learn system design and reliability trade-offs without touching real infrastructure.",
    contribution:
      "Building an offline Flutter puzzle game where players wire infrastructure components on a freeform board and run traffic and failure scenarios against a deterministic evaluator.",
    outcome:
      "In progress — the early slice includes four bundled challenges, a deterministic simulator, board editor and local progress tracking, with cloud features and more chapters planned.",
  },
  {
    name: "Block-Logic",
    order: 4,
    disabled: true,
    problem:
      "Programming beginners need a friendlier way to understand logic without starting from syntax-heavy code.",
    contribution:
      "Built a visual block-based Android learning game with a companion web admin portal.",
    outcome:
      "Delivered an interactive platform that makes core programming concepts approachable for early learners.",
    link: "https://block-logic.site",
    ghLink: "",
  },
];

/** Enabled projects ordered for display in the Projects section. */
export const projects: ProjectType[] = projectEntries
  .map((project, index) => ({ project, index }))
  .filter(({ project }) => !project.disabled)
  .sort(
    (a, b) =>
      (a.project.order ?? a.index) - (b.project.order ?? b.index) ||
      a.index - b.index,
  )
  .map(({ project }) => project);

export const socials = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    label: "GitHub",
    value: "github.com/spectrMeltdown",
    href: "https://github.com/spectrMeltdown",
  },
  {
    label: "LinkedIn",
    value: "in/willow-diamada",
    href: "https://www.linkedin.com/in/willow-diamada",
  },
] as const;
