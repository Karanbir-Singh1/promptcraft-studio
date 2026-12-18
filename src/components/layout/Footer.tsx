"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const { dict } = useLanguage();

  return (
    <footer className="relative bg-[#f1f4f9] text-slate-600 dark:bg-[#050507] dark:text-[#9CA3AF]">
      <div className="cosmo-horizon-divider" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand Summary */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[#0b0f19] dark:text-[#F5F5F7]"
            >
              <BrandLogo size="sm" />
              <span className="text-base font-bold tracking-tight">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
              {dict.hub.subtitle}
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-500 dark:text-[#6B7280]">
              {siteConfig.nonAffiliationNotice}
            </p>
          </div>

          {/* Tool Categories */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#0b0f19] dark:text-[#C9A96E]">
              {dict.footer.creatorTools}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/tools" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  {dict.nav.allTools}
                </Link>
              </li>
              <li>
                <Link href="/category/writing-tools" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  {dict.hub.writingSectionTitle}
                </Link>
              </li>
              <li>
                <Link href="/category/language-tools" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  {dict.hub.languageSectionTitle}
                </Link>
              </li>
              <li>
                <Link href="/category/prompt-tools" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  {dict.nav.promptTools}
                </Link>
              </li>
              <li>
                <Link href="/category/google-flow-veo-tools" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  Google Flow &amp; Veo
                </Link>
              </li>
              <li>
                <Link href="/category/video-production-tools" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  {dict.nav.videoTools}
                </Link>
              </li>
              <li>
                <Link href="/category/youtube-social-tools" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  {dict.nav.youtubeTools}
                </Link>
              </li>
              <li>
                <Link href="/hi" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  हिन्दी / Hinglish
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources & Guides */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#0b0f19] dark:text-[#C9A96E]">
              {dict.footer.guidesWorkflows}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/guides" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  {dict.hub.allGuidesLink}
                </Link>
              </li>
              <li>
                <Link href="/guides/how-to-write-effective-google-flow-prompts" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  Google Flow Prompting
                </Link>
              </li>
              <li>
                <Link href="/guides/veo-prompt-structure-and-examples" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  Veo 3.1 Prompt Structure
                </Link>
              </li>
              <li>
                <Link href="/guides/how-to-turn-a-youtube-script-into-video-scenes" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  Script to Video Scenes
                </Link>
              </li>
              <li>
                <Link href="/guides/how-to-create-hindi-ai-voiceover-scripts" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  Hindi Voice-Over Scripts
                </Link>
              </li>
              <li>
                <Link href="/tools/video-script-duration-calculator" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  Script Duration Calculator
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Policies (AdSense Readiness) */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#0b0f19] dark:text-[#C9A96E]">
              {dict.footer.companyPolicies}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/editorial-policy" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  Editorial Policy
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/acceptable-use-policy" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  Acceptable Use Policy
                </Link>
              </li>
              <li>
                <Link href="/dmca-copyright" className="transition-colors hover:text-[#a68242] dark:hover:text-[#F5F5F7]">
                  Copyright &amp; DMCA
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs sm:flex-row sm:items-center dark:border-[#252B36]">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}.
          </p>
          <p>
            {dict.footer.contactLabel}{" "}
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="font-medium text-[#0b0f19] underline decoration-[#C9A96E]/60 underline-offset-4 transition-colors hover:text-[#C9A96E] dark:text-[#F5F5F7]"
            >
              {siteConfig.supportEmail}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
