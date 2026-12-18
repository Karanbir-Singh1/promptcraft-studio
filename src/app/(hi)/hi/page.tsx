import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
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
  alternateLocalePath: "/",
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
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
            देवनागरी हिंदी • रोमन हिंदी • हिंग्लिश
          </span>
          <Link
            href="/"
            className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 hover:border-indigo-300 dark:border-slate-700 dark:text-slate-300"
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

      <section className="mt-14 border-t border-slate-200 pt-10 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
            <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            संबंधित क्रिएटर गाइड्स
          </h2>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            All Guides <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {hindiGuides.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {g.title}
              </h3>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                {g.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
