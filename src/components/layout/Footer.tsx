import Link from "next/link";
import { Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-[#090e1a] dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand Summary */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-slate-900 dark:text-white"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <span className="text-base font-bold">{siteConfig.brandName}</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed">
              {siteConfig.tagline}. Structured AI prompt engineering, Google Flow &amp; Veo workflows, YouTube creator utilities, and Hindi/Hinglish script studios.
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {siteConfig.nonAffiliationNotice}
            </p>
          </div>

          {/* Tool Categories */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Creator Tools
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/tools" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  All Published Tools
                </Link>
              </li>
              <li>
                <Link href="/category/prompt-tools" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  AI Prompt &amp; Image Tools
                </Link>
              </li>
              <li>
                <Link href="/category/google-flow-veo-tools" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Google Flow &amp; Veo Tools
                </Link>
              </li>
              <li>
                <Link href="/category/video-production-tools" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Video Production Studio
                </Link>
              </li>
              <li>
                <Link href="/category/youtube-social-tools" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  YouTube &amp; Reels Tools
                </Link>
              </li>
              <li>
                <Link href="/hi" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Hindi &amp; Hinglish Hub (हिंदी)
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources & Guides */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Guides &amp; Workflows
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/guides" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  All Creator Guides
                </Link>
              </li>
              <li>
                <Link href="/guides/how-to-write-effective-google-flow-prompts" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Google Flow Prompting
                </Link>
              </li>
              <li>
                <Link href="/guides/veo-prompt-structure-and-examples" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Veo 3.1 Prompt Structure
                </Link>
              </li>
              <li>
                <Link href="/guides/how-to-turn-a-youtube-script-into-video-scenes" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Script to Video Scenes
                </Link>
              </li>
              <li>
                <Link href="/guides/how-to-create-hindi-ai-voiceover-scripts" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Hindi Voice-Over Scripts
                </Link>
              </li>
              <li>
                <Link href="/tools/video-script-duration-calculator" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Script Duration Calculator
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Policies (AdSense Readiness) */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Company &amp; Policies
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/editorial-policy" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Editorial Policy
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/acceptable-use-policy" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Acceptable Use Policy
                </Link>
              </li>
              <li>
                <Link href="/dmca-copyright" className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  Copyright &amp; Removal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs sm:flex-row sm:items-center dark:border-slate-800">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. Built for international English &amp; Hindi creators.
          </p>
          <p>
            Contact:{" "}
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="font-medium text-slate-700 underline underline-offset-2 dark:text-slate-300"
            >
              {siteConfig.supportEmail}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
