import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { PolicyPageShell } from "@/components/layout/PolicyPageShell";

export const metadata = buildPageMetadata({
  title: "Copyright & Content Removal Requests",
  description: `How to submit a copyright, trademark, or content removal notice to ${siteConfig.brandName}.`,
  canonicalPath: "/dmca-copyright",
});

export default function DmcaCopyrightPage() {
  return (
    <PolicyPageShell
      title="Copyright & Content Removal Requests"
      subtitle={`Respecting intellectual property and handling takedown inquiries on ${siteConfig.brandName}.`}
      canonicalPath="/dmca-copyright"
    >
      <section>
        <h2>1. Original Site Content</h2>
        <p>
          All original guides, tool interfaces, prompt templates, and documentation on {siteConfig.brandName} are created for creator education and workflow assistance.
        </p>
      </section>

      <section>
        <h2>2. Reporting Copyright or Content Issues</h2>
        <p>
          If you believe any text, example, or reference on this site infringes your copyright or trademark, please submit a written notice including:
        </p>
        <ul>
          <li>Your full name, organization (if applicable), and verifiable contact email.</li>
          <li>The exact URL(s) on {siteConfig.brandName} where the material appears.</li>
          <li>A clear description of the copyrighted work or right claimed and why removal or correction is requested.</li>
          <li>A good-faith statement confirming your authority as the rights owner or authorized representative.</li>
        </ul>
      </section>

      <section>
        <h2>3. Where to Send Notices</h2>
        <p>
          Email your notice directly to{" "}
          <a href={`mailto:${siteConfig.supportEmail}`} className="font-semibold text-indigo-600 underline dark:text-indigo-400">
            {siteConfig.supportEmail}
          </a>{" "}
          or select &ldquo;Copyright / Removal Request&rdquo; in our{" "}
          <Link href="/contact" className="font-semibold text-indigo-600 underline dark:text-indigo-400">
            Contact Form
          </Link>
          .
        </p>
      </section>
    </PolicyPageShell>
  );
}
