import { Mail, Plus } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { JsonLd } from "@/components/shared/json-ld";
import { Container, Eyebrow, Section, SectionHeader } from "@/components/ui/section";
import { contactFaqs } from "@/content/contact";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Discuss Your Healthcare Software Project",
  description:
    "Tell us what you need to build — no technical specification required. Get a project estimate for custom healthcare software, EHR integrations, automation, or AI solutions.",
  path: "/contact",
});

const nextSteps = [
  { title: "We review your inquiry", body: "We read what you shared and note any questions." },
  { title: "We talk it through", body: "A conversation about your workflow, systems, and goals." },
  { title: "You get a clear proposal", body: "A recommended approach with a defined scope and price." },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([{ name: "Contact", path: "/contact" }]), faqSchema(contactFaqs)]} />

      <section className="relative isolate overflow-hidden border-b border-line">
        <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
        <div
          aria-hidden
          className="absolute -top-40 left-[-10%] -z-10 h-[520px] w-[720px] rounded-full bg-[radial-gradient(closest-side,rgb(53_106_230/0.12),transparent)] blur-2xl"
        />
        <Container className="grid gap-10 pt-14 pb-20 sm:pt-20 lg:grid-cols-[0.85fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10 lg:pb-28">
          {/* Intro */}
          <div className="stagger lg:col-start-1 lg:row-start-1 lg:pt-4">
            <Eyebrow className="mb-5">Contact</Eyebrow>
            <h1 className="text-balance text-[2.4rem] leading-[1.05] font-semibold tracking-[-0.035em] text-ink sm:text-[3.2rem]">
              Tell us what you need to build.
            </h1>
            <p className="mt-6 max-w-md text-pretty text-[17.5px] leading-relaxed text-muted">
              You don&rsquo;t need a technical specification or a perfect plan. Just tell us what you&rsquo;re
              trying to accomplish.
            </p>
          </div>

          {/* Form */}
          <div className="relative rounded-[28px] border border-line bg-white p-6 shadow-[var(--shadow-float)] sm:p-9 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            <h2 className="text-[1.25rem] font-semibold tracking-[-0.015em] text-ink">Project inquiry</h2>
            <p className="mt-1 mb-7 text-[14.5px] text-muted">All fields are required unless marked optional.</p>
            <ContactForm />
          </div>
          {/* Next steps + email */}
          <div className="lg:col-start-1 lg:row-start-2">
            <div>
              <h2 className="font-mono text-[11.5px] font-medium tracking-[0.12em] text-subtle uppercase">
                What happens next
              </h2>
              <ol className="mt-5 space-y-5">
                {nextSteps.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-line bg-white font-mono text-[12px] text-brand-700 shadow-[0_1px_2px_rgb(16_28_53/0.05)]">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-[15.5px] font-medium text-ink">{step.title}</p>
                      <p className="mt-0.5 text-[14.5px] text-muted">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-10 flex items-center gap-4 rounded-2xl border border-line bg-white/80 p-5 backdrop-blur">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-accent-400">
                <Mail aria-hidden className="size-[18px]" />
              </span>
              <div>
                <p className="text-[14.5px] font-medium text-ink">Prefer email?</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-[14.5px] font-medium text-brand-700 hover:text-brand-800"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <Section labelledBy="faq-heading">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SectionHeader
            eyebrow="FAQ"
            title={<span id="faq-heading">Questions before you reach out?</span>}
            description={
              <>
                If yours isn&rsquo;t here, include it in your inquiry or email{" "}
                <a href={`mailto:${siteConfig.email}`} className="font-medium text-brand-700 hover:text-brand-800">
                  {siteConfig.email}
                </a>
                .
              </>
            }
          />
          <div className="divide-y divide-line border-y border-line">
            {contactFaqs.map((f) => (
              <details key={f.q} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[16.5px] font-medium text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus
                    aria-hidden
                    className="size-5 shrink-0 text-subtle transition-transform duration-200 group-open:rotate-45"
                  />
                </summary>
                <p className="pb-6 pr-10 text-[15.5px] leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
