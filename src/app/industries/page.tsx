import { Check } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaSection } from "@/components/shared/cta-section";
import { JsonLd } from "@/components/shared/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Container, IconTile, Section, SectionHeader } from "@/components/ui/section";
import { industries } from "@/content/industries";
import { systemCategories } from "@/content/home";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Custom Software for Medical Practices & Healthcare Organizations",
  description:
    "Custom software, integrations, and automation for medical practices, multi-location groups, specialty practices, billing and RCM companies, healthcare startups, and healthcare technology companies.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Industries", path: "/industries" }])} />

      <PageHero
        eyebrow="Industries"
        title="Custom software for the way your healthcare business runs."
        description="A specialty clinic, a billing company, and a healthcare startup have very different workflows. We build around the business model, systems, and constraints of the organization in front of us."
      >
        <ButtonLink href="/contact" size="lg" arrow>
          Discuss Your Project
        </ButtonLink>
      </PageHero>

      <Section labelledBy="industries-heading">
        <Container>
          <h2 id="industries-heading" className="sr-only">
            Organizations we serve
          </h2>
          <ul className="grid gap-5 md:grid-cols-2">
            {industries.map((ind) => (
              <li
                key={ind.slug}
                id={ind.slug}
                className="flex flex-col rounded-[24px] border border-line bg-white p-7 shadow-[var(--shadow-card)] sm:p-9"
              >
                <div className="flex items-start gap-4">
                  <IconTile>
                    <ind.icon aria-hidden />
                  </IconTile>
                  <div>
                    <h3 className="text-[1.3rem] leading-tight font-semibold tracking-[-0.02em] text-ink">
                      {ind.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{ind.intro}</p>
                  </div>
                </div>

                <div className="mt-8 grid flex-1 gap-6 border-t border-line pt-7 sm:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-[11px] font-medium tracking-[0.12em] text-subtle uppercase">
                      Common challenges
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {ind.challenges.map((c) => (
                        <li key={c} className="flex gap-2.5 text-[14.5px] leading-snug text-muted">
                          <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-line-strong" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-mono text-[11px] font-medium tracking-[0.12em] text-brand-700 uppercase">
                      What we can build
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {ind.build.map((b) => (
                        <li key={b} className="flex gap-2.5 text-[14.5px] leading-snug text-ink">
                          <Check aria-hidden strokeWidth={2.5} className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}

            {/* Catch-all */}
            <li className="relative isolate flex flex-col justify-between gap-8 overflow-hidden rounded-[24px] bg-navy-900 p-7 sm:p-9">
              <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10" />
              <div>
                <h3 className="text-[1.3rem] leading-tight font-semibold tracking-[-0.02em] text-white">
                  Don&rsquo;t see your organization?
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-on-dark-muted">
                  If your business operates in or around healthcare and your software isn&rsquo;t keeping up,
                  we&rsquo;d like to hear about it.
                </p>
              </div>
              <ButtonLink href="/contact" variant="light" arrow className="self-start">
                Tell Us What You Need
              </ButtonLink>
            </li>
          </ul>
        </Container>
      </Section>

      <Section labelledBy="systems-heading" className="border-t border-line bg-surface">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeader
            eyebrow="Your existing systems"
            title={<span id="systems-heading">We build around what you already use.</span>}
            description="Most organizations don't need to replace their core systems. They need those systems to work together — and to fill the gaps they leave. We work with the platforms you rely on today."
          />
          <ul className="grid grid-cols-2 gap-3">
            {systemCategories.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 text-[14.5px] font-medium text-ink"
              >
                <Icon aria-hidden className="size-4 text-brand-600" />
                {label}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaSection
        title="Let's talk about how your organization works."
        description="Tell us about your business model, your systems, and where things get stuck. We'll help you figure out what to build."
        primary={{ label: "Discuss Your Project", href: "/contact" }}
        secondary={{ label: "Explore Solutions", href: "/solutions" }}
      />
    </>
  );
}
