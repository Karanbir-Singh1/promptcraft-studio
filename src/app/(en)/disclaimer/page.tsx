import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { PolicyPageShell } from "@/components/layout/PolicyPageShell";

export const metadata = buildPageMetadata({
  title: "Disclaimer",
  description: `Platform disclaimers regarding third-party non-affiliation, AI output verification, and creative metrics for ${siteConfig.brandName}.`,
  canonicalPath: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <PolicyPageShell
      title="Disclaimer"
      subtitle="Important transparency notices regarding third-party trademarks, AI-generated text, and creator performance."
      canonicalPath="/disclaimer"
    >
      <section>
        <h2>1. No Official Affiliation</h2>
        <p>{siteConfig.nonAffiliationNotice}</p>
        <p>
          All product names, model designations (such as Google Flow, Veo, Gemini, Imagen, Midjourney, YouTube, and Instagram), and trademarks belong to their respective owners and are referenced solely for compatibility and educational workflow guidance.
        </p>
      </section>

      <section>
        <h2>2. No Performance or Revenue Guarantees</h2>
        <p>
          Titles, hooks, scripts, hashtags, and thumbnail prompts generated on {siteConfig.brandName} are creative aids only. We never guarantee views, watch time, subscriber growth, click-through rates (CTR), search rankings, or monetization outcomes.
        </p>
      </section>

      <section>
        <h2>3. Fact-Checking &amp; Professional Advice</h2>
        <p>
          AI-assisted scripts, stories, and documentary outlines may omit context or introduce inaccuracies. Always verify historical dates, technical specifications, legal disclosures, and medical or financial statements against primary sources before publishing.
        </p>
      </section>
    </PolicyPageShell>
  );
}
