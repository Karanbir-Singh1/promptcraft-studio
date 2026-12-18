"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import type { CategorySlug, Locale } from "@/types/tool";
import { trackCreatorEvent } from "@/lib/analytics/events";

export interface ToolSearchItem {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  canonicalUrl: string;
  category: CategorySlug;
  locale: Locale;
  primaryKeyword: string;
}

interface CommandSearchProps {
  tools: ToolSearchItem[];
  isOpen: boolean;
  onClose: () => void;
  locale?: Locale;
}

const CATEGORY_FILTERS: Array<{ value: "all" | CategorySlug; label: string }> = [
  { value: "all", label: "All" },
  { value: "prompt-tools", label: "Prompt" },
  { value: "google-flow-veo-tools", label: "Flow & Veo" },
  { value: "video-production-tools", label: "Video" },
  { value: "youtube-social-tools", label: "YouTube" },
  { value: "hindi-creator-tools", label: "Hindi / Hinglish" },
];

export function CommandSearch({
  tools,
  isOpen,
  onClose,
  locale = "en",
}: CommandSearchProps) {
  if (!isOpen) return null;
  return (
    <CommandSearchDialog
      tools={tools}
      onClose={onClose}
      locale={locale}
    />
  );
}

function CommandSearchDialog({
  tools,
  onClose,
  locale = "en",
}: Omit<CommandSearchProps, "isOpen">) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | CategorySlug>("all");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools
      .filter((t) => (category === "all" ? true : t.category === category))
      .filter((t) => {
        if (!q) return true;
        return (
          t.name.toLowerCase().includes(q) ||
          t.tagline.toLowerCase().includes(q) ||
          t.primaryKeyword.toLowerCase().includes(q)
        );
      })
      .slice(0, 12);
  }, [tools, query, category]);

  const navigateTo = (tool: ToolSearchItem) => {
    trackCreatorEvent("tool_search", {
      target_tool: tool.id,
      category: tool.category,
      search_term_length: query.trim().length,
    });
    onClose();
    router.push(tool.canonicalUrl);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev + 1) % filtered.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      navigateTo(filtered[activeIndex]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 px-4 pt-16 backdrop-blur-xs sm:pt-24"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={locale === "hi" ? "टूल खोजें" : "Search creator tools"}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-5 w-5 shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder={
              locale === "hi"
                ? "टूल खोजें (जैसे Veo, YouTube, हिंदी स्क्रिप्ट)..."
                : "Search tools (e.g., Google Flow, Veo, YouTube Shorts, Hindi script)..."
            }
            className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none dark:text-slate-100"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 border-b border-slate-200 bg-slate-50/70 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950/50">
          {CATEGORY_FILTERS.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => {
                setCategory(cat.value);
                setActiveIndex(0);
              }}
              className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                category === cat.value
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <ul className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80 custom-scrollbar">
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No matching published tools found. Try a broader term or switch category.
            </li>
          ) : (
            filtered.map((tool, index) => (
              <li key={tool.id}>
                <button
                  type="button"
                  onClick={() => navigateTo(tool)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                    index === activeIndex
                      ? "bg-indigo-50/90 dark:bg-indigo-950/50"
                      : "hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                        {tool.name}
                      </span>
                      {tool.locale === "hi" && (
                        <span className="rounded bg-violet-100 px-1.5 py-0.5 text-[10px] font-semibold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                          HI
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                      {tool.tagline}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                </button>
              </li>
            ))
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
          <span>Use ↑ ↓ to navigate, Enter to open, Esc to close</span>
          <span>{filtered.length} shown</span>
        </div>
      </div>
    </div>
  );
}
