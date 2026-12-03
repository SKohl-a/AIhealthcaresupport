import { Check, Plus } from "lucide-react";
import { CtaSection } from "@/components/shared/cta-section";
import { JsonLd } from "@/components/shared/json-ld";
import { Container, Eyebrow, Section, SectionHeader } from "@/components/ui/section";
import { doctrineCommitments, doctrineFaqs, doctrineIntro, doctrineTenets } from "@/content/company";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Our Doctrine — Care First, Software Second",
  description: `The principles ${siteConfig.name} holds itself to on every healthcare software project: people decide, technology assists, and your systems stay yours.`,
  path: "/doctrine",
});

export default function DoctrinePage() {
  return (
    <>
      <JsonLd
        data={[breadcrumbSchema([{ name: "Our Doctrine", path: "/doctrine" }]), faqSchema(doctrineFaqs)]}
      />

      {/* Hero */}
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="relative isolate overflow-hidden rounded-[28px] bg-navy-900 py-24 sm:py-32">
          <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10" />
          <div
            aria-hidden
            className="absolute -top-40 left-1/2 -z-10 h-[460px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(53_106_230/0.45),transparent)] blur-2xl"
          />
          <Container className="stagger max-w-4xl text-center">
            <Eyebrow tone="light" className="mb-6 justify-center">
              The {siteConfig.name} Doctrine
            </Eyebrow>
            <h1 className="text-balance text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.035em] text-white sm:text-[4rem]">
              Care first.{" "}
              <span className="bg-gradient-to-r from-brand-300 to-accent-300 bg-clip-text text-transparent">
                Software second.
              </span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-pretty text-[17.5px] leading-relaxed text-on-dark-muted sm:text-[19px]">
              The principles behind every system we design, integrate, and ship for healthcare organizations.
            </p>
          </Container>
        </div>
      </section>

      {/* Intro essay */}
      <Section className="pb-8 sm:pb-12">
        <Container className="max-w-3xl space-y-6 text-[18px] leading-[1.75] text-muted sm:text-[19px]">
          {doctrineIntro.map((p, i) => (
            <p key={i} className={i === doctrineIntro.length - 1 ? "text-ink" : undefined}>
              {p}
            </p>
          ))}
        </Container>
      </Section>

      {/* Tenets */}
      <Section labelledBy="tenets-heading" className="pt-12 sm:pt-16">
        <Container>
          <SectionHeader
            eyebrow="What we believe"
            title={<span id="tenets-heading">Seven principles we hold ourselves to.</span>}
          />
          <ol className="mt-14 divide-y divide-line border-y border-line">
            {doctrineTenets.map((t, i) => (
              <li key={t.title} className="grid gap-4 py-9 md:grid-cols-[5rem_1fr_1.25fr] md:gap-10">
                <span className="font-mono text-[13px] tracking-[0.12em] text-brand-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[1.35rem] leading-snug font-semibold tracking-[-0.02em] text-ink">{t.title}</h3>
                <p className="text-[16px] leading-relaxed text-muted">{t.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Commitments */}
      <section aria-labelledby="commitments-heading" className="bg-surface py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeader
            eyebrow="Our commitments"
            title={<span id="commitments-heading">What you can hold us to.</span>}
            description="Principles are easy to write. These are the specific promises that follow from them."
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {doctrineCommitments.map((c) => (
              <li
                key={c}
                className="flex gap-3 rounded-2xl border border-line bg-white p-5 text-[15.5px] leading-snug font-medium text-ink shadow-[var(--shadow-card)]"
              >
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-200">
                  <Check aria-hidden className="size-3.5" />
                </span>
                {c}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* FAQ */}
      <Section labelledBy="faq-heading">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SectionHeader eyebrow="FAQ" title={<span id="faq-heading">Frequently asked questions</span>} />
          <div className="divide-y divide-line border-y border-line">
            {doctrineFaqs.map((f) => (
              <details key={f.q} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[16.5px] font-medium text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus
                    aria-hidden
                    className="size-5 shrink-0 text-subtle transition-transform duration-200 group-open:rotate-45"
                  />
                </summary>
                <p className="pb-6 pr-10 text-[15.5px] leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      <CtaSection
        title="Ready to build software that fits how you work?"
        description="Tell us what's not working. We'll help you find the simplest way to fix it."
        primary={{ label: "Discuss Your Project", href: "/contact" }}
        secondary={{ label: "About Us", href: "/about" }}
      />
    </>
  );
}
