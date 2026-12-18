"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Check, ChevronDown, Globe, Search } from "lucide-react";
import {
  LANGUAGE_LIST,
  LANGUAGES,
  SUPPORTED_LOCALES,
  type AppLocale,
} from "@/lib/i18n/config";
import { useLanguage } from "./LanguageProvider";

const HUB_PATHS = new Set<string>([
  "/",
  ...SUPPORTED_LOCALES.filter((c) => c !== "en").map((c) => `/${c}`),
]);

export function LanguageSelector() {
  const { locale, meta, dict, setLocale } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => searchRef.current?.focus(), 20);
    const onOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LANGUAGE_LIST;
    return LANGUAGE_LIST.filter(
      (lang) =>
        lang.nativeName.toLowerCase().includes(q) ||
        lang.englishName.toLowerCase().includes(q) ||
        lang.code.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSelect = (nextLocale: AppLocale) => {
    setLocale(nextLocale);
    setOpen(false);
    setQuery("");

    // If user is on homepage or any locale hub, navigate directly to the selected locale hub.
    // If on a tool, guide, category, or policy page, keep them on the current page while updating language & RTL.
    if (HUB_PATHS.has(pathname)) {
      const targetHub = LANGUAGES[nextLocale].hubPath;
      if (targetHub !== pathname) {
        router.push(targetHub);
      }
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={dict.nav.selectLanguage}
        className="flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:border-[#a68242]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] dark:border-[#252B36] dark:bg-[#10141E]/90 dark:text-[#F5F5F7] dark:hover:border-[#C9A96E]/55"
      >
        <Globe className="h-3.5 w-3.5 shrink-0 text-[#a68242] dark:text-[#C9A96E]" />
        <span className="hidden max-w-[5.5rem] truncate sm:inline">{meta.nativeName}</span>
        <ChevronDown
          className={`h-3 w-3 shrink-0 opacity-60 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={dict.nav.selectLanguage}
          className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white/98 shadow-2xl backdrop-blur-xl rtl:right-auto rtl:left-0 dark:border-[#252B36] dark:bg-[#10141E]/98"
        >
          <div className="flex items-center gap-2 border-b border-slate-200 px-3 py-2.5 dark:border-[#252B36]">
            <Search className="h-3.5 w-3.5 shrink-0 text-[#C9A96E]" />
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={dict.nav.searchLanguage}
              className="w-full bg-transparent text-xs text-[#0b0f19] placeholder-slate-400 focus:outline-none dark:text-[#F5F5F7] dark:placeholder-[#6B7280]"
            />
          </div>

          <ul
            role="listbox"
            className="max-h-72 overflow-y-auto p-1.5 custom-scrollbar"
          >
            {filtered.length === 0 ? (
              <li className="px-3 py-4 text-center text-xs text-slate-500 dark:text-[#9CA3AF]">
                No languages found
              </li>
            ) : (
              filtered.map((lang) => {
                const isSelected = lang.code === locale;
                return (
                  <li key={lang.code} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => handleSelect(lang.code)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                        isSelected
                          ? "bg-[#C9A96E]/15 text-[#a68242] dark:text-[#C9A96E]"
                          : "text-slate-700 hover:bg-slate-100 dark:text-[#F5F5F7] dark:hover:bg-[#151B26]"
                      }`}
                    >
                      <span className="flex flex-col">
                        <span className="font-semibold">{lang.nativeName}</span>
                        <span className="text-[10px] text-slate-500 dark:text-[#9CA3AF]">
                          {lang.englishName}
                          {lang.dir === "rtl" ? " • RTL" : ""}
                        </span>
                      </span>
                      {isSelected && <Check className="h-3.5 w-3.5 shrink-0" />}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
