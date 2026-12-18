import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Calendar, Clock, User } from "lucide-react";
import { getAllGuides, getGuideBySlug } from "@/data/guides";
import { getToolById } from "@/data/tools";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildGuideArticleJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ToolCard } from "@/components/tools/ToolCard";
import { AdSlot } from "@/components/ads/AdSlot";
import type { ToolDefinition } from "@/types/tool";

interface GuideRouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllGuides().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: GuideRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return { title: "Guide Not Found", robots: { index: false, follow: false } };
  }
  return buildPageMetadata({
    title: guide.seoTitle,
    description: guide.seoDescription,
    canonicalPath: `/guides/${guide.slug}`,
    type: "article",
    publishedTime: guide.publishedAt,
    modifiedTime: guide.updatedAt,
  });
}

export default async function GuideArticlePage({ params }: GuideRouteProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const linkedTools = guide.linkedTools
    .map((id) => getToolById(id))
    .filter((t): t is ToolDefinition => Boolean(t && t.status === "published"));

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={buildGuideArticleJsonLd(guide)} />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.title, path: `/guides/${guide.slug}` },
        ]}
      />

      <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {guide.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {guide.excerpt}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5" />
            {guide.author.name} ({guide.author.role})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            Published {guide.publishedAt} • Updated {guide.updatedAt}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {guide.readingTimeMinutes} min read
          </span>
        </div>
      </header>

      <div className="mt-8 space-y-8">
        {guide.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-slate-700 dark:text-slate-300"
              >
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
                {section.bullets.map((b, idx) => (
                  <li key={idx}>• {b}</li>
                ))}
              </ul>
            )}
            {section.codeExample && (
              <pre className="whitespace-pre-wrap rounded-2xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100">
                {section.codeExample}
              </pre>
            )}
          </section>
        ))}

        {guide.references && guide.references.length > 0 && (
          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm dark:border-slate-800 dark:bg-slate-900/60">
            <h2 className="font-bold text-slate-900 dark:text-white">
              References &amp; Documentation Basis
            </h2>
            <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-400">
              {guide.references.map((ref) => (
                <li key={ref.label}>
                  <strong>{ref.label}:</strong> {ref.note}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <AdSlot slotId={`guide-${guide.slug}`} format="horizontal" />

      {linkedTools.length > 0 && (
        <section className="mt-12 border-t border-slate-200 pt-8 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Try the Related Tools
            </h2>
            <Link
              href="/tools"
              className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              All Tools →
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {linkedTools.map((t) => (
              <ToolCard key={t.id} tool={t} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
