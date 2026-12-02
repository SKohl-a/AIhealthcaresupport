import {
  Blocks,
  Cable,
  ChartNoAxesCombined,
  Rocket,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type ServiceSlug =
  | "custom-software-development"
  | "healthcare-integrations"
  | "workflow-automation"
  | "ai-solutions"
  | "dashboards-reporting"
  | "product-development";

export type Service = {
  slug: ServiceSlug;
  title: string;
  icon: LucideIcon;
  /** One-line card summary (home page) */
  summary: string;
  /** Short example tags (home page cards) */
  examples: string[];
  /** Services page */
  headline: string;
  problem: string;
  solution: string;
  useCases: string[];
  benefits: string[];
  related: ServiceSlug[];
};

export const services: Service[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    icon: Blocks,
    summary: "Purpose-built applications designed around your organization's workflows.",
    examples: ["Internal applications", "Operational platforms", "Custom portals", "Business management tools"],
    headline: "Software built around how your organization actually works.",
    problem:
      "Off-the-shelf healthcare software is built for the average organization. When your workflows don't fit, your team fills the gaps with workarounds, spreadsheets, and extra steps that slow everyone down.",
    solution:
      "We design and build applications around your specific processes — the intake steps, approvals, handoffs, and rules that make your operation run. You get software that fits the work, instead of work that bends around the software.",
    useCases: [
      "An internal operations platform that replaces a patchwork of spreadsheets and shared inboxes",
      "A referral or intake management tool with your routing rules built in",
      "A client or partner portal for document exchange, requests, and status updates",
      "A credentialing, compliance, or staffing tracker designed around your process",
      "Management tools that give multi-location leaders one view of operations",
    ],
    benefits: [
      "Workflows that match how your team operates",
      "Less time spent on workarounds and duplicate entry",
      "One home for information that is scattered today",
      "Software you can keep adapting as you grow",
    ],
    related: ["healthcare-integrations", "workflow-automation", "product-development"],
  },
  {
    slug: "healthcare-integrations",
    title: "Healthcare Integrations",
    icon: Cable,
    summary: "Connect the software and systems your organization already uses.",
    examples: ["EHR/EMR integrations", "API development", "Data synchronization", "System connectivity", "Custom interfaces"],
    headline: "Get the systems you already use talking to each other.",
    problem:
      "Most healthcare organizations run on several systems — an EHR, practice management, billing, scheduling, communication tools — that were never designed to work together. Staff end up copying information between screens, and errors creep in at every handoff.",
    solution:
      "We connect the systems you rely on using whatever each one supports: modern APIs, FHIR, HL7 interfaces, file-based exchanges, or custom middleware when nothing else exists. Information moves where it needs to go without someone retyping it.",
    useCases: [
      "Send data from your EHR into a reporting, billing, or operations tool",
      "Keep demographic or appointment data in sync between two platforms",
      "Build an API so partners or other systems can exchange data with yours",
      "Connect a third-party application to your existing workflow",
      "Create a custom interface when no off-the-shelf connector exists",
    ],
    benefits: [
      "Less manual data entry between systems",
      "Fewer errors from copy-and-paste handoffs",
      "Information available where your team needs it",
      "Keep the software you have instead of replacing it",
    ],
    related: ["workflow-automation", "dashboards-reporting", "custom-software-development"],
  },
  {
    slug: "workflow-automation",
    title: "Workflow Automation",
    icon: Workflow,
    summary: "Eliminate repetitive work and make your operations more efficient.",
    examples: [
      "Automated data entry",
      "Document processing",
      "Notifications and follow-ups",
      "Administrative workflows",
      "Cross-platform automation",
    ],
    headline: "Take repetitive work off your team's plate.",
    problem:
      "Administrative teams spend hours on tasks that follow the same steps every time: entering data, checking statuses, sending reminders, moving documents, chasing follow-ups. It's slow, it's error-prone, and it keeps skilled people from higher-value work.",
    solution:
      "We map the workflow, identify which steps can run on their own, and build automations that handle them — so your team reviews exceptions instead of processing every item by hand.",
    useCases: [
      "Route incoming documents and faxes to the right queue automatically",
      "Trigger reminders and follow-ups when a status changes",
      "Populate forms and records from data that already exists elsewhere",
      "Generate recurring reports and deliver them on a schedule",
      "Coordinate tasks across several platforms without manual handoffs",
    ],
    benefits: [
      "Time returned to your team for work that needs judgment",
      "Faster turnaround on routine requests",
      "More consistent processes with fewer missed steps",
      "Capacity to handle more volume without adding manual work",
    ],
    related: ["ai-solutions", "healthcare-integrations", "dashboards-reporting"],
  },
  {
    slug: "ai-solutions",
    title: "AI Solutions",
    icon: Sparkles,
    summary: "Put AI to work solving real healthcare business problems.",
    examples: [
      "AI-powered document processing",
      "Information extraction",
      "Workflow assistants",
      "Intelligent reporting",
      "Administrative automation",
    ],
    headline: "Practical AI, applied where it actually helps.",
    problem:
      "Most organizations know AI could help them, but it's hard to separate useful applications from hype — and harder still to put them into production alongside existing systems and workflows.",
    solution:
      "We start with the business problem, then decide whether AI is the right tool. When it is, we build focused solutions — extracting information from documents, summarizing records, assisting staff with routine work — with human review built in wherever accuracy matters.",
    useCases: [
      "Extract structured data from referrals, faxes, forms, and PDFs",
      "Summarize long documents so staff can review them faster",
      "Classify and route incoming requests automatically",
      "Internal assistants that answer questions from your own policies and procedures",
      "Reporting that surfaces trends and exceptions in plain language",
    ],
    benefits: [
      "Less time reading, sorting, and retyping documents",
      "AI built into existing workflows, not bolted on as another tool",
      "Human oversight where decisions matter",
      "A clear starting point instead of an open-ended AI initiative",
    ],
    related: ["workflow-automation", "dashboards-reporting", "custom-software-development"],
  },
  {
    slug: "dashboards-reporting",
    title: "Dashboards & Reporting",
    icon: ChartNoAxesCombined,
    summary: "Turn disconnected business information into actionable insights.",
    examples: [
      "Operational dashboards",
      "Custom reporting",
      "Data aggregation",
      "Business intelligence",
      "Performance tracking",
    ],
    headline: "See what's happening across your organization.",
    problem:
      "Important numbers live in different systems. Getting a clear picture means exporting reports, merging spreadsheets, and hoping nothing changed in the meantime — and by the time the report is ready, it's already out of date.",
    solution:
      "We bring data from your existing systems into one place and build dashboards and reports around the questions your leadership actually asks — by location, provider, payer, team, or workflow.",
    useCases: [
      "An operational dashboard for multi-location performance",
      "Revenue cycle and billing visibility across systems",
      "Workload and productivity tracking for operations teams",
      "Automated weekly and monthly leadership reports",
      "Custom reports your current software can't produce",
    ],
    benefits: [
      "Decisions based on current information",
      "No more assembling reports by hand",
      "Consistent metrics across locations and teams",
      "Earlier visibility into problems before they grow",
    ],
    related: ["healthcare-integrations", "ai-solutions", "workflow-automation"],
  },
  {
    slug: "product-development",
    title: "Product Development",
    icon: Rocket,
    summary: "Turn your healthcare software idea into a working product.",
    examples: [
      "MVP development",
      "Healthcare SaaS",
      "Patient-facing applications",
      "Internal platforms",
      "Product modernization",
    ],
    headline: "From healthcare software idea to working product.",
    problem:
      "Healthcare founders and companies often know exactly what should exist, but building it takes product, design, and engineering capacity — plus a real understanding of how healthcare buyers, workflows, and data work.",
    solution:
      "We help scope, design, and build healthcare software products — starting with a focused first version that proves the concept, then improving it based on real use. You get development capacity and a partner who understands how healthcare software is bought and operated.",
    useCases: [
      "An MVP to validate a new healthcare software concept",
      "A healthcare SaaS platform built to serve many customers",
      "A patient-facing web or mobile application",
      "Modernizing an aging product onto a maintainable foundation",
      "New capabilities for an existing healthcare platform",
    ],
    benefits: [
      "A realistic path from idea to launch",
      "A first version scoped to what matters most",
      "Product decisions informed by healthcare operations",
      "A foundation built to grow with your customers",
    ],
    related: ["custom-software-development", "healthcare-integrations", "ai-solutions"],
  },
];

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s])) as Record<
  ServiceSlug,
  Service
>;
