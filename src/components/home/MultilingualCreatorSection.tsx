"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe2, Search } from "lucide-react";
import { LANGUAGE_LIST } from "@/lib/i18n/config";

export interface MultilingualToolSummary {
  id: string;
  name: string;
  tagline: string;
  canonicalUrl: string;
  locale: string;
}

interface LanguageOption {
  key: string;
  nativeName: string;
  englishName: string;
  hubPath: string;
  rtl?: boolean;
}

const CREATOR_LANGUAGES: LanguageOption[] = [
  ...LANGUAGE_LIST.slice(0, 2).map((l) => ({
    key: l.code,
    nativeName: l.nativeName,
    englishName: l.englishName,
    hubPath: l.hubPath,
    rtl: l.dir === "rtl",
  })),
  {
    key: "hinglish",
    nativeName: "Hinglish",
    englishName: "Hinglish",
    hubPath: "/hi",
  },
  ...LANGUAGE_LIST.slice(2).map((l) => ({
    key: l.code,
    nativeName: l.nativeName,
    englishName: l.englishName,
    hubPath: l.hubPath,
    rtl: l.dir === "rtl",
  })),
];

export function MultilingualCreatorSection({
  hindiTools,
  multilingualTools,
}: {
  hindiTools: MultilingualToolSummary[];
  multilingualTools: MultilingualToolSummary[];
}) {
  const [selectedKey, setSelectedKey] = useState<string>("en");
  const [query, setQuery] = useState("");

  const filteredLanguages = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CREATOR_LANGUAGES;
    return CREATOR_LANGUAGES.filter(
      (l) =>
        l.nativeName.toLowerCase().includes(q) ||
        l.englishName.toLowerCase().includes(q) ||
        l.key.toLowerCase().includes(q)
    );
  }, [query]);

  const activeLang =
    CREATOR_LANGUAGES.find((l) => l.key === selectedKey) ?? CREATOR_LANGUAGES[0];

  const displayedTools =
    selectedKey === "hi" || selectedKey === "hinglish"
      ? hindiTools.slice(0, 6)
      : multilingualTools.slice(0, 6);

  const buildToolHref = (tool: MultilingualToolSummary) => {
    if (selectedKey === "hi" || selectedKey === "hinglish" || selectedKey === "en") {
      return tool.canonicalUrl;
    }
    return `${tool.canonicalUrl}?lang=${encodeURIComponent(activeLang.englishName)}`;
  };

  return (
    <section
      id="multilingual-tools"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#a68242] dark:text-[#C9A96E]">
            <Globe2 className="h-3.5 w-3.5" />
            <span>{LANGUAGE_LIST.length} Languages + Hinglish</span>
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0b0f19] sm:text-3xl dark:text-[#F5F5F7]">
            Multilingual Creator Tools
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-[#9CA3AF]">
            Select any supported language below to launch prompt builders, script writers, translators, and writing tools configured for your target audience.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9CA3AF]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Filter supported languages"
              placeholder="Filter language..."
              className="w-full rounded-full border border-slate-200 bg-white py-1.5 pr-3 pl-8 text-xs text-[#0b0f19] placeholder-slate-400 focus:border-[#C9A96E] focus:outline-none dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7]"
            />
          </div>
          <Link
            href={activeLang.hubPath === "/" ? "/category/language-tools" : activeLang.hubPath}
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#a68242] hover:underline dark:text-[#C9A96E]"
          >
            Explore {activeLang.nativeName} Hub <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Compact Native-Script Language Cards */}
      <div
        role="tablist"
        aria-label="Select creator language"
        className="mt-6 flex flex-wrap gap-2"
      >
        {filteredLanguages.map((lang) => {
          const active = lang.key === selectedKey;
          return (
            <button
              key={lang.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedKey(lang.key)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                active
                  ? "bg-[#C9A96E] text-[#050507] shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-[#C9A96E]/55 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7] dark:hover:bg-[#151B26]"
              }`}
            >
              <span className="font-semibold">{lang.nativeName}</span>
              {lang.nativeName !== lang.englishName && (
                <span
                  className={`text-[10px] ${
                    active ? "text-[#050507]/75" : "text-slate-400 dark:text-[#9CA3AF]"
                  }`}
                >
                  {lang.englishName}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Dynamic Tool Cards for Selected Language */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {displayedTools.map((tool) => (
          <Link
            key={`${selectedKey}-${tool.id}`}
            href={buildToolHref(tool)}
            className="cosmo-card cosmo-card-hover group flex flex-col justify-between rounded-2xl p-5"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-semibold text-[#0b0f19] transition-colors group-hover:text-[#a68242] dark:text-[#F5F5F7] dark:group-hover:text-[#C9A96E]">
                  {tool.name}
                </h3>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#a68242] dark:text-[#6B7280] dark:group-hover:text-[#C9A96E]" />
              </div>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
                {tool.tagline}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-[#252B36]/80 dark:text-[#9CA3AF]">
              <span className="rounded-full border border-[#C9A96E]/30 bg-[#C9A96E]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#a68242] dark:text-[#C9A96E]">
                {activeLang.nativeName}
                {activeLang.rtl ? " • RTL" : ""}
              </span>
              <span className="transition-colors group-hover:text-[#0b0f19] dark:group-hover:text-[#F5F5F7]">
                Open workspace
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
