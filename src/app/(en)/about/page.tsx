import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { PolicyPageShell } from "@/components/layout/PolicyPageShell";

export const metadata = buildPageMetadata({
  title: `About ${siteConfig.brandName}`,
  description: `Learn about ${siteConfig.brandName}, our mission to build practical AI creator utilities, our editorial standards, and our independence.`,
  canonicalPath: "/about",
});

export default function AboutPage() {
  return (
    <PolicyPageShell
      title={`About ${siteConfig.brandName}`}
      subtitle="Practical, transparent workflows for international English and Hindi content creators."
      canonicalPath="/about"
    >
      <section>
        <h2>Our Mission</h2>
        <p>
          {siteConfig.brandName} is an independent web platform built for international content creators, writers, filmmakers, and educators working across 14 languages plus Hinglish. We focus on structured prompt engineering utilities, multi-scene video pre-production studios, YouTube packaging helpers, writing and grammar editors, and multilingual language tools designed to save real production time.
        </p>
      </section>

      <section>
        <h2>How Our Tools Are Built, Tested &amp; Maintained</h2>
        <ul>
          <li>
            <strong>Hybrid Template &amp; AI Architecture:</strong> Every published tool operates instantaneously in deterministic <strong>Template Mode</strong> using rule-based algorithms (such as Unicode script detection, phonetic transliteration, extractive summarization, and structured cinematography templates) with zero mandatory sign-up.
          </li>
          <li>
            <strong>Optional Gemini AI Refinement:</strong> When server-side Gemini API credentials are enabled, users can optionally toggle <strong>AI Refinement</strong> for deeper natural-language rewriting or neural translation. The interface always labels whether an output came from a deterministic template or from Gemini AI.
          </li>
          <li>
            <strong>Ongoing Maintenance &amp; Verification:</strong> Tools, templates, and documentation are maintained by the site founder and reviewed with automated unit and build checks whenever platform parameters or browser standards change.
          </li>
        </ul>
      </section>

      <section>
        <h2>Editorial Independence &amp; Third-Party Services</h2>
        <p>
          {siteConfig.nonAffiliationNotice} When we publish guides or prompt builders referencing third-party AI platforms, we document known limitations honestly and never fabricate user statistics, testimonials, ratings, or guaranteed results. Advertising on eligible pages is served through Google AdSense in accordance with our{" "}
          <Link href="/privacy-policy" className="font-semibold text-[#a68242] underline dark:text-[#C9A96E]">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/editorial-policy" className="font-semibold text-[#a68242] underline dark:text-[#C9A96E]">
            Editorial Policy
          </Link>
          .
        </p>
      </section>

      <section>
        <h2>Contact &amp; Feedback</h2>
        <p>
          Have a bug report, feature suggestion, or policy question? Visit our{" "}
          <Link href="/contact" className="font-semibold text-[#a68242] underline dark:text-[#C9A96E]">
            Contact Us
          </Link>{" "}
          page or email{" "}
          <a href={`mailto:${siteConfig.supportEmail}`} className="font-semibold text-[#a68242] underline dark:text-[#C9A96E]">
            {siteConfig.supportEmail}
          </a>
          .
        </p>
      </section>
    </PolicyPageShell>
  );
}
