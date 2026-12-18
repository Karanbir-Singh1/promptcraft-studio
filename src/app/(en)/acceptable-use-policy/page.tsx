import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { PolicyPageShell } from "@/components/layout/PolicyPageShell";

export const metadata = buildPageMetadata({
  title: "Acceptable Use Policy",
  description: `Safety standards and prohibited uses for ${siteConfig.brandName} AI prompt and creator utilities.`,
  canonicalPath: "/acceptable-use-policy",
});

export default function AcceptableUsePolicyPage() {
  return (
    <PolicyPageShell
      title="Acceptable Use Policy"
      subtitle={`Standards for safe, lawful, and respectful use of ${siteConfig.brandName}.`}
      canonicalPath="/acceptable-use-policy"
    >
      <section>
        <h2>Prohibited Content &amp; Conduct</h2>
        <ul>
          <li>Generating prompts intended to create non-consensual intimate imagery, deepfakes, or deceptive impersonations of real individuals.</li>
          <li>Producing scams, phishing scripts, fraudulent emergencies, or misleading medical/financial impersonation material.</li>
          <li>Uploading reference images to Image-to-Prompt without owning the image or holding explicit permission from the rightsholder.</li>
          <li>Submitting abusive, violent, exploitative, or illegal content requests.</li>
          <li>Automating bulk API calls, bypassing rate limits, or probing server infrastructure outside documented interfaces.</li>
        </ul>
      </section>

      <section>
        <h2>Automated Safeguards</h2>
        <p>
          Our API endpoints enforce input validation, file-signature verification, size caps, rate limiting, and safety keyword checks. Violations may be blocked automatically with HTTP 422 or 429 responses.
        </p>
      </section>
    </PolicyPageShell>
  );
}
