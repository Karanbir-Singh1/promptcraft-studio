import Link from "next/link";
import "@/app/globals.css";
import { siteConfig } from "@/config/site";
import { fontClassNames } from "@/lib/fonts";

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontClassNames}>
      <body className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center text-slate-900 dark:bg-[#0b1120] dark:text-slate-100">
        <div className="max-w-md space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            404 — Page Not Found
          </p>
          <h1 className="text-3xl font-bold tracking-tight">
            We couldn&apos;t find that page
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            The tool or guide you requested may have moved, or the URL may contain a typo. Browse all published utilities on {siteConfig.brandName}.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/"
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Go Home
            </Link>
            <Link
              href="/tools"
              className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Browse All Tools
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
