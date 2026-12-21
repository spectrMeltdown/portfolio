import type { ProjectType } from "@/types";
import { projectPreviews } from "@/utils";

export const profile = {
  name: "Willow Diamada",
  initials: "WD",
  role: "Software Developer",
  tagline:
    "I build practical software that turns messy business workflows into reliable, scalable systems.",
  location: "Quezon City, Metro Manila",
  email: "wddiamada@gmail.com",
  phone: "0981 620 3802",
  availability: "Open to full-time and project-based work",
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const heroStats = [
  { value: "Cum Laude", label: "BSIT graduate, 1.64 GPA" },
  { value: "10+ months", label: "Professional ERP delivery" },
  { value: "3 shipped", label: "Production products" },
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
    items: ["Python", "Django", "Node.js", "MySQL", "PostgreSQL", "PHP"],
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
  period: string;
  summary: string;
  highlights: string[];
  current?: boolean;
}

export const experience: ExperienceEntry[] = [
  {
    role: "Software Developer | Release Manager",
    company: "EFS SystemCore",
    period: "June 2025 — Present",
    summary:
      "Digitized legacy business processes to improve cross-departmental data accuracy and operational transparency.",
    highlights: [
      "Automated inventory and procurement modules, cutting manual data entry by roughly 40% and accelerating order fulfillment.",
      "Built a utility workbench web system that automates common HR operations.",
      "Shipped a mobile app for attendance, event and personal data management.",
    ],
    current: true,
  },
  {
    role: "Odoo ERP Developer",
    company: "Durong's Malunggay Pandesal",
    period: "2025 — 2026 · 10 months",
    summary:
      "Customized Odoo modules so daily operations follow standardized ERP workflows.",
    highlights: [
      "Translated business processes into Odoo-compatible flows for consistent execution and records.",
      "Centralized operational data and workflow handling to remove manual process friction.",
    ],
  },
  {
    role: "Software Developer",
    company: "Marathon Tracking System (Project-based)",
    period: "Aug 2024 — Dec 2024",
    summary:
      "Built an administrative dashboard with a real-time monitoring interface for concurrent device trackers.",
    highlights: [
      "Delivered a secure end-to-end data pipeline connecting hardware trackers to backend services.",
    ],
  },
  {
    role: "Software Developer",
    company: "E-Wallet Kiosk System (Project-based)",
    period: "May 2024 — Aug 2024",
    summary:
      "Built a computer-vision currency recognition system trained on Philippine Peso denominations.",
    highlights: [
      "Reached high-accuracy detection and classification of peso bills.",
      "Centralized auditing and device management into one application.",
    ],
  },
];

export const education = {
  school:
    "University of Science and Technology of Southern Philippines — Oroquieta Campus",
  degree: "B.S. in Information Technology",
  detail: "Cum Laude · 1.64 GPA",
};

export const projects: ProjectType[] = [
  {
    name: "MABISA",
    problem:
      "Barangays needed a centralized way to submit and track governance compliance documents for DILG programs.",
    contribution:
      "Implemented document upload flows, role-based access and reporting features as part of the development team.",
    outcome:
      "Enabled structured submissions and streamlined reviewer validation across Aloran's 38 barangays.",
    status: "Production",
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript", "PHP", "MySQL"],
    previewUrls: projectPreviews["mabisa"],
    link: "https://mabisa-aloran.com",
    ghLink: "https://github.com/spectrMeltdown/mabisa2.0",
  },
  {
    name: "Block-Logic",
    problem:
      "Programming beginners need a friendlier way to understand logic without starting from syntax-heavy code.",
    contribution:
      "Built a visual block-based Android learning game with a companion web admin portal.",
    outcome:
      "Delivered an interactive platform that makes core programming concepts approachable for early learners.",
    status: "Production",
    tech: ["Flutter", "Firebase"],
    previewUrls: projectPreviews["block-logic"],
    link: "https://block-logic.site",
    ghLink: "",
  },
  {
    name: "Marathon Tracker",
    problem:
      "Device and organization tracking required a centralized interface for administration and monitoring.",
    contribution:
      "Developed an admin portal for managing tracker devices and organization-level setup.",
    outcome:
      "Improved visibility and control over device management workflows from a single web interface.",
    status: "Production",
    tech: ["Flutter", "Firebase"],
    previewUrls: projectPreviews["marathon-tracker"],
    link: "https://marathon-tracking-device.web.app/",
    ghLink: "",
  },
];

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
