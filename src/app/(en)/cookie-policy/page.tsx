import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { PolicyPageShell } from "@/components/layout/PolicyPageShell";

export const metadata = buildPageMetadata({
  title: "Cookie Policy",
  description: `Cookie and local browser storage disclosure for ${siteConfig.brandName}, including Google Consent Mode v2 and EEA/UK/CH preferences.`,
  canonicalPath: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <PolicyPageShell
      title="Cookie Policy"
      subtitle={`How ${siteConfig.brandName} uses browser storage, optional analytics, and consent-managed advertising cookies.`}
      canonicalPath="/cookie-policy"
    >
      <section>
        <h2>1. Essential Local Browser Storage</h2>
        <p>
          We store light/dark theme preferences, your privacy consent choice, optional favorite tool bookmarks, and recent local prompt previews inside your browser&apos;s <code>localStorage</code>. These stay on your device and are not used for cross-site tracking.
        </p>
      </section>

      <section>
        <h2>2. Optional Analytics, Consent Mode &amp; Regional CMP</h2>
        <p>
          We implement Google Consent Mode v2 with <code>analytics_storage</code>, <code>ad_storage</code>, <code>ad_user_data</code>, and <code>ad_personalization</code> set to <strong>denied</strong> by default until you make a choice. For visitors in the EEA, UK, and Switzerland, regional advertising consent is managed through a Google-certified Consent Management Platform (IAB TCF v2.2 via Google AdSense Privacy &amp; Messaging) rather than relying solely on a custom banner.
        </p>
      </section>

      <section>
        <h2>3. Advertising Cookies (Google AdSense)</h2>
        <p>
          We use Google AdSense to serve advertisements. Google and participating third-party ad vendors may use cookies to serve personalized or non-personalized ads according to your consent status and regional privacy settings. You can opt out of personalized advertising anytime via{" "}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#a68242] underline dark:text-[#C9A96E]"
          >
            Google Ads Settings
          </a>
          .
        </p>
      </section>

      <section>
        <h2>4. Managing Your Choices</h2>
        <p>
          You can clear cookies and site storage anytime through your browser privacy controls, or write to us via{" "}
          <Link href="/contact" className="font-semibold text-[#a68242] underline dark:text-[#C9A96E]">
            Contact Us
          </Link>
          .
        </p>
      </section>
    </PolicyPageShell>
  );
}
