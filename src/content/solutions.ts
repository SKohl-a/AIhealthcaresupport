import {
  Cable,
  ClipboardList,
  Gauge,
  History,
  LayoutGrid,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ServiceSlug } from "./services";

export type Solution = {
  slug: string;
  title: string;
  icon: LucideIcon;
  problem: string;
  build: string[];
  impact: string;
  services: ServiceSlug[];
};

export const solutions: Solution[] = [
  {
    slug: "automate-administrative-workflows",
    title: "Automating administrative workflows",
    icon: Workflow,
    problem:
      "Staff spend hours on repetitive tasks — data entry, document handling, status checks, reminders — that follow the same steps every time.",
    build: [
      "Automations that move information between systems",
      "Document intake and routing workflows",
      "Rules-based task creation and follow-ups",
      "Scheduled reports and notifications",
    ],
    impact:
      "Your team spends less time on routine processing and more on work that needs human judgment, and routine requests move faster.",
    services: ["workflow-automation", "ai-solutions"],
  },
  {
    slug: "connect-healthcare-systems",
    title: "Connecting healthcare systems",
    icon: Cable,
    problem:
      "Your EHR, billing, scheduling, and communication tools don't share information, so staff re-enter the same data in multiple places.",
    build: [
      "EHR/EMR integrations",
      "Data synchronization between platforms",
      "Custom APIs and middleware",
      "Connectors for systems without native integrations",
    ],
    impact:
      "Fewer duplicate entries, fewer handoff errors, and information available wherever your team needs it.",
    services: ["healthcare-integrations"],
  },
  {
    slug: "replace-spreadsheets",
    title: "Replacing spreadsheets and manual processes",
    icon: ClipboardList,
    problem:
      "Critical processes run on spreadsheets, shared inboxes, and documents that only a few people fully understand.",
    build: [
      "Custom applications with structured data and permissions",
      "Workflow tools with statuses, assignments, and history",
      "Forms that feed directly into your systems",
      "A clear record of who changed what, and when",
    ],
    impact:
      "Processes become consistent and visible, information stops getting lost, and the business no longer depends on one person's spreadsheet.",
    services: ["custom-software-development", "workflow-automation"],
  },
  {
    slug: "improve-operational-visibility",
    title: "Improving operational visibility",
    icon: Gauge,
    problem:
      "Leadership can't get a clear, current picture of operations without someone assembling reports by hand.",
    build: [
      "Operational and executive dashboards",
      "Data aggregation across systems",
      "Automated recurring reports",
      "Performance tracking by location, team, or workflow",
    ],
    impact: "Faster, better-informed decisions, with consistent numbers across locations and teams.",
    services: ["dashboards-reporting", "healthcare-integrations"],
  },
  {
    slug: "internal-business-applications",
    title: "Building internal business applications",
    icon: LayoutGrid,
    problem:
      "Your organization has needs no off-the-shelf product addresses — and a generic tool would require too many compromises.",
    build: [
      "Internal portals and employee tools",
      "Operational platforms",
      "Partner and client portals",
      "Management tools for multi-location organizations",
    ],
    impact: "Software that reflects how your organization operates, and that you can adapt as you grow.",
    services: ["custom-software-development"],
  },
  {
    slug: "ai-healthcare-operations",
    title: "Applying AI to healthcare operations",
    icon: Sparkles,
    problem:
      "You know AI could reduce manual work, but you're not sure where it fits or how to implement it responsibly.",
    build: [
      "Document processing and information extraction",
      "Classification and routing of incoming requests",
      "Internal knowledge assistants",
      "AI-assisted summaries and reporting",
    ],
    impact:
      "Less time spent reading, sorting, and retyping information — with human review where accuracy matters.",
    services: ["ai-solutions", "workflow-automation"],
  },
  {
    slug: "modernize-outdated-software",
    title: "Modernizing outdated software",
    icon: History,
    problem:
      "Your organization depends on an aging application that's hard to maintain, hard to change, or no longer supported.",
    build: [
      "Rebuilt applications on maintainable technology",
      "Phased migrations that limit disruption",
      "Updated interfaces for tools your team already knows",
      "Integrations that extend legacy systems",
    ],
    impact:
      "Less risk from fragile systems, easier improvements over time, and software your team actually wants to use.",
    services: ["product-development", "custom-software-development"],
  },
];
