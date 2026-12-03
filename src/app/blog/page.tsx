import { PostCard } from "@/components/blog/post-card";
import { CtaSection } from "@/components/shared/cta-section";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { Container, Section } from "@/components/ui/section";
import { sortedPosts } from "@/content/blog";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Blog — Practical Guides for Healthcare Operators",
  description: `Practical writing from ${siteConfig.name} on EHR integrations, workflow automation, and building healthcare software that fits how teams work.`,
  path: "/blog",
});

export default function BlogPage() {
  const [featured, ...rest] = sortedPosts;

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Blog", path: "/blog" }])} />

      <PageHero
        eyebrow="Blog"
        title={`The ${siteConfig.name} Blog`}
        description="Practical guides on integrations, automation, and building healthcare software that fits how your team actually works."
      />

      <Section labelledBy="posts-heading" className="pt-14 sm:pt-20">
        <Container>
          <h2 id="posts-heading" className="sr-only">
            All articles
          </h2>
          {featured && <PostCard post={featured} featured />}
          {rest.length > 0 && (
            <ul className="mt-5 grid gap-5 md:grid-cols-2">
              {rest.map((post) => (
                <li key={post.slug}>
                  <PostCard post={post} />
                </li>
              ))}
            </ul>
          )}
        </Container>
      </Section>

      <CtaSection
        title="Have a problem we should write about?"
        description="Or one you'd rather we just solve? Tell us what's not working."
        primary={{ label: "Discuss Your Project", href: "/contact" }}
        secondary={{ label: "Explore Our Services", href: "/services" }}
      />
    </>
  );
}
