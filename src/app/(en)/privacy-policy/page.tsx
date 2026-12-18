import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { PolicyPageShell } from "@/components/layout/PolicyPageShell";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.brandName}: how we handle tool inputs, uploaded images, cookies, analytics, third-party AI providers, and advertising choices.`,
  canonicalPath: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <PolicyPageShell
      title="Privacy Policy"
      subtitle={`How ${siteConfig.brandName} handles data, browser storage, AI processing, uploaded reference files, analytics, and advertising preferences.`}
      canonicalPath="/privacy-policy"
    >
      <section>
        <h2>1. Information We Process</h2>
        <ul>
          <li>
            <strong>Tool Inputs &amp; Prompts:</strong> Text entered into prompt and script tools is processed ephemerally in server memory to return your requested output. We do not maintain a user database of your generated prompts.
          </li>
          <li>
            <strong>Local Browser Storage:</strong> Theme preferences, consent choices, saved favorite tool IDs, and optional recent output previews are stored strictly in your own browser&apos;s <code>localStorage</code>. You can clear recent history inside any tool workspace or via browser settings at any time.
          </li>
          <li>
            <strong>Contact Form Submissions:</strong> When you contact us, we collect the name, email, category, subject, and message you voluntarily submit strictly to respond to your inquiry.
          </li>
          <li>
            <strong>Security &amp; Rate-Limiting Logs:</strong> Temporary IP-based counters may be processed in memory or via Upstash Redis to prevent automated API abuse and enforce rate limits.
          </li>
        </ul>
      </section>

      <section>
        <h2>2. Uploaded Reference Files (Image-to-Prompt)</h2>
        <p>
          Images uploaded to our Image-to-Prompt utility are validated in server memory (type, size up to 4 MB, and file signature) and discarded immediately after the response is returned. Uploaded images are never written to permanent disk storage or published publicly.
        </p>
      </section>

      <section>
        <h2>3. Third-Party AI Providers</h2>
        <p>
          Template mode executes entirely within our application server without calling external AI providers. When you explicitly choose AI Refinement mode (or image analysis when Gemini Vision is configured), your sanitized request is sent server-side to Google&apos;s Gemini API strictly to generate your response. Do not enter confidential, regulated, or personally identifiable third-party data into AI prompts.
        </p>
      </section>

      <section>
        <h2>4. Cookies, Analytics &amp; Advertising</h2>
        <ul>
          <li>
            <strong>Consent-Aware Analytics:</strong> When Google Analytics 4 is enabled, non-essential analytics storage remains denied by default until you opt in via our privacy banner. We never transmit user prompt text or uploaded filenames to analytics services.
          </li>
          <li>
            <strong>Advertising &amp; Google AdSense:</strong> We use Google AdSense to display advertisements on {siteConfig.brandName}. Third-party vendors, including Google, use cookies or device identifiers to serve ads based on a user&apos;s prior visits to this website or other websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads based on your visits to this site and/or other sites on the Internet, subject to your consent choices (including Google Consent Mode v2 and EEA, UK, and Switzerland CMP preferences). You may opt out of personalized advertising by visiting{" "}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-indigo-600 underline dark:text-indigo-400"
            >
              Google Ads Settings
            </a>
            , learn more in{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-indigo-600 underline dark:text-indigo-400"
            >
              How Google uses information from sites or apps that use our services
            </a>
            , or review our{" "}
            <Link href="/cookie-policy" className="font-semibold text-indigo-600 underline dark:text-indigo-400">
              Cookie Policy
            </Link>
            .
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Data Retention &amp; Your Privacy Choices</h2>
        <p>
          Rate-limit windows expire automatically within seconds to minutes. Contact submissions are retained only as long as reasonably necessary to resolve your request. To request deletion or ask privacy questions, email{" "}
          <a href={`mailto:${siteConfig.supportEmail}`} className="font-semibold text-indigo-600 underline dark:text-indigo-400">
            {siteConfig.supportEmail}
          </a>
          .
        </p>
      </section>
    </PolicyPageShell>
  );
}
