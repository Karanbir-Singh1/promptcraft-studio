import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Clapperboard,
  Film,
  HelpCircle,
  Languages,
  Sparkles,
  Video,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { CATEGORIES } from "@/config/categories";
import {
  getFeaturedToolsByCategory,
  getPopularTools,
  getPublishedTools,
} from "@/data/tools";
import { getAllGuides } from "@/data/guides";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { ToolCard } from "@/components/tools/ToolCard";
import { HomeSearchBar } from "@/components/search/HomeSearchBar";
import { getSerializedSearchTools } from "@/components/layout/ShellScripts";

export const metadata = buildPageMetadata({
  title: `Free AI Tools for Content Creators | ${siteConfig.brandName}`,
  description:
    "Create better prompts, video scripts, cinematic scenes, thumbnails and YouTube content with practical AI-powered creator tools in English and Hindi.",
  canonicalPath: "/",
  locale: "en",
  alternateLocalePath: "/hi",
});

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles,
  Clapperboard,
  Film,
  Youtube: Video,
  Languages,
};

const PRACTICAL_OUTPUT_EXAMPLES = [
  {
    toolName: "Google Flow Prompt Generator",
    href: "/tools/google-flow-prompt-generator",
    inputLabel: "Subject: Mountain botanist in waxed jacket | Mode: Ingredients-to-Video (16:9, 8s)",
    outputSnippet:
      "Eye-level medium shot, slow dolly push-in, 50mm anamorphic. A young mountain botanist wearing an olive waxed field jacket kneels beside a mossy boulder at sunrise, brushing morning dew off an alpine flower...\nSFX: Soft rustle of waxed canvas.\nAmbient noise: High-altitude wind and distant birds.",
  },
  {
    toolName: "YouTube Thumbnail Prompt Generator",
    href: "/tools/youtube-thumbnail-prompt-generator",
    inputLabel: "Topic: Bedroom echo fix | Layout: Subject right, dark negative space left",
    outputSnippet:
      "16:9 widescreen editorial studio photograph of a classic broadcast condenser microphone on the right third, clean dark charcoal-navy negative space on the left reserved for manual typography. Crisp golden rim light, zero embedded text.",
  },
  {
    toolName: "हिंदी AI वीडियो प्रॉम्प्ट जनरेटर",
    href: "/hi/tools/video-prompt-generator",
    inputLabel: "Hindi Scene: सुबह की धुंध में घाट पर नाविक | Optional Hindi Dialogue",
    outputSnippet:
      "[English Visual Prompt | 16:9, 8s] Eye-level medium tracking shot, 35mm lens. In soft morning mist along weathered stone riverfront steps, a boatman unties a wooden rowboat...\n[Hindi Dialogue] Speaker says calmly in Hindi: \"सुबह की पहली खेप के लिए सब तैयार है।\"",
  },
];

const HOME_FAQS = [
  {
    question: "Are these AI creator tools free to use without creating an account?",
    answer:
      "Yes. All published prompt builders, script studios, duration calculators, and YouTube utilities work directly in your browser without mandatory registration.",
  },
  {
    question: "How does the Hybrid Template and Gemini AI mode work?",
    answer:
      "Every tool includes an instant deterministic Template mode that formats structured outputs at zero API cost. When server-side Gemini credentials are enabled, you can also toggle AI Refinement for richer creative rewriting.",
  },
  {
    question: "Are Google Flow and Veo tools affiliated with Google?",
    answer:
      "No. This is an independent platform. Our Google Flow and Veo 3.1 tools organize your ideas around publicly documented filmmaking prompt structures (such as 16:9 / 9:16 ratios, 4s/6s/8s durations, and Dialogue/SFX layers).",
  },
  {
    question: "Do you store my prompts or uploaded reference images?",
    answer:
      "No. Prompts are processed statelessly and uploaded images in the Image-to-Prompt tool are inspected in server memory and immediately discarded. Optional favorites and recent outputs are stored locally in your own browser.",
  },
];

export default function HomePage() {
  const searchTools = getSerializedSearchTools();
  const popularTools = getPopularTools(8);
  const flowVeoTools = getFeaturedToolsByCategory("google-flow-veo-tools", 6);
  const youtubeTools = getFeaturedToolsByCategory("youtube-social-tools", 6);
  const hindiTools = getFeaturedToolsByCategory("hindi-creator-tools", 6);
  const latestGuides = getAllGuides().slice(0, 6);
  const publishedCount = getPublishedTools().length;

  return (
    <>
      <JsonLd data={[buildOrganizationJsonLd(), buildWebSiteJsonLd()]} />

      {/* 1. Hero Section + 2. Prominent Tool Search */}
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-indigo-50/70 via-white to-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8 dark:border-slate-800/80 dark:from-indigo-950/30 dark:via-[#0b1120] dark:to-[#0b1120]">
        <div className="mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3.5 py-1 text-xs font-semibold text-indigo-700 shadow-2xs dark:border-indigo-900/60 dark:bg-slate-900 dark:text-indigo-300">
            <span>{publishedCount} Published Creator Tools</span>
            <span aria-hidden="true">•</span>
            <span>English &amp; हिंदी / Hinglish</span>
          </p>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Free AI Tools for Content Creators
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Create better prompts, video scripts, cinematic scenes, thumbnails and YouTube content with practical AI-powered creator tools.
          </p>

          <HomeSearchBar tools={searchTools} />

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
            >
              Browse All Tools
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/tools/google-flow-prompt-generator"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Try Google Flow Builder
            </Link>
            <Link
              href="/hi"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              हिंदी व हिंग्लिश टूल्स
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Popular Tools Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Popular Creator Tools
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              High-utility prompt builders, script studios, and timing calculators ready to run right away.
            </p>
          </div>
          <Link
            href="/tools"
            className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            View all {publishedCount} tools <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {popularTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* 4. Browse Tools by Category */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 px-4 py-14 sm:px-6 lg:px-8 dark:border-slate-800/80 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Browse Tools by Category
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Organized by creator workflow—from structured image prompting to multi-scene video and regional Hindi production.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.iconName] ?? Sparkles;
              return (
                <Link
                  key={cat.slug}
                  href={cat.canonicalUrl}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-indigo-700"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                    {cat.shortName}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {cat.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Featured Google Flow & AI Video Tools */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Featured Google Flow &amp; Veo 3.1 Tools
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Cinematography-first prompt builders covering Ingredients-to-Video consistency, Start/End frames, dialogue audio layering, and positive exclusion framing.
            </p>
          </div>
          <Link
            href="/category/google-flow-veo-tools"
            className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Explore Flow &amp; Veo <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {flowVeoTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* 6. YouTube Creator Tools */}
      <section className="border-t border-slate-200/80 bg-slate-50/50 px-4 py-14 sm:px-6 lg:px-8 dark:border-slate-800/80 dark:bg-slate-900/20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                YouTube &amp; Short-Form Creator Tools
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Draft titles, retention hooks, full scripts, Shorts beats, clean thumbnail visual prompts, and Instagram Reels.
              </p>
            </div>
            <Link
              href="/category/youtube-social-tools"
              className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              All YouTube tools <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {youtubeTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Hindi & Hinglish Creator Tools */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Hindi &amp; Hinglish Creator Tools (हिंदी क्रिएटर टूल्स)
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Dedicated Devanagari Hindi, Roman Hindi, and natural Hinglish utilities for YouTube narration, Shorts, documentaries, and AI video prompts.
            </p>
          </div>
          <Link
            href="/hi"
            className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Open Hindi Hub (/hi) <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hindiTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* 8. Practical Examples Demonstrating Tool Outputs */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 px-4 py-14 sm:px-6 lg:px-8 dark:border-slate-800/80 dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Practical Tool Output Examples
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            See real structured outputs produced directly by our prompt and script workspaces.
          </p>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {PRACTICAL_OUTPUT_EXAMPLES.map((ex) => (
              <div
                key={ex.toolName}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <Link
                    href={ex.href}
                    className="text-sm font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    {ex.toolName} →
                  </Link>
                  <p className="mt-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {ex.inputLabel}
                  </p>
                  <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
                    {ex.outputSnippet}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Latest Original Guides */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              Latest Practical Creator Guides
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Step-by-step tutorials covering Veo 3.1 structure, character consistency, YouTube scripting, and Hindi voice-over writing.
            </p>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            All 15 guides <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {latestGuides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-indigo-700"
            >
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>{guide.readingTimeMinutes} min read</span>
                <span>Updated {guide.updatedAt}</span>
              </div>
              <h3 className="mt-2 text-base font-semibold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                {guide.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                {guide.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 10. Useful Frequently Asked Questions */}
      <section className="border-t border-slate-200/80 bg-slate-50/70 px-4 py-14 sm:px-6 lg:px-8 dark:border-slate-800/80 dark:bg-slate-900/30">
        <div className="mx-auto max-w-4xl">
          <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            <HelpCircle className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            Frequently Asked Questions
          </h2>
          <div className="mt-6 space-y-3">
            {HOME_FAQS.map((faq, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <summary className="cursor-pointer text-sm font-semibold text-slate-900 dark:text-white">
                  {faq.question}
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
