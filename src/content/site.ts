/**
 * Global site configuration.
 *
 * TODO before launch: replace every value marked PLACEHOLDER.
 * Changing `name` here updates the logo wordmark, page titles,
 * Open Graph images, schema markup, and legal pages.
 */
export const siteConfig = {
  /** PLACEHOLDER — company / brand name */
  name: "Acme Health",
  /** PLACEHOLDER — registered legal entity, used in Privacy & Terms */
  legalName: "Acme Health Software, LLC",
  /** PLACEHOLDER — production URL (also settable via NEXT_PUBLIC_SITE_URL) */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com").replace(/\/$/, ""),
  /** PLACEHOLDER — public inbox shown on the Contact page */
  email: "hello@example.com",
  /** PLACEHOLDER — governing-law state for the Terms of Service */
  governingState: "[State]",
  /** PLACEHOLDER — effective date for legal pages */
  legalEffectiveDate: "[Month Day, Year]",

  tagline: "When healthcare software can't do what you need, we build what does.",
  description:
    "Custom healthcare software development, EHR integrations, workflow automation, and AI solutions for medical practices and healthcare organizations.",
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const primaryCta = { label: "Discuss Your Project", href: "/contact" } as const;
