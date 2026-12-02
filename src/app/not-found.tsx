import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
      <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
        <Eyebrow className="mb-5">404</Eyebrow>
        <h1 className="text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.035em] text-ink sm:text-[3.2rem]">
          This page doesn&rsquo;t exist.
        </h1>
        <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-muted">
          The link may be broken or the page may have moved. Let&rsquo;s get you back on track.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg" arrow>
            Back to home
          </ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="secondary">
            Discuss Your Project
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
