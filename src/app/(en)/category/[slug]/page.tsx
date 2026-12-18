import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getCategoryBySlug, getEnglishCategories } from "@/config/categories";
import { getToolsByCategory } from "@/data/tools";
import { getAllGuides } from "@/data/guides";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ToolCard } from "@/components/tools/ToolCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildWebPageJsonLd } from "@/lib/seo/jsonld";

interface CategoryRouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getEnglishCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: CategoryRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category || category.locale !== "en") {
    return { title: "Category Not Found", robots: { index: false, follow: false } };
  }
  return buildPageMetadata({
    title: category.seoTitle,
    description: category.seoDescription,
    canonicalPath: category.canonicalUrl,
    locale: "en",
  });
}

export default async function CategoryPage({ params }: CategoryRouteProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category || category.locale !== "en") {
    notFound();
  }

  const tools = getToolsByCategory(category.slug);
  const guides = getAllGuides().filter((g) => g.category === category.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd
        data={buildWebPageJsonLd({
          name: category.h1,
          description: category.seoDescription,
          path: category.canonicalUrl,
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "All Tools", path: "/tools" },
          { name: category.shortName, path: category.canonicalUrl },
        ]}
      />

      <header className="max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {category.h1}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {category.introParagraph}
        </p>
      </header>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Tools in {category.shortName} ({tools.length})
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {guides.length > 0 && (
        <section className="mt-14 border-t border-slate-200 pt-10 dark:border-[#252B36]">
          <h2 className="text-xl font-bold text-[#0b0f19] dark:text-[#F5F5F7]">
            Related Creator Guides
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="cosmo-card cosmo-card-hover rounded-2xl p-5"
              >
                <h3 className="text-base font-semibold text-[#0b0f19] dark:text-[#F5F5F7]">
                  {guide.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
                  {guide.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
