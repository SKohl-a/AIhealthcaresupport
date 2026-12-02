import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaSection } from "@/components/shared/cta-section";
import { JsonLd } from "@/components/shared/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Container, IconTile } from "@/components/ui/section";
import { solutions } from "@/content/solutions";
import { serviceBySlug } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Healthcare Automation & Software Solutions",
  description:
    "Solutions for common healthcare operations problems: automating administrative work, connecting systems, replacing spreadsheets, improving visibility, applying AI, and modernizing outdated software.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Solutions", path: "/solutions" }])} />

      <PageHero
        eyebrow="Solutions"
        title="Start with the problem slowing your team down."
        description="You don't need to know which technology you need. Find the problem that sounds like yours — we'll handle the rest."
      >
        <ul aria-label="Jump to a solution" className="flex flex-wrap gap-2">
          {solutions.map((s) => (
            <li key={s.slug}>
              <a
                href={`#${s.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/80 px-3.5 py-1.5 text-[13.5px] font-medium text-ink backdrop-blur transition-colors hover:border-brand-200 hover:text-brand-700"
              >
                <s.icon aria-hidden className="size-3.5 text-brand-600" />
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <section aria-label="Solutions" className="py-16 sm:py-24">
        <Container>
          <ol className="space-y-5">
            {solutions.map((s, i) => (
              <li
                key={s.slug}
                id={s.slug}
                className="overflow-hidden rounded-[24px] border border-line bg-white shadow-[var(--shadow-card)]"
              >
                <div className="grid lg:grid-cols-[1fr_1.25fr_0.95fr]">
                  {/* Title + problem */}
                  <div className="p-7 sm:p-9">
                    <div className="flex items-center gap-3">
                      <IconTile>
                        <s.icon aria-hidden />
                      </IconTile>
                      <span className="font-mono text-[12px] text-subtle">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h2 className="mt-6 text-[1.45rem] leading-tight font-semibold tracking-[-0.02em] text-ink">
                      {s.title}
                    </h2>
                    <h3 className="mt-6 font-mono text-[11.5px] font-medium tracking-[0.12em] text-subtle uppercase">
                      The problem
                    </h3>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{s.problem}</p>
                  </div>

                  {/* What we build */}
                  <div className="border-t border-line p-7 sm:p-9 lg:border-t-0 lg:border-l">
                    <h3 className="font-mono text-[11.5px] font-medium tracking-[0.12em] text-brand-700 uppercase">
                      What we can build
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {s.build.map((b) => (
                        <li key={b} className="flex gap-3 text-[15.5px] leading-relaxed text-ink">
                          <Check aria-hidden strokeWidth={2.5} className="mt-1 size-4 shrink-0 text-brand-600" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7 flex flex-wrap items-center gap-2">
                      <span className="text-[13px] text-subtle">Related:</span>
                      {s.services.map((slug) => (
                        <Link
                          key={slug}
                          href={`/services#${slug}`}
                          className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1 text-[13px] font-medium text-ink transition-colors hover:border-brand-200 hover:text-brand-700"
                        >
                          {serviceBySlug[slug].title}
                          <ArrowRight aria-hidden className="size-3" />
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Impact */}
                  <div className="relative isolate flex flex-col justify-between gap-8 overflow-hidden bg-navy-900 p-7 sm:p-9">
                    <div
                      aria-hidden
                      className="absolute -top-24 -right-24 -z-10 size-64 rounded-full bg-[radial-gradient(closest-side,rgb(53_106_230/0.45),transparent)]"
                    />
                    <div>
                      <h3 className="font-mono text-[11.5px] font-medium tracking-[0.12em] text-accent-300 uppercase">
                        Potential business impact
                      </h3>
                      <p className="mt-3 text-[16px] leading-relaxed text-on-dark">{s.impact}</p>
                    </div>
                    <ButtonLink href="/contact" variant="light" arrow className="self-start">
                      Let&rsquo;s Solve Your Problem
                    </ButtonLink>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaSection
        title="Don't see your exact problem?"
        description="These are common starting points, not a complete list. If something in your organization takes too much manual effort or your software can't support it, it's worth a conversation."
        primary={{ label: "Tell Us What You Need", href: "/contact" }}
        secondary={{ label: "View All Services", href: "/services" }}
      />
    </>
  );
}
