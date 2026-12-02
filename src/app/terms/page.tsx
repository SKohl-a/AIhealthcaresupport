import Link from "next/link";
import { LegalPage } from "@/components/shared/legal-page";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

/*
 * DRAFT — starting template only. Replace bracketed placeholders and have this
 * reviewed before publishing. Client engagements should be governed by your
 * own master services agreement, not these website terms.
 */

export const metadata = pageMetadata({
  title: "Terms of Service",
  description: `Terms governing the use of the ${siteConfig.name} website.`,
  path: "/terms",
});

export default function TermsPage() {
  const { name, legalName, email, governingState } = siteConfig;
  return (
    <LegalPage title="Terms of Service">
      <p>
        These Terms of Service (&ldquo;Terms&rdquo;) govern your use of this website, operated by {legalName}{" "}
        (&ldquo;{name},&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;). By using the website, you agree to these
        Terms. If you do not agree, please do not use the website.
      </p>

      <h2>Use of the website</h2>
      <p>
        This website provides general information about our services. You may use it for lawful purposes only.
        You agree not to interfere with the website&rsquo;s operation, attempt to gain unauthorized access to it,
        or use it to transmit harmful code or unsolicited messages.
      </p>

      <h2>No client relationship or offer</h2>
      <p>
        Content on this website — including descriptions of services, example projects, and starting prices — is
        for general information only and is not an offer, quote, or guarantee. Submitting an inquiry does not
        create a client relationship. Any engagement will be governed by a separate written agreement signed by
        both parties.
      </p>

      <h2>Illustrative content</h2>
      <p>
        Interface mockups, diagrams, and example workflows on this website are illustrative and do not depict
        actual client systems, data, or results.
      </p>

      <h2>Information you submit</h2>
      <p>
        Please do not submit protected health information (PHI), patient data, or other sensitive personal
        information through this website. You are responsible for the information you choose to submit. Our use
        of that information is described in our <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The website and its content, including text, graphics, logos, and design, are owned by or licensed to{" "}
        {name} and are protected by intellectual property laws. You may not copy, modify, or distribute website
        content without our prior written permission, except for personal, non-commercial reference.
      </p>

      <h2>Third-party links</h2>
      <p>
        The website may contain links to third-party websites. We do not control and are not responsible for
        their content or practices.
      </p>

      <h2>Disclaimers</h2>
      <p>
        The website is provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo; without warranties of any
        kind, express or implied, including warranties of merchantability, fitness for a particular purpose, and
        non-infringement. We do not warrant that the website will be uninterrupted, error-free, or free of
        harmful components.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, {name} will not be liable for any indirect, incidental, special,
        consequential, or punitive damages, or any loss of profits, data, or goodwill, arising from your use of
        the website.
      </p>

      <h2>Governing law</h2>
      <p>
        These Terms are governed by the laws of the State of {governingState}, without regard to its
        conflict-of-law rules.
      </p>

      <h2>Changes to these Terms</h2>
      <p>
        We may update these Terms from time to time. Continued use of the website after changes take effect means
        you accept the revised Terms.
      </p>

      <h2>Contact us</h2>
      <p>
        Questions about these Terms? Email <a href={`mailto:${email}`}>{email}</a>.
      </p>
    </LegalPage>
  );
}
