import Link from "next/link";
import { getAllGuides } from "@/data/guides";
import { getCategoryBySlug } from "@/config/categories";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Original AI Video, Prompting & YouTube Creator Guides",
  description:
    "Practical tutorials on Google Flow prompting, Veo 3.1 cinematography, character consistency, YouTube Shorts scripting, and Hindi voice-over writing.",
  canonicalPath: "/guides",
});

export default function GuidesIndexPage() {
  const guides = getAllGuides();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ]}
      />

      <header className="max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Creator Guides &amp; Prompting Playbooks
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Original, practical tutorials written for working video creators, prompt engineers, and bilingual YouTube storytellers. Every guide includes concrete examples and links directly to matching tools.
        </p>
      </header>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((guide) => {
          const cat = getCategoryBySlug(guide.category);
          return (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                    {cat?.shortName ?? "Guide"}
                  </span>
                  <span>{guide.readingTimeMinutes} min read</span>
                </div>
                <h2 className="mt-2.5 text-lg font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                  {guide.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {guide.excerpt}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span>{guide.author.name}</span>
                <span>Updated {guide.updatedAt}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
