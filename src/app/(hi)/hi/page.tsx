import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getAllHubHreflangMap } from "@/lib/i18n/config";
import { getCategoryBySlug } from "@/config/categories";
import { getPublishedTools } from "@/data/tools";
import { getAllGuides } from "@/data/guides";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ToolCard } from "@/components/tools/ToolCard";

const hindiCategory = getCategoryBySlug("hindi-creator-tools")!;

export const metadata = buildPageMetadata({
  title: hindiCategory.seoTitle,
  description: hindiCategory.seoDescription,
  canonicalPath: "/hi",
  locale: "hi",
  languagesOverride: getAllHubHreflangMap(siteConfig.siteUrl),
});

export default function HindiHubPage() {
  const hindiTools = getPublishedTools("hi");
  const hindiGuides = getAllGuides().filter((g) =>
    [
      "how-to-create-hindi-ai-voiceover-scripts",
      "how-to-create-ai-documentary-videos",
      "how-to-write-youtube-shorts-scripts",
    ].includes(g.slug)
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd
        data={buildWebPageJsonLd({
          name: hindiCategory.h1,
          description: hindiCategory.seoDescription,
          path: "/hi",
          inLanguage: "hi",
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "हिंदी क्रिएटर टूल्स", path: "/hi" },
        ]}
      />

      <header className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[#C9A96E]/35 bg-[#C9A96E]/10 px-3 py-1 text-xs font-semibold text-[#a68242] dark:text-[#C9A96E]">
            देवनागरी हिंदी • रोमन हिंदी • हिंग्लिश
          </span>
          <Link
            href="/"
            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-[#C9A96E]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#9CA3AF] dark:hover:text-[#F5F5F7]"
          >
            Switch to English Home
          </Link>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {hindiCategory.h1}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {hindiCategory.introParagraph}
        </p>
      </header>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          सभी प्रकाशित हिंदी और हिंग्लिश टूल्स ({hindiTools.length})
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hindiTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      <section className="mt-14 border-t border-slate-200 pt-10 dark:border-[#252B36]">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-xl font-bold text-[#0b0f19] dark:text-[#F5F5F7]">
            <BookOpen className="h-5 w-5 text-[#a68242] dark:text-[#C9A96E]" />
            संबंधित क्रिएटर गाइड्स
          </h2>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#a68242] hover:underline dark:text-[#C9A96E]"
          >
            All Guides <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {hindiGuides.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="cosmo-card cosmo-card-hover rounded-2xl p-5"
            >
              <h3 className="text-sm font-bold text-[#0b0f19] dark:text-[#F5F5F7]">
                {g.title}
              </h3>
              <p className="mt-2 text-xs text-slate-600 dark:text-[#9CA3AF]">
                {g.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
