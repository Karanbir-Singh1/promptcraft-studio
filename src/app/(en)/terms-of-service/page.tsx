import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { PolicyPageShell } from "@/components/layout/PolicyPageShell";

export const metadata = buildPageMetadata({
  title: "Terms of Service",
  description: `Terms governing your use of ${siteConfig.brandName} creator tools, guides, and API endpoints.`,
  canonicalPath: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <PolicyPageShell
      title="Terms of Service"
      subtitle={`Please read these terms carefully before using ${siteConfig.brandName}.`}
      canonicalPath="/terms-of-service"
    >
      <section>
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing or using {siteConfig.brandName}, you agree to these Terms of Service and our{" "}
          <Link href="/acceptable-use-policy" className="font-semibold text-indigo-600 underline dark:text-indigo-400">
            Acceptable Use Policy
          </Link>
          .
        </p>
      </section>

      <section>
        <h2>2. Ownership of Inputs &amp; Outputs</h2>
        <p>
          You retain responsibility for the prompts, scripts, and reference assets you supply. Subject to applicable laws and third-party AI model terms, you may freely copy, modify, and use prompts and scripts generated on this site for personal or commercial creative projects.
        </p>
      </section>

      <section>
        <h2>3. Service Availability &amp; Rate Limits</h2>
        <p>
          We provide free creator tools with per-session and per-IP rate limits to ensure fair availability and cost sustainability. Automated scraping, credential stuffing, or attempts to bypass rate limits are prohibited.
        </p>
      </section>

      <section>
        <h2>4. No Warranty</h2>
        <p>
          Tools and educational guides are provided &ldquo;as is&rdquo; without warranties of merchantability, fitness for a particular purpose, or uninterrupted availability. Always verify factual accuracy and legal compliance before publishing generated content.
        </p>
      </section>
    </PolicyPageShell>
  );
}
