import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Hero } from "@/components/home/hero";
import { ArrowLink, ButtonLink } from "@/components/ui/button";
import { Container, IconTile, Section, SectionHeader, Tag } from "@/components/ui/section";
import { CtaSection } from "@/components/shared/cta-section";
import { services } from "@/content/services";
import {
  differentiators,
  pricingTiers,
  problems,
  processSteps,
  projectTypes,
  systemCategories,
} from "@/content/home";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/cn";

export const metadata = pageMetadata({
  title: `Healthcare Software Development Company | ${siteConfig.name}`,
  absoluteTitle: true,
  description:
    "Custom healthcare software, EHR integrations, workflow automation, and AI solutions for medical practices and healthcare organizations. Tell us what's not working — we'll build what does.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* ── Trust / positioning strip ─────────────────────────────── */}
      <section aria-labelledby="positioning-heading" className="border-y border-line bg-surface">
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
          <h2
            id="positioning-heading"
            className="text-balance text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.03em] text-ink sm:text-[2.2rem]"
          >
            Technology should work around your business—
            <span className="text-muted">not the other way around.</span>
          </h2>
          <div>
            <p className="text-pretty text-[16.5px] leading-relaxed text-muted">
              We understand healthcare operations, the systems you rely on, and the challenges that come with
              making them work together.
            </p>
            <ul aria-label="Systems we work around" className="mt-6 flex flex-wrap gap-2">
              {systemCategories.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[13px] text-ink shadow-[0_1px_1px_rgb(16_28_53/0.03)]"
                >
                  <Icon aria-hidden className="size-3.5 text-brand-600" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ── Problems ─────────────────────────────────────────────── */}
      <Section labelledBy="problems-heading">
        <Container>
          <SectionHeader
            eyebrow="Sound familiar?"
            title={<span id="problems-heading">Your team shouldn&rsquo;t have to work around your software.</span>}
            description="Healthcare organizations often rely on systems that don't communicate, processes that require too much manual work, and software that wasn't designed for the way they operate."
          />

          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {problems.map(({ title, body, icon: Icon }) => (
              <li
                key={title}
                className="group rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-[var(--shadow-card)] transition-[box-shadow,border-color] duration-300 sm:p-7 hover:border-line-strong hover:shadow-[var(--shadow-lift)]"
              >
                <div className="flex gap-4 sm:block">
                  <IconTile>
                    <Icon aria-hidden />
                  </IconTile>
                  <div>
                    <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.01em] text-ink sm:mt-6">{title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <ButtonLink href="/contact" size="lg" arrow>
              Let&rsquo;s Solve Your Problem
            </ButtonLink>
            <p className="text-[14.5px] text-muted">Recognize more than one? That&rsquo;s common — and usually connected.</p>
          </div>
        </Container>
      </Section>

      {/* ── Services ─────────────────────────────────────────────── */}
      <Section labelledBy="services-heading" className="bg-surface">
        <Container>
          <SectionHeader
            eyebrow="Services"
            title={<span id="services-heading">Everything you need to turn an idea into working software.</span>}
            description="From a single integration to a full healthcare software product — scoped to the problem you're solving."
          />

          <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li
                key={s.slug}
                className="group relative flex flex-col rounded-[var(--radius-card)] border border-line bg-white p-7 shadow-[var(--shadow-card)] transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-[var(--shadow-lift)]"
              >
                <div className="flex items-start justify-between">
                  <IconTile>
                    <s.icon aria-hidden />
                  </IconTile>
                  <ArrowUpRight
                    aria-hidden
                    className="size-5 text-subtle transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-600"
                  />
                </div>
                <h3 className="mt-6 text-[18px] font-semibold tracking-[-0.015em] text-ink">
                  <Link href={`/services#${s.slug}`} className="after:absolute after:inset-0 after:rounded-[inherit]">
                    {s.title}
                  </Link>
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.summary}</p>
                <ul aria-label={`${s.title} examples`} className="mt-6 flex flex-wrap gap-1.5 pt-1">
                  {s.examples.map((e) => (
                    <li key={e}>
                      <Tag>{e}</Tag>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <div className="mt-12">
            <ButtonLink href="/services" variant="secondary" size="lg" arrow>
              View All Services
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* ── How we work (dark) ───────────────────────────────────── */}
      <section aria-labelledby="process-heading" className="relative isolate overflow-hidden bg-navy-900 py-20 sm:py-28">
        <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10" />
        <div
          aria-hidden
          className="absolute -top-48 right-[-10%] -z-10 h-[480px] w-[720px] rounded-full bg-[radial-gradient(closest-side,rgb(53_106_230/0.35),transparent)] blur-2xl"
        />
        <Container>
          <SectionHeader
            tone="light"
            eyebrow="How we work"
            title={<span id="process-heading">You bring the problem. We&rsquo;ll build the solution.</span>}
            description="A straightforward process designed for busy healthcare leaders — not software engineers."
          />

          <div className="relative mt-16">
            <div
              aria-hidden
              className="absolute top-5 right-0 left-0 hidden h-px bg-gradient-to-r from-accent-400/60 via-brand-400/40 to-transparent lg:block"
            />
            <ol className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {processSteps.map((step) => (
              <li key={step.number} className="relative">
                <span className="relative inline-flex h-10 items-center rounded-lg border border-white/15 bg-navy-800 px-3 font-mono text-[13px] font-medium text-accent-300 shadow-[0_0_0_6px_var(--color-navy-900)]">
                  {step.number}
                </span>
                <h3 className="mt-6 text-[18px] font-semibold tracking-[-0.015em] text-white">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-on-dark-muted">{step.body}</p>
              </li>
            ))}
            </ol>
          </div>

          <div className="mt-16 flex flex-col items-start gap-4 border-t border-white/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-[15.5px] text-on-dark-muted">
              Start with a conversation. We&rsquo;ll recommend an approach and give you a defined scope and price
              before any work begins.
            </p>
            <ButtonLink href="/contact" variant="light" size="lg" arrow>
              Discuss Your Project
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* ── Differentiation ──────────────────────────────────────── */}
      <Section labelledBy="diff-heading">
        <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              eyebrow="Why us"
              title={<span id="diff-heading">Healthcare experience changes how software gets built.</span>}
              description="Healthcare software isn't like building another business application. Understanding the workflows, systems, security considerations, and people involved makes a difference."
            />
            <div className="mt-8">
              <ArrowLink href="/about">How we think about healthcare software</ArrowLink>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {differentiators.map(({ title, body, icon: Icon }, i) => (
              <li
                key={title}
                className={cn(
                  "rounded-[var(--radius-card)] border border-line p-7",
                  i === 0 ? "bg-gradient-to-br from-brand-50 to-white" : "bg-white",
                )}
              >
                <IconTile>
                  <Icon aria-hidden />
                </IconTile>
                <h3 className="mt-6 text-[17px] font-semibold tracking-[-0.01em] text-ink">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* ── Project types ────────────────────────────────────────── */}
      <Section labelledBy="projects-heading" className="border-y border-line bg-surface">
        <Container>
          <SectionHeader
            align="center"
            eyebrow="Example projects"
            title={<span id="projects-heading">Big or small, let&rsquo;s solve the problem.</span>}
            description="A few examples of the problems we can help you solve — from quick wins to new products."
          />

          <ul className="mx-auto mt-14 grid max-w-5xl gap-3 md:grid-cols-2">
            {projectTypes.map((p) => (
              <li key={p.text}>
                <Link
                  href={`/services#${p.service}`}
                  className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-white px-5 py-4 transition-[border-color,box-shadow] duration-200 hover:border-brand-200 hover:shadow-[var(--shadow-card)]"
                >
                  <span className="w-[7.5rem] shrink-0 font-mono text-[11px] font-medium tracking-[0.1em] text-brand-700 uppercase">
                    {p.tag}
                  </span>
                  <span className="flex-1 text-[15.5px] text-ink">{p.text}</span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 shrink-0 text-subtle transition-colors group-hover:text-brand-600"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 text-center">
            <ButtonLink href="/contact" size="lg" arrow>
              Tell Us What You Need
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* ── Engagement / pricing ─────────────────────────────────── */}
      <Section id="pricing" labelledBy="pricing-heading">
        <Container>
          <SectionHeader
            align="center"
            eyebrow="Engagement options"
            title={<span id="pricing-heading">Start with the problem. Build what you need.</span>}
            description="Not every healthcare software problem requires a six-figure development project. We offer flexible engagement models based on what you're trying to accomplish."
          />

          <ul className="mt-14 grid gap-4 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <li
                key={tier.name}
                className={cn(
                  "relative flex flex-col rounded-[24px] p-8",
                  tier.featured
                    ? "bg-navy-900 text-white shadow-[var(--shadow-float)]"
                    : "border border-line bg-white shadow-[var(--shadow-card)]",
                )}
              >
                {tier.featured && (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(120%_60%_at_100%_0%,rgb(53_106_230/0.35),transparent_60%)]"
                  />
                )}
                <div className="relative flex flex-1 flex-col">
                  <h3 className={cn("text-[17px] font-semibold", tier.featured ? "text-white" : "text-ink")}>
                    {tier.name}
                  </h3>
                  <p className={cn("mt-6 text-[13px]", tier.featured ? "text-on-dark-muted" : "text-muted")}>
                    Starting at
                  </p>
                  <p className="mt-1 flex items-baseline gap-1">
                    <span
                      className={cn(
                        "text-[2.6rem] leading-none font-semibold tracking-[-0.04em]",
                        tier.featured ? "text-white" : "text-ink",
                      )}
                    >
                      {tier.price}
                    </span>
                    {tier.cadence && (
                      <span className={cn("text-[15px]", tier.featured ? "text-on-dark-muted" : "text-muted")}>
                        {tier.cadence}
                      </span>
                    )}
                  </p>
                  <p
                    className={cn(
                      "mt-5 text-[15px] leading-relaxed",
                      tier.featured ? "text-on-dark-muted" : "text-muted",
                    )}
                  >
                    {tier.description}
                  </p>

                  <div className={cn("my-7 h-px", tier.featured ? "bg-white/10" : "bg-line")} />

                  <p
                    className={cn(
                      "font-mono text-[11px] font-medium tracking-[0.12em] uppercase",
                      tier.featured ? "text-accent-300" : "text-subtle",
                    )}
                  >
                    Typical work
                  </p>
                  <ul className="mt-4 flex-1 space-y-3">
                    {tier.examples.map((e) => (
                      <li
                        key={e}
                        className={cn(
                          "flex gap-2.5 text-[14.5px]",
                          tier.featured ? "text-on-dark" : "text-ink",
                        )}
                      >
                        <Check
                          aria-hidden
                          strokeWidth={2.5}
                          className={cn("mt-0.5 size-4 shrink-0", tier.featured ? "text-accent-400" : "text-brand-600")}
                        />
                        {e}
                      </li>
                    ))}
                  </ul>

                  <ButtonLink
                    href="/contact"
                    variant={tier.featured ? "light" : "secondary"}
                    size="lg"
                    className="mt-9 w-full"
                  >
                    Get a Project Estimate
                  </ButtonLink>
                </div>
              </li>
            ))}
          </ul>

          <p className="mx-auto mt-8 max-w-3xl text-center text-[13.5px] leading-relaxed text-muted">
            Starting prices reflect typical engagements and are not quotes. Final pricing depends on your project
            requirements, integrations, complexity, and scope. You&rsquo;ll receive a defined scope and price before
            any work begins.
          </p>
        </Container>
      </Section>

      <CtaSection
        title="What could your healthcare organization do with better software?"
        description="Tell us what's slowing your team down, what your existing software can't do, or what you've been thinking about building. We'll help you figure out the best way forward."
        primary={{ label: "Discuss Your Project", href: "/contact" }}
        secondary={{ label: "Contact Us", href: `mailto:${siteConfig.email}` }}
      />
    </>
  );
}
