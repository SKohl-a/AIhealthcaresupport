import Link from "next/link";
import { useId } from "react";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/cn";

/** Abstract mark: two connected nodes inside a rounded square — "systems, connected". */
export function LogoMark({ className }: { className?: string }) {
  const gradientId = `lm-${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-7", className)}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#356AE6" />
          <stop offset="1" stopColor="#5CC8E8" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="#101C35" />
      <path d="M10 21.5 L16 10.5 L22 21.5" fill="none" stroke={`url(#${gradientId})`} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="10" cy="21.5" r="2.6" fill="#fff" />
      <circle cx="22" cy="21.5" r="2.6" fill="#5CC8E8" />
      <circle cx="16" cy="10.5" r="2.6" fill="#356AE6" stroke="#fff" strokeWidth="1.2" />
    </svg>
  );
}

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5 rounded-md", className)}
      aria-label={`${siteConfig.name} — home`}
    >
      <LogoMark />
      <span
        className={cn(
          "text-[16px] font-semibold tracking-[-0.02em]",
          tone === "dark" ? "text-navy-900" : "text-white",
        )}
      >
        {siteConfig.name}
      </span>
    </Link>
  );
}
