import {
  BrainCircuit,
  CalendarClock,
  Database,
  FileText,
  LayoutGrid,
  MessageSquare,
  ReceiptText,
  Compass,
  FileSpreadsheet,
  HandCoins,
  Handshake,
  Hourglass,
  PieChart,
  PuzzleIcon,
  Target,
  Unplug,
  type LucideIcon,
} from "lucide-react";
import type { ServiceSlug } from "./services";

export const problems: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Manual Workflows",
    body: "Your team spends hours on repetitive administrative tasks that could be automated.",
    icon: Hourglass,
  },
  {
    title: "Disconnected Systems",
    body: "Your software doesn't communicate, leaving employees to manually move information between platforms.",
    icon: Unplug,
  },
  {
    title: "Spreadsheet Dependence",
    body: "Critical business processes are managed through spreadsheets, emails, and disconnected documents.",
    icon: FileSpreadsheet,
  },
  {
    title: "Software Limitations",
    body: "Your existing systems don't support the workflows your organization needs.",
    icon: PuzzleIcon,
  },
  {
    title: "Reporting Challenges",
    body: "You struggle to get the information you need to make informed business decisions.",
    icon: PieChart,
  },
  {
    title: "Missed AI Opportunities",
    body: "Your organization could be using AI and automation to improve operations but doesn't know where to start.",
    icon: BrainCircuit,
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Tell Us What's Not Working",
    body: "Explain your challenge, idea, or inefficient workflow. You don't need technical specifications or a detailed project plan.",
  },
  {
    number: "02",
    title: "We Design the Solution",
    body: "We evaluate your existing processes, identify opportunities, and recommend a practical technical solution.",
  },
  {
    number: "03",
    title: "We Build It",
    body: "Our team designs, develops, tests, and integrates the solution around your organization's needs.",
  },
  {
    number: "04",
    title: "We Launch and Improve",
    body: "We help deploy the solution, support your team, and continue improving the software as your organization grows.",
  },
];

export const differentiators: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Healthcare-Focused",
    body: "We understand the operational realities of healthcare organizations.",
    icon: Compass,
  },
  {
    title: "Practical Solutions",
    body: "We focus on solving real problems, not building unnecessary complexity.",
    icon: Target,
  },
  {
    title: "Accessible Development",
    body: "You don't need a massive enterprise budget to build useful custom software.",
    icon: HandCoins,
  },
  {
    title: "Long-Term Partnership",
    body: "We can continue improving and supporting the software after launch.",
    icon: Handshake,
  },
];

export const projectTypes: { text: string; tag: string; service: ServiceSlug }[] = [
  { text: "Connect your EHR to another application.", tag: "Integration", service: "healthcare-integrations" },
  {
    text: "Replace a complicated spreadsheet with a custom application.",
    tag: "Custom software",
    service: "custom-software-development",
  },
  { text: "Automate a repetitive administrative workflow.", tag: "Automation", service: "workflow-automation" },
  { text: "Build an internal employee portal.", tag: "Custom software", service: "custom-software-development" },
  { text: "Create a custom reporting dashboard.", tag: "Reporting", service: "dashboards-reporting" },
  { text: "Develop an AI-powered document processing tool.", tag: "AI", service: "ai-solutions" },
  { text: "Build a new healthcare SaaS product.", tag: "Product", service: "product-development" },
  { text: "Modernize an existing healthcare application.", tag: "Modernization", service: "product-development" },
];

export const pricingTiers = [
  {
    name: "Quick Projects",
    price: "$2,500",
    cadence: "",
    description: "For focused integrations, automations, dashboards, and smaller applications.",
    examples: [
      "One integration between two systems",
      "Automation for a single recurring workflow",
      "A focused reporting dashboard",
    ],
    featured: false,
  },
  {
    name: "Custom Applications",
    price: "$10,000",
    cadence: "",
    description: "For custom software, internal platforms, portals, and operational tools.",
    examples: [
      "An internal operations platform",
      "A client, partner, or staff portal",
      "A spreadsheet-replacement application",
    ],
    featured: true,
  },
  {
    name: "Ongoing Development",
    price: "$2,500",
    cadence: "/month",
    description: "For organizations that need a long-term technology and development partner.",
    examples: [
      "Continuous improvements and new features",
      "Maintenance and support after launch",
      "New integrations and automations as needs change",
    ],
    featured: false,
  },
];

/** Generic system categories — deliberately no vendor names or implied partnerships. */
export const systemCategories: { label: string; icon: LucideIcon }[] = [
  { label: "EHR / EMR", icon: Database },
  { label: "Practice management", icon: LayoutGrid },
  { label: "Billing & RCM", icon: ReceiptText },
  { label: "Scheduling", icon: CalendarClock },
  { label: "Patient communication", icon: MessageSquare },
  { label: "Documents & fax", icon: FileText },
  { label: "Spreadsheets & email", icon: FileSpreadsheet },
  { label: "Reporting & BI", icon: PieChart },
];
