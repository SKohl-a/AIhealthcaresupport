import { Download, Mail } from "lucide-react";
import { PostCard } from "@/components/blog/post-card";
import { CtaSection } from "@/components/shared/cta-section";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section, SectionHeader } from "@/components/ui/section";
import { sortedPosts } from "@/content/blog";
import { pressFacts } from "@/content/company";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Press — Announcements & Media Kit",
  description: `Company announcements, media kit, and press contact for ${siteConfig.name}, a healthcare software development company.`,
  path: "/press",
});

const pressMailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent("Press inquiry")}`;

export default function PressPage() {
  const announcements = sortedPosts.filter((p) => p.category === "Announcements");

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Press", path: "/press" }])} />

      <PageHero
        eyebrow="Press"
        title={`${siteConfig.name} in the news.`}
        description="Company announcements, background for journalists, and brand assets. For interviews or commentary on healthcare software, workflow automation, or AI in healthcare operations, get in touch."
      >
        <ButtonLink href={pressMailto} size="lg" arrow>
          Contact Press Team
        </ButtonLink>
      </PageHero>

      {/* Announcements */}
      <Section labelledBy="announcements-heading">
        <Container>
          <SectionHeader eyebrow="Announcements" title={<span id="announcements-heading">Company news.</span>} />
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {announcements.map((post) => (
              <li key={post.slug}>
                <PostCard post={post} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Media kit */}
      <section aria-labelledby="media-kit-heading" className="border-y border-line bg-surface py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <SectionHeader eyebrow="Media kit" title={<span id="media-kit-heading">About {siteConfig.name}.</span>} />
            <div className="mt-6 space-y-4 text-[16.5px] leading-relaxed text-muted">
              <p>
                {siteConfig.name} is a healthcare software development company that builds custom applications, EHR
                integrations, workflow automation, and AI solutions for medical practices and healthcare
                organizations. The company works from the problem first — mapping how teams actually work before
                recommending technology — and builds around the systems organizations already use.
              </p>
              <p>
                Founded in 2023 and based in Denver, Colorado, {siteConfig.name} serves physician groups, specialty
                practices, healthcare service companies, and digital health startups.
              </p>
            </div>

            <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {pressFacts.map((f) => (
                <div key={f.label} className="bg-white p-5">
                  <dt className="font-mono text-[11px] font-medium tracking-[0.12em] text-subtle uppercase">
                    {f.label}
                  </dt>
                  <dd className="mt-1.5 text-[15.5px] font-medium text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-4 self-start">
            <div className="rounded-[24px] border border-line bg-white p-7 shadow-[var(--shadow-card)]">
              <h2 className="text-[1.15rem] font-semibold text-ink">Brand assets</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Our logo mark for use in coverage. Please don&rsquo;t alter its colors or proportions.
              </p>
              <div className="mt-5 flex items-center gap-4 rounded-2xl border border-line bg-surface p-4">
                {/* eslint-disable-next-line @next/next/no-img-element -- static SVG asset */}
                <img src="/icon.svg" alt={`${siteConfig.name} logo mark`} width={48} height={48} className="size-12" />
                <a
                  href="/icon.svg"
                  download={`${siteConfig.name.toLowerCase().replace(/\s+/g, "-")}-logo.svg`}
                  className="inline-flex items-center gap-2 text-[14.5px] font-medium text-brand-700 hover:text-brand-800"
                >
                  <Download aria-hidden className="size-4" />
                  Download logo (SVG)
                </a>
              </div>
            </div>

            <div className="rounded-[24px] border border-line bg-white p-7 shadow-[var(--shadow-card)]">
              <h2 className="text-[1.15rem] font-semibold text-ink">Media contact</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                We aim to respond to press inquiries within one business day.
              </p>
              <a
                href={pressMailto}
                className="mt-5 inline-flex items-center gap-2 text-[15px] font-medium text-brand-700 hover:text-brand-800"
              >
                <Mail aria-hidden className="size-4" />
                {siteConfig.email}
              </a>
            </div>
          </div>
        </Container>
      </section>

      <CtaSection
        title="Want the story behind the work?"
        description="Read the principles that guide every project we take on."
        primary={{ label: "Read Our Doctrine", href: "/doctrine" }}
        secondary={{ label: "About Us", href: "/about" }}
      />
    </>
  );
}
