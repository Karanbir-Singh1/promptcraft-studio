"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import type { ToolSearchItem } from "./CommandSearch";

export function HomeSearchBar({ tools }: { tools: ToolSearchItem[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return tools
      .filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.tagline.toLowerCase().includes(q) ||
          t.primaryKeyword.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [tools, query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (suggestions[0]) {
      router.push(suggestions[0].canonicalUrl);
    } else if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="relative mx-auto mt-8 max-w-2xl">
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <Search className="pointer-events-none absolute left-4 h-5 w-5 text-slate-400" />
        <input
          type="search"
          aria-label="Search creator tools"
          value={query}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 160)}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tools: Google Flow, Veo 3.1, Script-to-Video, Hindi Script, Thumbnails..."
          className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pr-28 pl-12 text-sm text-slate-900 shadow-sm placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        />
        <button
          type="submit"
          className="absolute right-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          Find Tool
        </button>
      </form>

      {focused && suggestions.length > 0 && (
        <ul
          aria-label="Tool suggestions"
          className="absolute right-0 left-0 z-30 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900"
        >
          {suggestions.map((tool) => (
            <li key={tool.id}>
              <Link
                href={tool.canonicalUrl}
                className="flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-indigo-50 dark:hover:bg-slate-800"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                    {tool.name}
                  </div>
                  <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {tool.tagline}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
