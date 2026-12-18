import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Globe2, Languages, PenTool, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  DYNAMIC_HUB_LOCALES,
  getAllHubHreflangMap,
  isDynamicHubLocale,
  LANGUAGE_LIST,
  LANGUAGES,
  type DynamicHubLocale,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getLocalizedToolText } from "@/lib/i18n/tool-translations";
import { getToolsByCategory } from "@/data/tools";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import type { ToolDefinition } from "@/types/tool";

export const dynamicParams = false;

export async function generateStaticParams() {
  return DYNAMIC_HUB_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isDynamicHubLocale(locale)) {
    return { title: "Not Found", robots: { index: false, follow: false } };
  }
  const dict = getDictionary(locale);
  return buildPageMetadata({
    title: dict.hub.seoTitle,
    description: dict.hub.seoDescription,
    canonicalPath: `/${locale}`,
    locale,
    languagesOverride: getAllHubHreflangMap(siteConfig.siteUrl),
  });
}

function LocalizedToolCard({
  tool,
  locale,
  languageName,
  nativeName,
  openLabel,
}: {
  tool: ToolDefinition;
  locale: DynamicHubLocale;
  languageName: string;
  nativeName: string;
  openLabel: string;
}) {
  const text = getLocalizedToolText(locale, tool.id, {
    name: tool.name,
    tagline: tool.tagline,
  });
  return (
    <Link
      href={`${tool.canonicalUrl}?lang=${encodeURIComponent(languageName)}`}
      className="cosmo-card cosmo-card-hover group flex flex-col justify-between rounded-2xl p-5"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold text-[#0b0f19] transition-colors group-hover:text-[#a68242] dark:text-[#F5F5F7] dark:group-hover:text-[#C9A96E]">
            {text.name}
          </h3>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#a68242] rtl:-scale-x-100 dark:text-[#6B7280] dark:group-hover:text-[#C9A96E]" />
        </div>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
          {text.tagline}
        </p>
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-[#252B36]/80 dark:text-[#9CA3AF]">
        <span className="rounded-full border border-[#C9A96E]/30 bg-[#C9A96E]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#a68242] dark:text-[#C9A96E]">
          {nativeName}
        </span>
        <span className="transition-colors group-hover:text-[#0b0f19] dark:group-hover:text-[#F5F5F7]">
          {openLabel}
        </span>
      </div>
    </Link>
  );
}

export default async function LocalizedHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isDynamicHubLocale(locale)) {
    notFound();
  }

  const meta = LANGUAGES[locale];
  const dict = getDictionary(locale);
  const writingTools = getToolsByCategory("writing-tools");
  const languageTools = getToolsByCategory("language-tools");
  const promptTools = getToolsByCategory("prompt-tools").filter((t) =>
    [
      "chatgpt-prompt-generator",
      "gemini-prompt-generator",
      "claude-prompt-generator",
      "negative-prompt-generator",
      "prompt-template-builder",
    ].includes(t.id)
  );
  const contentTools = getToolsByCategory("youtube-social-tools").filter((t) =>
    [
      "social-media-caption-generator",
      "blog-title-generator",
      "seo-meta-description-generator",
      "keyword-idea-generator",
    ].includes(t.id)
  );

  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          name: dict.hub.h1,
          description: dict.hub.seoDescription,
          path: `/${locale}`,
          inLanguage: locale,
        })}
      />

      {/* Localized CosmooQ Hero */}
      <section className="relative overflow-hidden bg-[#050507] px-4 pt-16 pb-24 text-[#F5F5F7] sm:px-6 sm:pt-22 sm:pb-28 lg:px-8">
        <div
          aria-hidden="true"
          className="cosmo-aurora pointer-events-none absolute inset-0"
        >
          <div
            className="absolute -left-24 bottom-0 h-[85%] w-[55%]"
            style={{
              background:
                "radial-gradient(ellipse 68% 78% at 38% 92%, rgba(245, 158, 11, 0.36) 0%, rgba(201, 169, 110, 0.20) 38%, transparent 75%)",
              filter: "blur(34px)",
            }}
          />
          <div
            className="absolute -right-24 bottom-0 h-[85%] w-[55%]"
            style={{
              background:
                "radial-gradient(ellipse 68% 78% at 62% 92%, rgba(37, 99, 235, 0.42) 0%, rgba(59, 130, 246, 0.18) 40%, transparent 75%)",
              filter: "blur(34px)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#E5E7EB] backdrop-blur-md">
            <Globe2 className="h-3.5 w-3.5 text-[#C9A96E]" />
            <span>{dict.hub.badge}</span>
            <span className="text-white/30">•</span>
            <span className="text-[#C9A96E]">{meta.nativeName}</span>
          </p>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
            {dict.hub.h1}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
            {dict.hub.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/tools"
              className="cosmo-btn-primary px-6 py-3 text-sm font-semibold"
            >
              {dict.hub.browseAllCta}
              <ArrowRight className="h-4 w-4 text-[#C9A96E] rtl:rotate-180" />
            </Link>
            <Link
              href={`/tools/language-translator?lang=${encodeURIComponent(meta.englishName)}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#10141E]/80 px-5 py-3 text-sm font-medium text-[#F5F5F7] backdrop-blur-md transition-all hover:border-[#C9A96E]/55 hover:bg-[#151B26]"
            >
              {dict.hub.tryTranslatorCta}
            </Link>
          </div>
        </div>
      </section>

      <div className="cosmo-horizon-divider" />

      {/* Writing Tools (100% Localized Cards) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <PenTool className="h-5 w-5 text-[#C9A96E]" />
          <h2 className="text-2xl font-bold text-[#0b0f19] dark:text-[#F5F5F7]">
            {dict.hub.writingSectionTitle}
          </h2>
        </div>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-[#9CA3AF]">
          {dict.hub.writingSectionSubtitle}
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {writingTools.map((tool) => (
            <LocalizedToolCard
              key={tool.id}
              tool={tool}
              locale={locale}
              languageName={meta.englishName}
              nativeName={meta.nativeName}
              openLabel={dict.hub.openWorkspace}
            />
          ))}
        </div>
      </section>

      <div className="cosmo-horizon-divider" />

      {/* Language & Translation Tools (100% Localized Cards) */}
      <section className="bg-[#f1f4f9] px-4 py-14 sm:px-6 lg:px-8 dark:bg-[#0A0E17]">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-2.5">
            <Languages className="h-5 w-5 text-[#2563EB] dark:text-[#60A5FA]" />
            <h2 className="text-2xl font-bold text-[#0b0f19] dark:text-[#F5F5F7]">
              {dict.hub.languageSectionTitle}
            </h2>
          </div>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-[#9CA3AF]">
            {dict.hub.languageSectionSubtitle}
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {languageTools.map((tool) => (
              <LocalizedToolCard
                key={tool.id}
                tool={tool}
                locale={locale}
                languageName={meta.englishName}
                nativeName={meta.nativeName}
                openLabel={dict.hub.openWorkspace}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="cosmo-horizon-divider" />

      {/* AI Prompt Engineering Tools (100% Localized Cards) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-[#C9A96E]" />
          <h2 className="text-2xl font-bold text-[#0b0f19] dark:text-[#F5F5F7]">
            {dict.hub.promptSectionTitle}
          </h2>
        </div>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-[#9CA3AF]">
          {dict.hub.promptSectionSubtitle}
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {promptTools.map((tool) => (
            <LocalizedToolCard
              key={tool.id}
              tool={tool}
              locale={locale}
              languageName={meta.englishName}
              nativeName={meta.nativeName}
              openLabel={dict.hub.openWorkspace}
            />
          ))}
        </div>
      </section>

      <div className="cosmo-horizon-divider" />

      {/* Content & SEO Tools (100% Localized Cards) */}
      <section className="bg-[#f1f4f9] px-4 py-14 sm:px-6 lg:px-8 dark:bg-[#0A0E17]">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#0b0f19] dark:text-[#F5F5F7]">
            {dict.hub.contentSectionTitle}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-[#9CA3AF]">
            {dict.hub.contentSectionSubtitle}
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {contentTools.map((tool) => (
              <LocalizedToolCard
                key={tool.id}
                tool={tool}
                locale={locale}
                languageName={meta.englishName}
                nativeName={meta.nativeName}
                openLabel={dict.hub.openWorkspace}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="cosmo-horizon-divider" />

      {/* Localized Overview + Cross-Locale Hub Switcher */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="cosmo-card rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#0b0f19] dark:text-[#F5F5F7]">
            {dict.hub.whyTitle}
          </h2>
          <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
            {dict.hub.whyBody}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {LANGUAGE_LIST.map((lang) => (
              <Link
                key={lang.code}
                href={lang.hubPath}
                hrefLang={lang.code}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  lang.code === locale
                    ? "bg-[#C9A96E] text-[#050507]"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-[#C9A96E]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#9CA3AF] dark:hover:text-[#F5F5F7]"
                }`}
              >
                {lang.nativeName}
              </Link>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-[#252B36]">
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#a68242] hover:underline dark:text-[#C9A96E]"
            >
              {dict.hub.allGuidesLink} (English)
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
