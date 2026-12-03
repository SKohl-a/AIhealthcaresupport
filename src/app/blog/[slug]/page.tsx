import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PostCard, PostMeta } from "@/components/blog/post-card";
import { CtaSection } from "@/components/shared/cta-section";
import { JsonLd } from "@/components/shared/json-ld";
import { Container, Section } from "@/components/ui/section";
import { getPost, posts, sortedPosts, type PostBlock } from "@/content/blog";
import { pageMetadata } from "@/lib/metadata";
import { blogPostingSchema, breadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const meta = pageMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}` });
  return {
    ...meta,
    authors: [{ name: post.author }],
    openGraph: { ...meta.openGraph, type: "article", publishedTime: post.date, authors: [post.author] },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = sortedPosts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const initials = post.author
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          blogPostingSchema(post),
        ]}
      />

      <article>
        <header className="relative isolate overflow-hidden border-b border-line">
          <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
          <Container className="stagger max-w-3xl pt-12 pb-14 sm:pt-16 sm:pb-16">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-muted hover:text-ink"
            >
              <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-0.5" />
              All articles
            </Link>
            <PostMeta post={post} className="mt-8" />
            <h1 className="mt-4 text-balance text-[2.2rem] leading-[1.08] font-semibold tracking-[-0.035em] text-ink sm:text-[3rem]">
              {post.title}
            </h1>
            <p className="mt-5 text-pretty text-[18px] leading-relaxed text-muted">{post.excerpt}</p>
            <div className="mt-8 flex items-center gap-3">
              <span
                aria-hidden
                className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-navy-900 to-brand-700 font-mono text-[12px] text-white"
              >
                {initials}
              </span>
              <p className="text-[14.5px] font-medium text-ink">{post.author}</p>
            </div>
          </Container>
        </header>

        <Container className="max-w-3xl py-14 sm:py-20">
          <div className="prose-article">
            {post.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <Section labelledBy="related-heading" className="border-t border-line bg-surface pt-16 sm:pt-20">
          <Container>
            <h2 id="related-heading" className="text-[1.6rem] font-semibold tracking-[-0.02em] text-ink">
              Keep reading
            </h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-2">
              {related.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      <CtaSection
        title="Have a workflow that needs fixing?"
        description="Tell us what's not working. No technical specification required."
        primary={{ label: "Discuss Your Project", href: "/contact" }}
        secondary={{ label: "Read Our Doctrine", href: "/doctrine" }}
      />
    </>
  );
}

function Block({ block }: { block: PostBlock }) {
  switch (block.type) {
    case "h2":
      return <h2>{block.text}</h2>;
    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    case "quote":
      return (
        <blockquote>
          <p>{block.text}</p>
        </blockquote>
      );
    default:
      return <p>{block.text}</p>;
  }
}
