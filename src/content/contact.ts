/** Contact form option sets — shared by the form (client) and the API route (server). */

export const organizationTypes = [
  "Medical practice / clinic",
  "Multi-location healthcare group",
  "Healthcare service company",
  "Healthcare technology company",
  "Healthcare startup",
  "Other",
] as const;

export const projectTypes = [
  "Custom software",
  "Integration",
  "Workflow automation",
  "AI solution",
  "Dashboard / reporting",
  "Existing software improvement",
  "Not sure yet",
] as const;

export const budgetRanges = [
  "Under $5,000",
  "$5,000–$10,000",
  "$10,000–$25,000",
  "$25,000–$50,000",
  "$50,000+",
  "Not sure",
] as const;

export const timelines = ["ASAP", "Within 30 days", "1–3 months", "3–6 months", "Just exploring"] as const;

export const contactFaqs = [
  {
    q: "Do I need a technical specification before reaching out?",
    a: "No. Describe what isn't working or what you want to accomplish in plain language. Figuring out the technical approach is our job.",
  },
  {
    q: "What size projects do you take on?",
    a: "Everything from a single integration or automation to full custom applications and new healthcare software products. Focused projects start at $2,500.",
  },
  {
    q: "Can you work with our existing EHR?",
    a: "Often, yes. What's possible depends on the access your EHR provides — APIs, FHIR endpoints, HL7 interfaces, or data exports. We'll review your systems during discovery and tell you what's realistic.",
  },
  {
    q: "How is pricing determined?",
    a: "Pricing depends on scope, complexity, and the systems involved. After an initial conversation, we recommend an approach and provide a defined scope and price before any work begins.",
  },
  {
    q: "What happens after launch?",
    a: "We help deploy the software and support your team. If you'd like, we can keep maintaining and improving it through an ongoing development engagement.",
  },
];
