import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { PolicyPageShell } from "@/components/layout/PolicyPageShell";

export const metadata = buildPageMetadata({
  title: "Editorial Policy",
  description: `How ${siteConfig.brandName} researches, updates, and maintains original creator guides and prompt tool specifications.`,
  canonicalPath: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  return (
    <PolicyPageShell
      title="Editorial Policy"
      subtitle={`Our commitment to accurate, practical, and honest creator documentation on ${siteConfig.brandName}.`}
      canonicalPath="/editorial-policy"
    >
      <section>
        <h2>1. Original, Practical Guidance</h2>
        <p>
          Every guide and tool workflow on {siteConfig.brandName} is written to solve real creator bottlenecks—prompt structure, camera movement vocabulary, script pacing, and Hindi/Hinglish narration clarity. We do not publish spun mass-generated SEO articles or empty placeholder pages.
        </p>
      </section>

      <section>
        <h2>2. Verification Against Official Documentation</h2>
        <p>
          Model-specific controls (such as Veo 3.1&apos;s 16:9 and 9:16 aspect ratios, 4s/6s/8s clip durations, audio cue formatting, and positive exclusion framing) are checked against official platform documentation before publication and updated when model specifications evolve.
        </p>
      </section>

      <section>
        <h2>3. Transparency &amp; Zero Fabricated Proof</h2>
        <p>
          We never fabricate user counts, testimonials, review scores, product test results, or performance promises. Planned features that require paid external APIs remain clearly gated and excluded from public navigation until verified.
        </p>
      </section>

      <section>
        <h2>4. Corrections</h2>
        <p>
          Spot an outdated parameter or wording mistake? Let us know via our{" "}
          <Link href="/contact" className="font-semibold text-indigo-600 underline dark:text-indigo-400">
            Contact Us
          </Link>{" "}
          page so we can review and update the guide promptly.
        </p>
      </section>
    </PolicyPageShell>
  );
}
