import type { Metadata } from "next";
import "@/app/globals.css";
import { siteConfig } from "@/config/site";
import { fontClassNames } from "@/lib/fonts";
import { ThemeInitScript, ThemeProvider } from "@/components/layout/ThemeProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import {
  ConsentModeInitScript,
  getSerializedSearchTools,
  ShellAnalyticsAndAdScripts,
} from "@/components/layout/ShellScripts";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} — Free AI Tools for Content Creators`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Create better AI prompts, Google Flow & Veo 3.1 video scenes, YouTube scripts, thumbnail concepts, and Hindi/Hinglish content with free creator utilities.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  verification: {
    ...(siteConfig.verification.google ? { google: siteConfig.verification.google } : {}),
    ...(siteConfig.verification.bing
      ? { other: { "msvalidate.01": siteConfig.verification.bing } }
      : {}),
  },
  other: siteConfig.ads.publisherId
    ? { "google-adsense-account": siteConfig.ads.publisherId }
    : undefined,
};

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const searchTools = getSerializedSearchTools();

  return (
    <html lang="en" className={`${fontClassNames} h-full`} suppressHydrationWarning>
      <head>
        <ThemeInitScript />
        <ConsentModeInitScript />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3256696272897164"
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-full flex-col bg-white text-slate-900 dark:bg-[#0b1120] dark:text-slate-100">
        <ShellAnalyticsAndAdScripts />
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <Header searchTools={searchTools} locale="en" />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <ConsentBanner />
        </ThemeProvider>
      </body>
    </html>
  );
}
