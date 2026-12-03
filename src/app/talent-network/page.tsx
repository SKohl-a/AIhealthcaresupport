import { Code2, Network, Stethoscope, X } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { JsonLd } from "@/components/shared/json-ld";
import { TalentForm } from "@/components/talent/talent-form";
import { ButtonLink } from "@/components/ui/button";
import { Container, IconTile, Section, SectionHeader, Tag } from "@/components/ui/section";
import { talentNotThis, talentProcess, talentStandards, talentTracks } from "@/content/company";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Talent Network — Build Healthcare Software With Us",
  description: `Join the ${siteConfig.name} Talent Network: engineers, integration specialists, and clinical operators who build software that healthcare teams rely on.`,
  path: "/talent-network",
});

const trackIcons = [Code2, Network, Stethoscope];

export default function TalentNetworkPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Talent Network", path: "/talent-network" }])} />

      <PageHero
        eyebrow="Talent Network"
        title="Build software that healthcare teams rely on."
        description="We work with a network of engineers, integration specialists, and healthcare operators. If you do excellent work and care about the people on the other end of it, we want to hear from you."
      >
        <ButtonLink href="#apply" size="lg" arrow>
          Apply to the Network
        </ButtonLink>
      </PageHero>

      {/* Tracks */}
      <Section labelledBy="tracks-heading">
        <Container>
          <SectionHeader
            eyebrow="Three ways in"
            title={<span id="tracks-heading">Where you&rsquo;d fit.</span>}
            description="Most projects need all three. The best members are strong in one and fluent in the others."
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {talentTracks.map((t, i) => {
              const Icon = trackIcons[i];
              return (
                <li
                  key={t.title}
                  className="flex flex-col rounded-[var(--radius-card)] border border-line bg-white p-7 shadow-[var(--shadow-card)]"
                >
                  <IconTile>
                    <Icon aria-hidden />
                  </IconTile>
                  <h3 className="mt-5 text-[1.2rem] font-semibold tracking-[-0.015em] text-ink">{t.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{t.body}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {t.roles.map((r) => (
                      <Tag key={r}>{r}</Tag>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      {/* Standards */}
      <section aria-labelledby="standards-heading" className="bg-surface py-20 sm:py-28">
        <Container>
          <SectionHeader
            eyebrow="The standard"
            title={<span id="standards-heading">The bar is high — on purpose.</span>}
            description="Our clients trust us with systems their teams use every day. These are the qualities we look for in everyone we work with."
          />
          <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {talentStandards.map((s, i) => (
              <li key={s.title} className="border-t border-line-strong pt-5">
                <span className="font-mono text-[12px] tracking-[0.12em] text-brand-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-[1.1rem] font-semibold text-ink">{s.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Process + what this is not */}
      <Section labelledBy="process-heading">
        <Container className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <SectionHeader eyebrow="The process" title={<span id="process-heading">How joining works.</span>} />
            <ol className="mt-10 space-y-7">
              {talentProcess.map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-line bg-white font-mono text-[13px] text-brand-700 shadow-[0_1px_2px_rgb(16_28_53/0.05)]">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-[1.05rem] font-semibold text-ink">{step.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="self-start rounded-[24px] border border-line bg-white p-7 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="text-[1.2rem] font-semibold tracking-[-0.015em] text-ink">What this is not</h2>
            <ul className="mt-5 space-y-4">
              {talentNotThis.map((n) => (
                <li key={n} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-surface text-subtle ring-1 ring-line">
                    <X aria-hidden className="size-3" />
                  </span>
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* Apply */}
      <section id="apply" aria-labelledby="apply-heading" className="px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="relative isolate overflow-hidden rounded-[28px] bg-navy-900 py-20 sm:py-28">
          <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10" />
          <div
            aria-hidden
            className="absolute -top-40 left-1/4 -z-10 h-[420px] w-[800px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(53_106_230/0.4),transparent)] blur-2xl"
          />
          <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeader
              tone="light"
              eyebrow="Apply"
              title={<span id="apply-heading">If you&rsquo;re capable, it will be obvious.</span>}
              description="Tell us what you've built. We read every application, and we reply when there's a fit for the next step."
            />
            <div className="rounded-[24px] border border-line bg-white p-6 shadow-[var(--shadow-float)] sm:p-9">
              <TalentForm />
            </div>
          </Container>
        </div>
      </section>
    </>
  );
}
