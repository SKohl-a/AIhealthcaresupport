import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/section";
import { HeroVisual } from "./hero-visual";

const assurances = [
  "No technical spec required",
  "Focused projects from $2,500",
  "Built around your existing systems",
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute -top-40 left-[-10%] -z-10 h-[520px] w-[720px] rounded-full bg-[radial-gradient(closest-side,rgb(92_200_232/0.14),transparent)] blur-2xl"
      />
      <div
        aria-hidden
        className="absolute top-20 right-[-15%] -z-10 h-[600px] w-[760px] rounded-full bg-[radial-gradient(closest-side,rgb(53_106_230/0.12),transparent)] blur-2xl"
      />

      <Container className="grid items-center gap-14 pt-12 pb-20 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10 lg:pt-24 lg:pb-28">
        <div className="stagger">
          <Eyebrow className="mb-6">Healthcare software development</Eyebrow>
          <h1 className="text-balance text-[2.55rem] leading-[1.03] font-semibold tracking-[-0.04em] text-ink sm:text-[3.4rem] lg:text-[3.3rem] xl:text-[3.6rem]">
            When healthcare software can&rsquo;t do what you need,{" "}
            <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
              we build what does.
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-pretty text-[17.5px] leading-relaxed text-muted sm:text-[19px]">
            Custom software, integrations, and automation built around the way healthcare organizations
            actually work. We turn operational challenges into practical technology solutions.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" size="lg" arrow>
              Discuss Your Project
            </ButtonLink>
            <ButtonLink href="/services" size="lg" variant="secondary">
              Explore Our Services
            </ButtonLink>
          </div>
          <ul className="mt-9 flex flex-col gap-x-6 gap-y-2.5 text-[14px] text-muted sm:flex-row sm:flex-wrap">
            {assurances.map((a) => (
              <li key={a} className="flex items-center gap-2">
                <Check aria-hidden className="size-4 text-brand-600" strokeWidth={2.5} />
                {a}
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-[620px] lg:-mr-6 lg:max-w-none xl:-mr-14">
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}
