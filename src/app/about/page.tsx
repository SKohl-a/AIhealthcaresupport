import { Building, Compass, Cpu, HandCoins, Handshake, Target } from "lucide-react";
import type { ReactNode } from "react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaSection } from "@/components/shared/cta-section";
import { JsonLd } from "@/components/shared/json-ld";
import { Container, Eyebrow, IconTile, Section, SectionHeader } from "@/components/ui/section";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "About Us — A Healthcare Technology Partner",
  description: `${siteConfig.name} is a healthcare software development company built by people with real experience building and operating healthcare technology.`,
  path: "/about",
});

/**
 * Visible placeholder block. Replace each one with real content before launch
 * (search the codebase for "<Placeholder").
 */
function Placeholder({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-brand-300 bg-brand-50/60 p-5">
      <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-brand-700 uppercase">
        Placeholder · {label}
      </p>
      <div className="mt-2 text-[14.5px] leading-relaxed text-muted">{children}</div>
    </div>
  );
}

const perspectives = [
  {
    icon: Cpu,
    title: "The technology perspective",
    body: "We know how healthcare systems, data, and integrations work — and where they tend to break. That shapes how we design software that holds up in real use.",
  },
  {
    icon: Building,
    title: "The business perspective",
    body: "We understand the operational pressure, budgets, and people behind every workflow. Software only matters if it makes the business run better.",
  },
];

const principles = [
  {
    icon: Target,
    title: "Problem first",
    body: "We start by understanding what isn't working. The technology decision comes after.",
  },
  {
    icon: Compass,
    title: "Practical over impressive",
    body: "The right solution is often smaller and simpler than expected. We build what solves the problem.",
  },
  {
    icon: HandCoins,
    title: "Accessible by design",
    body: "Useful custom software shouldn't require an enterprise budget or an internal engineering team.",
  },
  {
    icon: Handshake,
    title: "Partners after launch",
    body: "Organizations change. We stay involved to support, maintain, and improve what we build.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "About", path: "/about" }])} />

      <PageHero
        eyebrow="About"
        title="Built around healthcare. Focused on solving problems."
        description="We're a healthcare technology partner founded by people who have built and operated healthcare software — not just written code for it."
      />

      {/* Story */}
      <Section labelledBy="story-heading">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow className="mb-4">Our story</Eyebrow>
            <h2
              id="story-heading"
              className="text-balance text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] text-ink sm:text-[2.4rem]"
            >
              Why we started {siteConfig.name}.
            </h2>
          </div>
          <div className="space-y-5 text-[17px] leading-relaxed text-muted">
            <p>
              We&rsquo;ve seen what happens when healthcare software doesn&rsquo;t fit the way an organization works.
              Staff build workarounds. Information gets re-entered in three places. Good ideas stall because custom
              software seems too expensive, too slow, or too complicated to pursue.
            </p>
            <p>
              Traditional development agencies often aren&rsquo;t built for these problems. They expect detailed
              specifications, large budgets, and buyers who already know what to build. Most healthcare
              organizations don&rsquo;t have an engineering team to translate operational problems into technical
              requirements.
            </p>
            <p className="text-ink">
              So we start where you are: with the problem. We figure out the right solution, build it around your
              existing systems, and keep improving it as your organization grows.
            </p>
            <Placeholder label="Company details">
              Add verifiable company details here — for example, when and where the company was founded and the
              healthcare technology experience behind it.
            </Placeholder>
          </div>
        </Container>
      </Section>

      {/* Philosophy */}
      <section aria-labelledby="philosophy-heading" className="px-3 sm:px-4">
        <div className="relative isolate overflow-hidden rounded-[28px] bg-navy-900 px-6 py-20 sm:py-24">
          <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10" />
          <div
            aria-hidden
            className="absolute -top-40 left-1/2 -z-10 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(53_106_230/0.4),transparent)] blur-2xl"
          />
          <Container className="max-w-4xl text-center">
            <h2
              id="philosophy-heading"
              className="inline-flex items-center gap-2 font-mono text-[11.5px] font-medium tracking-[0.14em] text-accent-300 uppercase"
            >
              <span aria-hidden className="size-1.5 rounded-[2px] bg-accent-400" />
              Our philosophy
            </h2>
            <blockquote className="mt-8">
              <p className="text-balance text-[1.6rem] leading-[1.3] font-medium tracking-[-0.02em] text-white sm:text-[2.1rem]">
                &ldquo;We believe healthcare organizations shouldn&rsquo;t have to settle for software that
                doesn&rsquo;t meet their needs. When existing solutions fall short, custom technology can bridge the
                gap.&rdquo;
              </p>
            </blockquote>
          </Container>
        </div>
      </section>

      {/* Two perspectives */}
      <Section labelledBy="perspectives-heading">
        <Container>
          <SectionHeader
            eyebrow="How we're different"
            title={<span id="perspectives-heading">We understand healthcare from both sides.</span>}
            description="Building healthcare software and running a healthcare business are different skills. Our work sits where they meet."
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {perspectives.map(({ icon: Icon, title, body }) => (
              <li key={title} className="rounded-[24px] border border-line bg-white p-8 shadow-[var(--shadow-card)]">
                <IconTile>
                  <Icon aria-hidden />
                </IconTile>
                <h3 className="mt-6 text-[19px] font-semibold tracking-[-0.015em] text-ink">{title}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Principles */}
      <Section labelledBy="principles-heading" className="border-y border-line bg-surface">
        <Container>
          <SectionHeader
            eyebrow="Principles"
            title={<span id="principles-heading">How we work with every client.</span>}
          />
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map(({ icon: Icon, title, body }) => (
              <li key={title}>
                <Icon aria-hidden className="size-5 text-brand-600" />
                <h3 className="mt-4 text-[16.5px] font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Leadership */}
      <Section labelledBy="leadership-heading">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow className="mb-4">Leadership</Eyebrow>
            <h2
              id="leadership-heading"
              className="text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] text-ink sm:text-[2.4rem]"
            >
              The people behind the work.
            </h2>
          </div>
          <div className="rounded-[24px] border border-line bg-white p-7 shadow-[var(--shadow-card)] sm:p-9">
            <div className="flex items-center gap-4">
              <div
                aria-hidden
                className="flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-navy-900 to-brand-700 font-mono text-[15px] text-white"
              >
                FN
              </div>
              <div>
                <p className="text-[18px] font-semibold text-ink">[Founder Name]</p>
                <p className="text-[14.5px] text-muted">[Founder &amp; CEO]</p>
              </div>
            </div>
            <div className="mt-6">
              <Placeholder label="Founder biography">
                Two to four sentences on the founder&rsquo;s background building and operating healthcare
                technology, the problems they&rsquo;ve solved, and why they started this company. Add a headshot and
                a LinkedIn link if desired.
              </Placeholder>
            </div>
          </div>
        </Container>
      </Section>

      <CtaSection
        title="Let's solve your next healthcare software problem."
        description="Tell us what's not working. We'll help you figure out the best way forward — no technical specification required."
        primary={{ label: "Discuss Your Project", href: "/contact" }}
        secondary={{ label: "Explore Our Services", href: "/services" }}
      />
    </>
  );
}
