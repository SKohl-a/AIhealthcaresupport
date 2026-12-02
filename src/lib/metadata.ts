import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

type PageMetaInput = {
  /** Page title (the site name is appended by the root template) */
  title: string;
  description: string;
  /** Path beginning with "/" — used for canonical + og:url */
  path: string;
  /** Use the full title as-is (no template) — for the home page */
  absoluteTitle?: boolean;
};

export function pageMetadata({ title, description, path, absoluteTitle }: PageMetaInput): Metadata {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  // Page-level openGraph objects replace inherited ones, so re-attach the shared image.
  const image = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${siteConfig.name} — ${siteConfig.tagline}`,
  };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      locale: "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
