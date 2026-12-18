import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Clapperboard,
  Film,
  HelpCircle,
  Languages,
  PenTool,
  Sparkles,
  Video,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { getAllHubHreflangMap } from "@/lib/i18n/config";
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
  languagesOverride: getAllHubHreflangMap(siteConfig.siteUrl),
});

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles,
  PenTool,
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

      {/* 1. Cinematic CosmooQ-inspired Hero Section + 2. Prominent Tool Search */}
      <section className="relative overflow-hidden bg-[#050507] px-4 pt-20 pb-28 text-[#F5F5F7] sm:px-6 sm:pt-28 sm:pb-36 lg:px-8">
        {/* Subtle cosmic starfield */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(1px 1px at 14% 22%, rgba(255,255,255,0.55) 0, transparent 100%), radial-gradient(1px 1px at 29% 14%, rgba(201,169,110,0.55) 0, transparent 100%), radial-gradient(1px 1px at 76% 18%, rgba(147,197,253,0.55) 0, transparent 100%), radial-gradient(1px 1px at 88% 34%, rgba(255,255,255,0.45) 0, transparent 100%), radial-gradient(1px 1px at 42% 8%, rgba(255,255,255,0.35) 0, transparent 100%), radial-gradient(1px 1px at 64% 29%, rgba(255,255,255,0.35) 0, transparent 100%)",
          }}
        />

        {/* Atmospheric CosmooQ Aurora Curtains: Warm Amber/Gold Left + Electric Blue Right */}
        <div
          aria-hidden="true"
          className="cosmo-aurora pointer-events-none absolute inset-0"
        >
          {/* Left warm amber & champagne-gold vertical shafts */}
          <div
            className="absolute -left-24 bottom-0 h-[88%] w-[58%]"
            style={{
              background:
                "radial-gradient(ellipse 68% 78% at 38% 92%, rgba(245, 158, 11, 0.42) 0%, rgba(201, 169, 110, 0.24) 36%, rgba(180, 83, 9, 0.08) 62%, transparent 78%)",
              filter: "blur(34px)",
            }}
          />
          <div
            className="absolute left-[18%] top-0 h-[85%] w-[26%] opacity-55"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, rgba(201, 169, 110, 0.14) 38%, rgba(245, 158, 11, 0.32) 86%, transparent 100%)",
              filter: "blur(28px)",
            }}
          />

          {/* Right cool electric-blue vertical shafts */}
          <div
            className="absolute -right-24 bottom-0 h-[88%] w-[58%]"
            style={{
              background:
                "radial-gradient(ellipse 68% 78% at 62% 92%, rgba(37, 99, 235, 0.48) 0%, rgba(59, 130, 246, 0.22) 38%, rgba(16, 24, 40, 0.12) 64%, transparent 78%)",
              filter: "blur(34px)",
            }}
          />
          <div
            className="absolute right-[18%] top-0 h-[85%] w-[26%] opacity-55"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, rgba(37, 99, 235, 0.16) 40%, rgba(56, 189, 248, 0.30) 86%, transparent 100%)",
              filter: "blur(28px)",
            }}
          />

          {/* Center celestial horizon crest */}
          <div
            className="absolute left-1/2 bottom-4 h-44 w-[38rem] max-w-[90vw] -translate-x-1/2"
            style={{
              background:
                "radial-gradient(ellipse at 50% 85%, rgba(245, 245, 247, 0.28) 0%, rgba(201, 169, 110, 0.14) 38%, rgba(37, 99, 235, 0.14) 60%, transparent 78%)",
              filter: "blur(24px)",
            }}
          />
        </div>

        {/* Curved Planetary Horizon Arc */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-24 w-full sm:h-32"
        >
          <defs>
            <linearGradient id="cosmoHorizonRim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0" />
              <stop offset="22%" stopColor="#F59E0B" stopOpacity="0.85" />
              <stop offset="46%" stopColor="#F5F5F7" stopOpacity="0.92" />
              <stop offset="76%" stopColor="#2563EB" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="cosmoPlanetFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0A0E17" />
              <stop offset="100%" stopColor="#050507" />
            </linearGradient>
          </defs>
          <path
            d="M0,150 Q720,18 1440,150 L1440,160 L0,160 Z"
            fill="url(#cosmoPlanetFill)"
          />
          <path
            d="M0,150 Q720,18 1440,150"
            fill="none"
            stroke="url(#cosmoHorizonRim)"
            strokeWidth="2.5"
          />
        </svg>

        {/* Hero Foreground Content */}
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="cosmo-fade-up inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#E5E7EB] shadow-sm backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C9A96E]" aria-hidden="true" />
            <span>{publishedCount} Published Creator Tools</span>
            <span className="text-white/30" aria-hidden="true">•</span>
            <span className="text-[#C9A96E]">English &amp; हिंदी / Hinglish</span>
          </p>

          <h1 className="cosmo-fade-up-delay-1 mt-6 text-4xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Free AI Tools for Content Creators
          </h1>

          <p className="cosmo-fade-up-delay-2 mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
            Create better prompts, video scripts, cinematic scenes, thumbnails and YouTube content with practical AI-powered creator tools.
          </p>

          <div className="cosmo-fade-up-delay-2">
            <HomeSearchBar tools={searchTools} />
          </div>

          <div className="cosmo-fade-up-delay-2 mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/tools"
              className="cosmo-btn-primary px-6 py-3 text-sm font-semibold"
            >
              Browse All Tools
              <ArrowRight className="h-4 w-4 text-[#C9A96E]" />
            </Link>
            <Link
              href="/tools/google-flow-prompt-generator"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#10141E]/80 px-5 py-3 text-sm font-medium text-[#F5F5F7] backdrop-blur-md transition-all hover:border-[#C9A96E]/55 hover:bg-[#151B26]"
            >
              Try Google Flow Builder
            </Link>
            <Link
              href="/hi"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#10141E]/80 px-5 py-3 text-sm font-medium text-[#F5F5F7] backdrop-blur-md transition-all hover:border-[#2563EB]/60 hover:bg-[#151B26]"
            >
              हिंदी व हिंग्लिश टूल्स
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Popular Tools Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0b0f19] sm:text-3xl dark:text-[#F5F5F7]">
              Popular Creator Tools
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-[#9CA3AF]">
              High-utility prompt builders, script studios, and timing calculators ready to run right away.
            </p>
          </div>
          <Link
            href="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#a68242] transition-colors hover:underline dark:text-[#C9A96E]"
          >
            View all {publishedCount} tools <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {popularTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      <div className="cosmo-horizon-divider" />

      {/* 4. Browse Tools by Category */}
      <section className="bg-[#f1f4f9] px-4 py-16 sm:px-6 lg:px-8 dark:bg-[#0A0E17]">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#0b0f19] sm:text-3xl dark:text-[#F5F5F7]">
            Browse Tools by Category
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-[#9CA3AF]">
            Organized by creator workflow—from structured image prompting to multi-scene video and regional Hindi production.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CATEGORIES.map((cat, idx) => {
              const Icon = CATEGORY_ICONS[cat.iconName] ?? Sparkles;
              const isWarm = idx % 2 === 0;
              return (
                <Link
                  key={cat.slug}
                  href={cat.canonicalUrl}
                  className="cosmo-card cosmo-card-hover group rounded-2xl p-5"
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                      isWarm
                        ? "border-[#C9A96E]/25 bg-[#C9A96E]/10 text-[#a68242] dark:text-[#C9A96E]"
                        : "border-[#2563EB]/30 bg-[#2563EB]/12 text-[#2563EB] dark:text-[#60A5FA]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#0b0f19] transition-colors group-hover:text-[#a68242] dark:text-[#F5F5F7] dark:group-hover:text-[#C9A96E]">
                    {cat.shortName}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
                    {cat.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <div className="cosmo-horizon-divider" />

      {/* 5. Featured Google Flow & AI Video Tools */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0b0f19] sm:text-3xl dark:text-[#F5F5F7]">
              Featured Google Flow &amp; Veo 3.1 Tools
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-[#9CA3AF]">
              Cinematography-first prompt builders covering Ingredients-to-Video consistency, Start/End frames, dialogue audio layering, and positive exclusion framing.
            </p>
          </div>
          <Link
            href="/category/google-flow-veo-tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline dark:text-[#60A5FA]"
          >
            Explore Flow &amp; Veo <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {flowVeoTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      <div className="cosmo-horizon-divider" />

      {/* 6. YouTube Creator Tools */}
      <section className="bg-[#f1f4f9] px-4 py-16 sm:px-6 lg:px-8 dark:bg-[#0A0E17]">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0b0f19] sm:text-3xl dark:text-[#F5F5F7]">
                YouTube &amp; Short-Form Creator Tools
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-[#9CA3AF]">
                Draft titles, retention hooks, full scripts, Shorts beats, clean thumbnail visual prompts, and Instagram Reels.
              </p>
            </div>
            <Link
              href="/category/youtube-social-tools"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#a68242] hover:underline dark:text-[#C9A96E]"
            >
              All YouTube tools <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {youtubeTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      <div className="cosmo-horizon-divider" />

      {/* 7. Hindi & Hinglish Creator Tools */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0b0f19] sm:text-3xl dark:text-[#F5F5F7]">
              Hindi &amp; Hinglish Creator Tools (हिंदी क्रिएटर टूल्स)
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-[#9CA3AF]">
              Dedicated Devanagari Hindi, Roman Hindi, and natural Hinglish utilities for YouTube narration, Shorts, documentaries, and AI video prompts.
            </p>
          </div>
          <Link
            href="/hi"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#a68242] hover:underline dark:text-[#C9A96E]"
          >
            Open Hindi Hub (/hi) <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hindiTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      <div className="cosmo-horizon-divider" />

      {/* 8. Practical Examples Demonstrating Tool Outputs */}
      <section className="bg-[#f1f4f9] px-4 py-16 sm:px-6 lg:px-8 dark:bg-[#0A0E17]">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#0b0f19] sm:text-3xl dark:text-[#F5F5F7]">
            Practical Tool Output Examples
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-[#9CA3AF]">
            See real structured outputs produced directly by our prompt and script workspaces.
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {PRACTICAL_OUTPUT_EXAMPLES.map((ex) => (
              <div
                key={ex.toolName}
                className="cosmo-card flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <Link
                    href={ex.href}
                    className="text-sm font-bold text-[#a68242] hover:underline dark:text-[#C9A96E]"
                  >
                    {ex.toolName} →
                  </Link>
                  <p className="mt-1.5 text-xs font-medium text-slate-500 dark:text-[#9CA3AF]">
                    {ex.inputLabel}
                  </p>
                  <pre className="mt-3.5 whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs leading-relaxed text-slate-800 dark:border-[#252B36] dark:bg-[#050507] dark:text-[#E5E7EB]">
                    {ex.outputSnippet}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="cosmo-horizon-divider" />

      {/* 9. Latest Original Guides */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight text-[#0b0f19] sm:text-3xl dark:text-[#F5F5F7]">
              <BookOpen className="h-5 w-5 text-[#a68242] dark:text-[#C9A96E]" />
              Latest Practical Creator Guides
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-[#9CA3AF]">
              Step-by-step tutorials covering Veo 3.1 structure, character consistency, YouTube scripting, and Hindi voice-over writing.
            </p>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#a68242] hover:underline dark:text-[#C9A96E]"
          >
            All 15 guides <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {latestGuides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="cosmo-card cosmo-card-hover group rounded-2xl p-5"
            >
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-[#9CA3AF]">
                <span>{guide.readingTimeMinutes} min read</span>
                <span>Updated {guide.updatedAt}</span>
              </div>
              <h3 className="mt-2.5 text-base font-semibold text-[#0b0f19] transition-colors group-hover:text-[#a68242] dark:text-[#F5F5F7] dark:group-hover:text-[#C9A96E]">
                {guide.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-[#9CA3AF]">
                {guide.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <div className="cosmo-horizon-divider" />

      {/* 10. Useful Frequently Asked Questions */}
      <section className="bg-[#f1f4f9] px-4 py-16 sm:px-6 lg:px-8 dark:bg-[#0A0E17]">
        <div className="mx-auto max-w-4xl">
          <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight text-[#0b0f19] sm:text-3xl dark:text-[#F5F5F7]">
            <HelpCircle className="h-5 w-5 text-[#a68242] dark:text-[#C9A96E]" />
            Frequently Asked Questions
          </h2>
          <div className="mt-7 space-y-3">
            {HOME_FAQS.map((faq, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="cosmo-card rounded-2xl p-5"
              >
                <summary className="cursor-pointer text-sm font-semibold text-[#0b0f19] dark:text-[#F5F5F7]">
                  {faq.question}
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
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
