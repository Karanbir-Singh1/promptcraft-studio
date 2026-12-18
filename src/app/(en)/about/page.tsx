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
          {siteConfig.brandName} builds structured prompt engineering utilities, multi-scene video pre-production studios, YouTube packaging helpers, and dedicated Hindi and Hinglish creator tools. Our goal is to replace vague guesswork with repeatable, transparent workflows that save real production time.
        </p>
      </section>

      <section>
        <h2>How Our Tools Work</h2>
        <p>
          We run a hybrid architecture. Every published tool works instantaneously using deterministic, rule-based templates engineered around documented model behaviors (such as Veo 3.1&apos;s cinematography framing, audio cue separation, and positive exclusion phrasing). Where server-side Gemini API credentials are enabled, creators can also select optional AI refinement.
        </p>
      </section>

      <section>
        <h2>Editorial Independence</h2>
        <p>
          {siteConfig.nonAffiliationNotice} When we publish guides or prompt builders referencing third-party tools, we state platform limitations honestly and never fabricate benchmarks, user counts, or performance guarantees.
        </p>
      </section>

      <section>
        <h2>Contact &amp; Feedback</h2>
        <p>
          Have a bug report, feature suggestion, or policy question? Visit our{" "}
          <Link href="/contact" className="font-semibold text-indigo-600 underline dark:text-indigo-400">
            Contact Us
          </Link>{" "}
          page or email{" "}
          <a href={`mailto:${siteConfig.supportEmail}`} className="font-semibold text-indigo-600 underline dark:text-indigo-400">
            {siteConfig.supportEmail}
          </a>
          .
        </p>
      </section>
    </PolicyPageShell>
  );
}
