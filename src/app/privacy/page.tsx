import Link from "next/link";
import { LegalPage } from "@/components/shared/legal-page";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

/*
 * DRAFT — starting template only. Replace bracketed placeholders and have this
 * reviewed against your actual data practices (hosting, analytics, email tools,
 * CRM) and applicable state privacy laws before publishing.
 */

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses, and protects information submitted through this website.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  const { name, legalName, email } = siteConfig;
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This Privacy Policy explains how {legalName} (&ldquo;{name},&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;)
        collects, uses, and shares information when you visit this website or contact us through it. It applies
        only to this website — not to software we build for clients, which is governed by separate agreements.
      </p>

      <h2>Please don&rsquo;t send us patient information</h2>
      <p>
        This website and its contact form are not designed to receive protected health information (PHI) or
        other sensitive personal information. Please do not include patient names, medical details, or similar
        data in any inquiry. If we need to work with sensitive data as part of a client engagement, that work is
        governed by a separate written agreement.
      </p>

      <h2>Information we collect</h2>
      <h3>Information you provide</h3>
      <p>When you submit our project inquiry form or email us, we collect the information you choose to share, such as:</p>
      <ul>
        <li>Your name, work email address, company, and website</li>
        <li>Your organization type, project type, estimated budget, and preferred timeline</li>
        <li>Your project description and any other details you include</li>
      </ul>
      <p>
        When you apply to our Talent Network, we collect your name, email address, location, track, experience,
        availability, any profile link you provide, and the description of your work. We use it only to evaluate
        your application and match you with suitable projects.
      </p>
      <h3>Information collected automatically</h3>
      <p>
        Like most websites, our hosting provider may automatically record technical information such as your IP
        address, browser type, device information, pages visited, and referring URLs. We do not use advertising
        cookies or third-party tracking pixels on this website.
      </p>

      <h2>How we use information</h2>
      <ul>
        <li>To respond to your inquiry and discuss potential projects</li>
        <li>To prepare estimates, proposals, and related communications</li>
        <li>To operate, secure, and improve this website</li>
        <li>To comply with legal obligations and protect our rights</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>How we share information</h2>
      <p>We share information only as needed to operate our business, including with:</p>
      <ul>
        <li>
          Service providers that help us run this website and manage inquiries — for example, website hosting,
          email delivery, and customer relationship management tools
        </li>
        <li>Professional advisors, such as accountants or attorneys, under confidentiality obligations</li>
        <li>Authorities, when required by law or to protect rights, property, or safety</li>
        <li>A successor entity in connection with a merger, acquisition, or sale of assets</li>
      </ul>

      <h2>Data retention</h2>
      <p>
        We keep inquiry information for as long as needed to respond to you and for legitimate business records,
        then delete or anonymize it. Inquiries that do not become projects are deleted
        within 24 months.
      </p>

      <h2>Security</h2>
      <p>
        We use reasonable administrative, technical, and physical safeguards to protect information submitted
        through this website. No method of transmission or storage is completely secure, so we cannot guarantee
        absolute security.
      </p>

      <h2>Your choices and rights</h2>
      <p>
        You may ask us to access, correct, or delete the personal information you&rsquo;ve submitted, or to stop
        contacting you, by emailing <a href={`mailto:${email}`}>{email}</a>. Depending on where you live, you may
        have additional rights under applicable privacy laws. We will not discriminate against you for exercising
        them.
      </p>

      <h2>Children&rsquo;s privacy</h2>
      <p>
        This website is intended for business audiences and is not directed to children under 13. We do not
        knowingly collect personal information from children.
      </p>

      <h2>Third-party links</h2>
      <p>
        This website may link to other sites. We are not responsible for the privacy practices of those sites.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. When we do, we will revise the effective date above.
      </p>

      <h2>Contact us</h2>
      <p>
        Questions about this policy? Email <a href={`mailto:${email}`}>{email}</a> or use our{" "}
        <Link href="/contact">contact page</Link>.
        <br />
        {legalName} · 1550 Wewatta Street, Suite 200, Denver, CO 80202
      </p>
    </LegalPage>
  );
}
