/**
 * Copy for the Company pages: Doctrine, Talent Network, and Press.
 * Blog posts live in `src/content/blog.ts`.
 */

// ── Doctrine ─────────────────────────────────────────────────────────────

export const doctrineIntro = [
  "Healthcare runs on people: the front-desk coordinator who knows which payer needs which form, the nurse who catches what the chart missed, the practice manager who keeps a dozen systems talking to each other through sheer persistence.",
  "Too often, the software that is supposed to support those people does the opposite. It adds clicks, hides information, and forces teams to bend their work around its limitations. The result is burnout, rework, and care that is slower than it should be.",
  "We started this company because we believe that is a solvable problem. This doctrine is how we intend to solve it — the principles we hold ourselves to on every project, whether it is a two-week integration or a new product.",
];

export const doctrineTenets = [
  {
    title: "Care comes first. Software comes second.",
    body: "Every line of code we write should make it easier for someone to deliver or support care. If a feature doesn't do that, it doesn't belong in the product — no matter how impressive it looks in a demo.",
  },
  {
    title: "The workflow is the specification.",
    body: "We don't ask organizations to change how they work to fit a tool. We study how work actually happens — the handoffs, the workarounds, the sticky notes — and design software that fits it.",
  },
  {
    title: "People decide. Technology assists.",
    body: "AI and automation should remove drudgery, not judgment. We design systems where clinicians and staff stay in control of decisions that affect patients, with clear visibility into what the software did and why.",
  },
  {
    title: "Your data and your systems stay yours.",
    body: "We build on your existing systems and leave you with code, documentation, and access you own. No lock-in, no black boxes, and no dependence on us to keep the lights on.",
  },
  {
    title: "Privacy and security are the baseline.",
    body: "Healthcare data deserves more care than most. We collect only what a system needs, restrict access by role, and treat security as a design requirement from day one — not a checklist at the end.",
  },
  {
    title: "Small, useful, and shipped beats big and late.",
    body: "The right solution is often smaller than expected. We favor focused releases that solve a real problem quickly, then improve them based on how people actually use them.",
  },
  {
    title: "We measure what matters.",
    body: "Hours returned to staff. Errors avoided. Days removed from a process. We define success in operational terms before we start, and we check whether we achieved it after launch.",
  },
];

export const doctrineCommitments = [
  "We will tell you when you don't need custom software.",
  "We will explain trade-offs in plain language.",
  "We will never hold your code, data, or access hostage.",
  "We will keep people in charge of decisions about patients.",
];

export const doctrineFaqs = [
  {
    q: "Why publish a doctrine at all?",
    a: "Because principles only matter if they shape real decisions. Writing ours down gives clients and team members a standard to hold us to — and makes it easier to say no to work that doesn't fit.",
  },
  {
    q: "Are you for or against AI in healthcare?",
    a: "For it, used well. AI is excellent at summarizing, sorting, drafting, and spotting patterns. We use it to remove repetitive work and surface information, while keeping qualified people responsible for decisions.",
  },
  {
    q: "Does this mean you only take certain kinds of projects?",
    a: "We take on a wide range of work, from integrations and automations to full products. What we won't do is build something we believe will make work harder for the people using it, or that compromises patient privacy.",
  },
  {
    q: "How does the doctrine show up in a real project?",
    a: "In discovery, we map the workflow before proposing technology. In design, we prioritize fewer clicks and clear handoffs. At launch, we measure results against the goals we agreed on up front.",
  },
];

// ── Talent Network ───────────────────────────────────────────────────────

export const talentTracks = [
  {
    title: "Engineering",
    body: "Full-stack, backend, and frontend engineers who build reliable applications and enjoy turning messy requirements into clean, maintainable software.",
    roles: ["Full-stack engineers", "Backend & API engineers", "Frontend engineers", "AI / ML engineers"],
  },
  {
    title: "Integration & data",
    body: "Specialists who know how healthcare systems exchange information — and what to do when they don't. Interfaces, pipelines, and reporting.",
    roles: ["HL7 & FHIR specialists", "EHR integration engineers", "Data engineers", "Analytics & BI developers"],
  },
  {
    title: "Clinical & operations",
    body: "People who have run the work we build for. Your experience inside practices, revenue cycle, and care teams keeps our software grounded in reality.",
    roles: ["Clinical informaticists", "Practice & RCM operators", "Product & UX designers", "Implementation leads"],
  },
];

export const talentStandards = [
  { title: "Clear thinking", body: "You break ambiguous problems into pieces you can reason about and explain." },
  { title: "Real execution", body: "You ship. You can point to work that's in use, not just work that was planned." },
  { title: "Plain communication", body: "You can explain a technical trade-off to a practice manager without jargon." },
  { title: "Ownership", body: "You treat the outcome as yours and raise problems early instead of working around them." },
  { title: "Care for the details", body: "In healthcare, small mistakes reach real people. You check your work." },
  { title: "Fast learning", body: "You pick up new systems, domains, and tools quickly — and enjoy doing it." },
];

export const talentProcess = [
  { title: "Apply", body: "Share your background, your track, and something you've built or improved." },
  { title: "Conversation", body: "A short call to talk through your experience and what kind of work you want." },
  { title: "Show your work", body: "Walk us through a past project, or complete a small, paid exercise." },
  { title: "Join the network", body: "Approved members are matched to client projects as they fit." },
];

export const talentNotThis = [
  "Not a job board. We match members to real client projects as they come up.",
  "Not a résumé contest. What you've built matters more than where you've worked.",
  "Not a guarantee of work. Membership means you're first in line when a project fits.",
];

export const talentTrackOptions = [
  "Engineering",
  "Integration & data",
  "Clinical & operations",
  "Other",
] as const;

export const experienceOptions = ["0–2 years", "3–5 years", "6–10 years", "10+ years"] as const;

export const availabilityOptions = [
  "Full-time contract",
  "Part-time contract",
  "Project-by-project",
  "Exploring for now",
] as const;

// ── Press ────────────────────────────────────────────────────────────────

export const pressFacts = [
  { label: "Founded", value: "2023" },
  { label: "Headquarters", value: "Denver, Colorado" },
  { label: "Founder & CEO", value: "Jordan Mercer" },
  { label: "Focus", value: "Custom healthcare software, EHR integrations, automation, and AI" },
];
