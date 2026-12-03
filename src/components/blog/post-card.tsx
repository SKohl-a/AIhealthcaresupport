import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatPostDate, type Post } from "@/content/blog";
import { cn } from "@/lib/cn";

export function PostMeta({ post, className }: { post: Post; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-subtle", className)}>
      <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-brand-700 uppercase">
        {post.category}
      </span>
      <span aria-hidden>·</span>
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      <span aria-hidden>·</span>
      <span>{post.readingMinutes} min read</span>
    </p>
  );
}

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white shadow-[var(--shadow-card)] transition-[box-shadow,border-color] duration-200 hover:border-line-strong hover:shadow-[var(--shadow-lift)]",
        featured ? "p-8 sm:p-10" : "p-7",
      )}
    >
      <PostMeta post={post} />
      <h3
        className={cn(
          "mt-4 font-semibold tracking-[-0.02em] text-balance text-ink",
          featured ? "text-[1.7rem] leading-[1.15] sm:text-[2.1rem]" : "text-[1.2rem] leading-snug",
        )}
      >
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:rounded-[inherit]">
          {post.title}
        </Link>
      </h3>
      <p className={cn("mt-3 text-pretty leading-relaxed text-muted", featured ? "text-[17px]" : "text-[15px]")}>
        {post.excerpt}
      </p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[14px] font-medium text-brand-700">
        Read article
        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </article>
  );
}
