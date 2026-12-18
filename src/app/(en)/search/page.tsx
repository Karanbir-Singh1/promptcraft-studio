import Link from "next/link";
import { getPublishedTools } from "@/data/tools";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ToolCard } from "@/components/tools/ToolCard";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Search Creator Tools",
  description: "Internal search results across published creator tools.",
  canonicalPath: "/search",
  noIndex: true,
});

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();
  const all = getPublishedTools();

  const matches = query
    ? all.filter(
        (t) =>
          t.name.toLowerCase().includes(query) ||
          t.tagline.toLowerCase().includes(query) ||
          t.primaryKeyword.toLowerCase().includes(query)
      )
    : all;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Search", path: "/search" },
        ]}
      />

      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
        {query ? `Search results for "${q}"` : "Search Creator Tools"}
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        Found {matches.length} published {matches.length === 1 ? "tool" : "tools"}.
      </p>

      {matches.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            No tools matched that query. Browse our full catalog instead.
          </p>
          <Link
            href="/tools"
            className="mt-4 inline-block rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Browse All Tools
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}
