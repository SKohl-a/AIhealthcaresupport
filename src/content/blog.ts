/**
 * Blog posts. Each post renders at /blog/[slug] from structured blocks.
 * Posts in the "Announcements" category also appear on the Press page.
 *
 * SAMPLE CONTENT — written for preview. Review or replace before launch.
 */

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string };

export type PostCategory = "Announcements" | "Integrations" | "Strategy" | "Automation";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: PostCategory;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  author: string;
  readingMinutes: number;
  body: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: "launching-the-talent-network",
    title: "Launching the Talent Network for Healthcare Builders",
    excerpt:
      "We're opening a network for engineers, integration specialists, and healthcare operators who want to work on software that care teams rely on.",
    category: "Announcements",
    date: "2026-11-25",
    author: "Jordan Mercer",
    readingMinutes: 2,
    body: [
      {
        type: "p",
        text: "Today we're opening applications to our Talent Network: a group of engineers, integration and data specialists, and clinical and operations experts we match to client projects as they come up.",
      },
      { type: "h2", text: "Why a network" },
      {
        type: "p",
        text: "Healthcare software projects need a specific mix of skills. A referral automation might need an HL7 specialist for two weeks, a full-stack engineer for six, and a practice operator to pressure-test the workflow. A network lets us bring the right people to each project instead of forcing every project through the same team.",
      },
      { type: "h2", text: "Who we're looking for" },
      {
        type: "ul",
        items: [
          "Engineers who ship reliable, maintainable software",
          "Integration and data specialists fluent in HL7, FHIR, and EHR interfaces",
          "Clinicians, practice managers, and revenue-cycle operators who know the work firsthand",
        ],
      },
      {
        type: "p",
        text: "Applications are open now on our Talent Network page. We read every one.",
      },
    ],
  },
  {
    slug: "before-you-integrate-with-your-ehr",
    title: "Before You Integrate With Your EHR: 7 Questions to Answer First",
    excerpt:
      "Most integration projects that stall do so for reasons that had nothing to do with code. Answer these questions first and you'll save weeks.",
    category: "Integrations",
    date: "2026-11-18",
    author: "Jordan Mercer",
    readingMinutes: 6,
    body: [
      {
        type: "p",
        text: "Connecting a new tool to your EHR sounds like a technical problem. In practice, most integration projects that stall do so for reasons that have nothing to do with code: unclear ownership, missing vendor approvals, or a data flow nobody fully mapped. Before you sign a statement of work, get clear answers to these seven questions.",
      },
      { type: "h2", text: "1. What problem are we actually solving?" },
      {
        type: "p",
        text: "\"Integrate with the EHR\" is not a goal. \"Stop re-typing referral details into two systems\" is. Write down the specific task that will get faster, safer, or disappear entirely. That sentence will guide every decision that follows.",
      },
      { type: "h2", text: "2. Which direction does the data need to flow?" },
      {
        type: "p",
        text: "Reading data out of an EHR is usually far simpler than writing data back in. If you only need to display schedules or pull demographics into a dashboard, say so. Write-back requirements change the scope, the vendor conversation, and the testing plan.",
      },
      { type: "h2", text: "3. What access does our EHR actually offer?" },
      {
        type: "p",
        text: "Depending on your vendor and contract, you may have FHIR APIs, HL7 v2 interfaces, a proprietary API, scheduled data exports, or some combination. Some require marketplace enrollment or additional fees. Ask your vendor representative for current documentation before assuming anything is available.",
      },
      { type: "h2", text: "4. Who owns this on our side?" },
      {
        type: "p",
        text: "Every successful integration has an internal owner who can answer workflow questions, approve test results, and chase the EHR vendor when a ticket sits idle. If that person doesn't exist, the project will move at the speed of your slowest email thread.",
      },
      { type: "h2", text: "5. What happens when something fails?" },
      {
        type: "p",
        text: "Interfaces go down. Messages get rejected. Decide in advance how failures are detected, who gets notified, and what staff should do in the meantime. A simple alert and a documented fallback process are worth more than a clever retry strategy nobody understands.",
      },
      { type: "h2", text: "6. What's the minimum data we need?" },
      {
        type: "p",
        text: "Pull only the fields a workflow requires. Less data means a smaller security surface, simpler compliance review, and faster performance. You can always add fields later; removing data you've already copied into another system is much harder.",
      },
      { type: "h2", text: "7. How will we know it worked?" },
      {
        type: "p",
        text: "Pick one or two measurable outcomes before you start — minutes saved per referral, fewer manual corrections per week, faster time to schedule. Measure them before launch and again 30 days after. That's how you know whether to invest in the next phase.",
      },
      {
        type: "quote",
        text: "The best integration is the one your staff stops noticing because the work just gets done.",
      },
      {
        type: "p",
        text: "If you can answer these questions, you're ready for a productive conversation with an integration partner. If you can't, that conversation is a good place to start working them out.",
      },
    ],
  },
  {
    slug: "build-buy-or-configure",
    title: "Build, Buy, or Configure? How to Decide When Healthcare Software Falls Short",
    excerpt:
      "Custom software isn't always the answer. Here's a practical way to decide between configuring what you have, buying something new, or building.",
    category: "Strategy",
    date: "2026-11-04",
    author: "Jordan Mercer",
    readingMinutes: 5,
    body: [
      {
        type: "p",
        text: "When your software can't do what you need, there are three paths: configure what you already have, buy another product, or build something custom. We build custom software for a living, and we still recommend the other two options regularly. Here's how to think about the choice.",
      },
      { type: "h2", text: "Start by configuring" },
      {
        type: "p",
        text: "Many frustrations with EHRs and practice management systems come from default settings, not missing capabilities. Templates, rules, user roles, and reports can often be adjusted. Ask your vendor or a power user what's possible before spending money elsewhere. It's the cheapest fix, and it keeps everything in one system.",
      },
      { type: "h2", text: "Buy when the problem is common" },
      {
        type: "p",
        text: "If thousands of organizations share your problem — online scheduling, patient reminders, eligibility checks — a mature product probably exists. Buying makes sense when the product fits at least 80% of your workflow, integrates with your core systems, and the vendor will be around in five years.",
      },
      { type: "h2", text: "Build when the workflow is yours" },
      {
        type: "p",
        text: "Custom software earns its cost when the workflow is specific to how your organization operates, when you'd otherwise stitch together three tools with spreadsheets in between, or when the software itself is a competitive advantage. It also makes sense as a layer on top of existing systems, connecting them rather than replacing them.",
      },
      { type: "h2", text: "A quick test" },
      {
        type: "ul",
        items: [
          "Can a settings change or template fix 80% of the problem? Configure.",
          "Does a well-supported product already solve it for organizations like yours? Buy.",
          "Is the workflow unique, spread across systems, or core to how you compete? Build.",
        ],
      },
      {
        type: "p",
        text: "Whichever path you choose, define the outcome first and keep the first version small. The goal is to solve the problem, not to own the most impressive software.",
      },
    ],
  },
  {
    slug: "where-to-start-with-workflow-automation",
    title: "Where to Start With Workflow Automation in a Medical Practice",
    excerpt:
      "The best first automation isn't the most ambitious one. It's the repetitive task your team complains about every week.",
    category: "Automation",
    date: "2026-10-21",
    author: "Jordan Mercer",
    readingMinutes: 5,
    body: [
      {
        type: "p",
        text: "Automation has a reputation for being either trivial or enormous. In most practices, the best opportunities sit in the middle: repetitive, rules-based tasks that eat hours every week and that nobody enjoys. Here's how to find and prioritize them.",
      },
      { type: "h2", text: "Look for the copy-and-paste work" },
      {
        type: "p",
        text: "Ask your team where they re-type information from one place into another. Referral faxes into the EHR. Intake forms into the practice management system. Lab results into a tracking spreadsheet. Every copy-and-paste step is a candidate for automation and a source of errors today.",
      },
      { type: "h2", text: "Score each candidate" },
      {
        type: "ol",
        items: [
          "Volume: how many times does this happen per week?",
          "Time: how long does each instance take?",
          "Rules: can the steps be described clearly, with few judgment calls?",
          "Risk: what happens if the automation makes a mistake, and how quickly would someone notice?",
        ],
      },
      {
        type: "p",
        text: "High volume, clear rules, and low risk make a great first project. Keep tasks that require clinical judgment for later, and design those with a person reviewing every result.",
      },
      { type: "h2", text: "Keep people in the loop" },
      {
        type: "p",
        text: "Good automation hands work to people at the right moment rather than removing them entirely. A referral can be extracted and pre-filled automatically, then routed to a coordinator who confirms it in seconds instead of typing it in minutes.",
      },
      { type: "h2", text: "Measure before and after" },
      {
        type: "p",
        text: "Time the task before you automate it. Then measure again a month after launch. Real numbers make it easy to decide what to automate next — and easy to explain the value to everyone else.",
      },
    ],
  },
  {
    slug: "introducing-our-doctrine",
    title: "Introducing Our Doctrine: Care First, Software Second",
    excerpt:
      "We've published the principles we hold ourselves to on every project — and the commitments clients can hold us to.",
    category: "Announcements",
    date: "2026-10-07",
    author: "Jordan Mercer",
    readingMinutes: 3,
    body: [
      {
        type: "p",
        text: "Today we're publishing our doctrine: seven principles that guide how we design, build, and support software for healthcare organizations, plus four specific commitments our clients can hold us to.",
      },
      { type: "h2", text: "Why we wrote it down" },
      {
        type: "p",
        text: "Every company says it puts customers first. We wanted something more useful — a standard specific enough to shape real decisions. When we're choosing between a bigger feature set and a faster, simpler release, the doctrine settles it. When a request would make work harder for the people using the software, the doctrine gives us the language to say so.",
      },
      { type: "h2", text: "What's in it" },
      {
        type: "ul",
        items: [
          "Care comes first; software comes second.",
          "The workflow is the specification.",
          "People decide; technology assists.",
          "Your data and systems stay yours.",
          "Privacy and security are the baseline.",
          "Small, useful, and shipped beats big and late.",
          "We measure what matters.",
        ],
      },
      {
        type: "p",
        text: "You can read the full doctrine, including our commitments and answers to common questions, on our website. We'd welcome your feedback.",
      },
    ],
  },
];

export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatPostDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
