import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui/section";
import { siteConfig } from "@/content/site";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <section className="border-b border-line bg-surface">
        <Container className="max-w-3xl pt-16 pb-12 sm:pt-20">
          <Eyebrow className="mb-4">Legal</Eyebrow>
          <h1 className="text-[2.3rem] leading-[1.1] font-semibold tracking-[-0.03em] text-ink sm:text-[2.8rem]">
            {title}
          </h1>
          <p className="mt-4 text-[14.5px] text-muted">Effective date: {siteConfig.legalEffectiveDate}</p>
        </Container>
      </section>
      <Container className="max-w-3xl py-14 sm:py-20">
        <article className="prose-legal">{children}</article>
      </Container>
    </>
  );
}
