import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-5 sm:px-8", className)}>{children}</div>;
}

export function Eyebrow({
  children,
  tone = "brand",
  className,
}: {
  children: ReactNode;
  tone?: "brand" | "light";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11.5px] font-medium tracking-[0.14em] uppercase",
        tone === "brand" ? "text-brand-700" : "text-accent-300",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn("size-1.5 rounded-[2px]", tone === "brand" ? "bg-brand-600" : "bg-accent-400")}
      />
      {children}
    </p>
  );
}

type SectionHeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  as: Heading = "h2",
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <Eyebrow tone={tone === "dark" ? "brand" : "light"} className="mb-4">
          {eyebrow}
        </Eyebrow>
      )}
      <Heading
        className={cn(
          "text-balance text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] sm:text-[2.6rem]",
          tone === "dark" ? "text-ink" : "text-white",
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "mt-5 text-pretty text-[17px] leading-relaxed",
            tone === "dark" ? "text-muted" : "text-on-dark-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function Section({
  children,
  className,
  id,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("py-20 sm:py-28", className)}>
      {children}
    </section>
  );
}

/** Small mono pill — used for tags and example chips. */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-line bg-white px-2 py-0.5 text-[12px] leading-5 text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function IconTile({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <span
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-xl [&_svg]:size-[18px]",
        tone === "light"
          ? "border border-brand-100 bg-gradient-to-b from-white to-brand-50 text-brand-700 shadow-[0_1px_2px_rgb(16_28_53/0.06)]"
          : "border border-white/10 bg-white/5 text-accent-300",
      )}
    >
      {children}
    </span>
  );
}
