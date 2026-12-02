import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";

type CtaSectionProps = {
  title: ReactNode;
  description: ReactNode;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
};

/** Dark closing call-to-action band used at the bottom of every page. */
export function CtaSection({
  title,
  description,
  primary = { label: "Discuss Your Project", href: "/contact" },
  secondary,
}: CtaSectionProps) {
  return (
    <section aria-labelledby="cta-heading" className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="relative isolate overflow-hidden rounded-[28px] bg-navy-900 py-20 sm:py-28">
        <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10" />
        <div
          aria-hidden
          className="absolute -top-40 left-1/2 -z-10 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(53_106_230/0.45),transparent)] blur-2xl"
        />
        <div
          aria-hidden
          className="absolute -bottom-48 left-[70%] -z-10 h-[360px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(92_200_232/0.22),transparent)] blur-2xl"
        />
        <Container className="text-center">
          <h2
            id="cta-heading"
            className="mx-auto max-w-3xl text-balance text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] text-white sm:text-[2.9rem]"
          >
            {title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-[17px] leading-relaxed text-on-dark-muted">
            {description}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={primary.href} variant="light" size="lg" arrow className="w-full sm:w-auto">
              {primary.label}
            </ButtonLink>
            {secondary && (
              <ButtonLink href={secondary.href} variant="outline-light" size="lg" className="w-full sm:w-auto">
                {secondary.label}
              </ButtonLink>
            )}
          </div>
        </Container>
      </div>
    </section>
  );
}
