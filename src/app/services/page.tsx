import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaSection } from "@/components/shared/cta-section";
import { JsonLd } from "@/components/shared/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Container, IconTile } from "@/components/ui/section";
import { serviceBySlug, services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, serviceListSchema } from "@/lib/schema";
import { cn } from "@/lib/cn";

export const metadata = pageMetadata({
  title: "Healthcare Software Development Services",
  description:
    "Custom healthcare software development, EHR integration services, workflow automation, healthcare AI development, dashboards, and product development — focused on business outcomes.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([{ name: "Services", path: "/services" }]), serviceListSchema(services)]} />

      <PageHero
        eyebrow="Services"
        title="Healthcare software development services"
        description="Custom software, integrations, automation, AI, and reporting — built around the way your organization works. Every engagement starts with the business problem, not the technology."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" size="lg" arrow>
            Discuss Your Project
          </ButtonLink>
          <ButtonLink href="/solutions" size="lg" variant="secondary">
            Browse by problem
          </ButtonLink>
        </div>
      </PageHero>

      {/* Jump navigation */}
      <nav aria-label="Services on this page" className="border-b border-line bg-white">
        <Container>
          <ul className="-mx-1 flex gap-1 overflow-x-auto py-3 [scrollbar-width:none] lg:justify-between">
            {services.map((s, i) => (
              <li key={s.slug} className="shrink-0">
                <a
                  href={`#${s.slug}`}
                  className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-[13.5px] font-medium text-muted transition-colors hover:bg-surface hover:text-ink"
                >
                  <span className="font-mono text-[11px] text-subtle">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <div className="divide-y divide-line">
        {services.map((s, i) => (
          <section
            key={s.slug}
            id={s.slug}
            aria-labelledby={`${s.slug}-title`}
            className={cn("py-20 sm:py-24", i % 2 === 1 && "bg-surface")}
          >
            <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
              {/* Left: identity */}
              <div className="lg:sticky lg:top-28 lg:self-start">
                <div className="flex items-center gap-3">
                  <IconTile>
                    <s.icon aria-hidden />
                  </IconTile>
                  <span className="font-mono text-[12px] text-subtle">
                    {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                  </span>
                </div>
                <h2
                  id={`${s.slug}-title`}
                  className="mt-6 text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] text-ink sm:text-[2.4rem]"
                >
                  {s.title}
                </h2>
                <p className="mt-4 text-pretty text-[18px] leading-relaxed text-muted">{s.headline}</p>
                <div className="mt-8">
                  <ButtonLink href="/contact" arrow>
                    Discuss Your Project
                  </ButtonLink>
                </div>
              </div>

              {/* Right: detail */}
              <div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-[var(--radius-card)] border border-line bg-white p-6">
                    <h3 className="font-mono text-[11.5px] font-medium tracking-[0.12em] text-subtle uppercase">
                      The problem
                    </h3>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-ink">{s.problem}</p>
                  </div>
                  <div className="rounded-[var(--radius-card)] border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-6">
                    <h3 className="font-mono text-[11.5px] font-medium tracking-[0.12em] text-brand-700 uppercase">
                      What we build
                    </h3>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-ink">{s.solution}</p>
                  </div>
                </div>

                <div className="mt-10 grid gap-10 md:grid-cols-2">
                  <div>
                    <h3 className="text-[16px] font-semibold text-ink">Example use cases</h3>
                    <ul className="mt-4 space-y-3">
                      {s.useCases.map((u) => (
                        <li key={u} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                          <ArrowRight aria-hidden className="mt-1 size-4 shrink-0 text-brand-500" />
                          {u}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-[16px] font-semibold text-ink">Benefits to your organization</h3>
                    <ul className="mt-4 space-y-3">
                      {s.benefits.map((b) => (
                        <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                          <Check aria-hidden strokeWidth={2.5} className="mt-1 size-4 shrink-0 text-accent-600" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-10 border-t border-line pt-6">
                  <p className="font-mono text-[11.5px] font-medium tracking-[0.12em] text-subtle uppercase">
                    Related services
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {s.related.map((slug) => (
                      <li key={slug}>
                        <Link
                          href={`#${slug}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-[13.5px] font-medium text-ink transition-colors hover:border-brand-200 hover:text-brand-700"
                        >
                          {serviceBySlug[slug].title}
                          <ArrowRight aria-hidden className="size-3.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Container>
          </section>
        ))}
      </div>

      <div className="pt-4">
        <CtaSection
          title="Not sure which service you need?"
          description="Most projects touch more than one. Tell us what you're trying to accomplish and we'll recommend the right approach."
          primary={{ label: "Tell Us What You Need", href: "/contact" }}
          secondary={{ label: "Get a Project Estimate", href: "/contact" }}
        />
      </div>
    </>
  );
}
