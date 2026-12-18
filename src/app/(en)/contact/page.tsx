import { Mail, MessageSquare, ShieldAlert } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { PolicyPageShell } from "@/components/layout/PolicyPageShell";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = buildPageMetadata({
  title: `Contact ${siteConfig.brandName}`,
  description:
    "Send feedback, bug reports, tool suggestions, privacy inquiries, or copyright removal requests to our team.",
  canonicalPath: "/contact",
});

export default function ContactPage() {
  return (
    <PolicyPageShell
      title="Contact Us"
      subtitle="Reach out with tool suggestions, bug reports, privacy requests, or copyright notices."
      canonicalPath="/contact"
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Mail className="h-4 w-4 text-indigo-500" />
              Direct Email
            </div>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              You can also email our editorial and support desk directly at{" "}
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="font-semibold text-indigo-600 underline dark:text-indigo-400"
              >
                {siteConfig.supportEmail}
              </a>
              .
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <MessageSquare className="h-4 w-4 text-indigo-500" />
              Response Expectations
            </div>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              We review inquiries regularly and prioritize bug reports, accessibility feedback, and privacy or removal requests.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <ShieldAlert className="h-4 w-4 text-indigo-500" />
              Do Not Send Sensitive Secrets
            </div>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              Never submit passwords, API keys, or private payment details through the contact form.
            </p>
          </div>
        </aside>
      </div>
    </PolicyPageShell>
  );
}
