import Link from "next/link";
import { CATEGORIES } from "@/config/categories";
import { getPublishedTools, getToolsByCategory } from "@/data/tools";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ToolCard } from "@/components/tools/ToolCard";

export const metadata = buildPageMetadata({
  title: "All Free AI Creator Tools Directory",
  description:
    "Browse all published AI prompt generators, Google Flow & Veo 3.1 builders, script-to-video planners, YouTube utilities, and Hindi creator tools.",
  canonicalPath: "/tools",
});

export default function AllToolsPage() {
  const publishedCount = getPublishedTools().length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "All Tools", path: "/tools" },
        ]}
      />

      <header className="max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          All AI Creator Tools ({publishedCount})
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Every published utility below is live, functional, and ready to use without registration. Select a category below to jump directly to your workflow.
        </p>

        <nav aria-label="Category jump links" className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <a
              key={cat.slug}
              href={`#${cat.slug}`}
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#C9A96E]/60 hover:text-[#a68242] dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#9CA3AF] dark:hover:text-[#F5F5F7]"
            >
              {cat.shortName}
            </a>
          ))}
        </nav>
      </header>

      <div className="mt-12 space-y-14">
        {CATEGORIES.map((category) => {
          const tools = getToolsByCategory(category.slug);
          return (
            <section key={category.slug} id={category.slug} className="scroll-mt-24">
              <div className="flex flex-wrap items-end justify-between gap-2 border-b border-slate-200 pb-3 dark:border-[#252B36]">
                <div>
                  <h2 className="text-xl font-bold text-[#0b0f19] dark:text-[#F5F5F7]">
                    {category.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-[#9CA3AF]">
                    {category.description}
                  </p>
                </div>
                <Link
                  href={category.canonicalUrl}
                  className="text-xs font-semibold text-[#a68242] hover:underline dark:text-[#C9A96E]"
                >
                  Open category hub →
                </Link>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {tools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
