import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui/section";

/** Hero block for inner pages. Renders the page's single H1. */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute -top-32 right-[-10%] -z-10 h-[420px] w-[620px] rounded-full bg-[radial-gradient(closest-side,rgb(53_106_230/0.12),transparent)] blur-2xl"
      />
      <div
        aria-hidden
        className="absolute top-10 left-[-12%] -z-10 h-[320px] w-[480px] rounded-full bg-[radial-gradient(closest-side,rgb(92_200_232/0.12),transparent)] blur-2xl"
      />
      <Container className="stagger pt-16 pb-16 sm:pt-24 sm:pb-20">
        <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
        <h1 className="max-w-3xl text-balance text-[2.4rem] leading-[1.05] font-semibold tracking-[-0.035em] text-ink sm:text-[3.4rem]">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-[17.5px] leading-relaxed text-muted sm:text-[19px]">
          {description}
        </p>
        {children && <div className="mt-9">{children}</div>}
      </Container>
    </section>
  );
}
