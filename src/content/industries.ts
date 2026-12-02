import {
  Building2,
  Briefcase,
  Code,
  Layers,
  Lightbulb,
  ReceiptText,
  Users,
  type LucideIcon,
} from "lucide-react";

export type Industry = {
  slug: string;
  title: string;
  icon: LucideIcon;
  intro: string;
  challenges: string[];
  build: string[];
};

export const industries: Industry[] = [
  {
    slug: "medical-practices",
    title: "Medical practices and clinics",
    icon: Users,
    intro:
      "Primary care, dental, and independent practices where a small administrative team keeps everything running.",
    challenges: [
      "Front desk and back office juggle several systems",
      "Small teams carry heavy administrative workloads",
      "Enterprise software budgets aren't realistic",
    ],
    build: [
      "Intake and referral workflow automation",
      "Integrations between your EHR and other practice tools",
      "Simple dashboards for practice performance",
      "Automated reminders and follow-ups",
    ],
  },
  {
    slug: "multi-location-groups",
    title: "Multi-location healthcare groups",
    icon: Building2,
    intro:
      "Physician groups and multi-site organizations that need consistency and visibility across locations.",
    challenges: [
      "Processes vary from one location to the next",
      "Data is split across sites and systems",
      "Leadership lacks a current, consolidated view",
    ],
    build: [
      "Cross-location operational dashboards",
      "Standardized workflow tools",
      "Centralized intake and routing",
      "Internal portals for staff and managers",
    ],
  },
  {
    slug: "specialty-practices",
    title: "Specialty practices",
    icon: Layers,
    intro:
      "Specialty organizations whose documentation, referrals, and processes rarely fit general-purpose software.",
    challenges: [
      "Specialty-specific workflows and documentation",
      "Complex referral and authorization steps",
      "Software designed for general medicine",
    ],
    build: [
      "Custom tools for specialty workflows",
      "Referral and authorization tracking",
      "Integrations with specialty systems",
      "Reporting by procedure, provider, or payer",
    ],
  },
  {
    slug: "healthcare-service-companies",
    title: "Healthcare service companies",
    icon: Briefcase,
    intro:
      "Staffing, credentialing, administration, and other companies that serve healthcare organizations.",
    challenges: [
      "High-volume administrative processes",
      "Coordination across many clients and systems",
      "Tracking that lives in spreadsheets and inboxes",
    ],
    build: [
      "Client and partner portals",
      "Operational platforms built around your service",
      "Cross-platform workflow automation",
      "Credentialing and staffing trackers",
    ],
  },
  {
    slug: "billing-revenue-cycle",
    title: "Medical billing and revenue cycle organizations",
    icon: ReceiptText,
    intro:
      "Billing companies and RCM teams managing work across many providers, payers, and client systems.",
    challenges: [
      "Work spread across many client systems",
      "Manual tracking of denials and follow-ups",
      "Client reporting assembled by hand",
    ],
    build: [
      "Integrations with client systems",
      "Work queue and follow-up automation",
      "Client-facing reporting dashboards",
      "AI-assisted document processing",
    ],
  },
  {
    slug: "healthcare-startups",
    title: "Healthcare startups",
    icon: Lightbulb,
    intro:
      "Founders and early-stage teams turning a healthcare software idea into a real product.",
    challenges: [
      "Getting from idea to a working first version",
      "No in-house engineering team yet",
      "Healthcare data and integration complexity",
    ],
    build: [
      "MVPs and first product versions",
      "Healthcare SaaS platforms",
      "Patient-facing applications",
      "EHR and third-party integrations",
    ],
  },
  {
    slug: "healthcare-technology-companies",
    title: "Healthcare technology companies",
    icon: Code,
    intro:
      "Established healthcare software companies whose roadmap is bigger than their engineering capacity.",
    challenges: [
      "Integration requests piling up in the backlog",
      "Roadmap larger than the current team",
      "Aging product components that slow development",
    ],
    build: [
      "Integrations and custom interfaces",
      "Feature development alongside your team",
      "Product modernization",
      "Internal tools and admin platforms",
    ],
  },
];
