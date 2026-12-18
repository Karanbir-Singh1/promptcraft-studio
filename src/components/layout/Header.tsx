"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Clapperboard,
  Film,
  Globe2,
  Languages,
  Menu,
  Moon,
  PenTool,
  Search,
  Sparkles,
  Sun,
  Video,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "./BrandLogo";
import { useTheme } from "./ThemeProvider";
import { LanguageSelector } from "@/components/i18n/LanguageSelector";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { LANGUAGES } from "@/lib/i18n/config";
import { CommandSearch, type ToolSearchItem } from "@/components/search/CommandSearch";
import type { Locale } from "@/types/tool";

interface HeaderProps {
  searchTools: ToolSearchItem[];
  locale?: Locale;
}

const CATEGORY_MENU_ITEMS = [
  {
    href: "/category/writing-tools",
    label: "Writing Tools",
    desc: "Rewriter, grammar, summarizer & email",
    icon: PenTool,
    accent: "gold",
  },
  {
    href: "/category/language-tools",
    label: "Language Tools",
    desc: "Translator, detector & transliteration",
    icon: Languages,
    accent: "blue",
  },
  {
    href: "/category/prompt-tools",
    label: "Prompt Tools",
    desc: "ChatGPT, Gemini, Claude & image prompts",
    icon: Sparkles,
    accent: "gold",
  },
  {
    href: "/category/google-flow-veo-tools",
    label: "Flow & Veo Tools",
    desc: "Veo 3.1 cinematography & dialogue",
    icon: Clapperboard,
    accent: "blue",
  },
  {
    href: "/category/video-production-tools",
    label: "Video Tools",
    desc: "Script-to-video, storyboards & runtime",
    icon: Film,
    accent: "gold",
  },
  {
    href: "/category/youtube-social-tools",
    label: "YouTube & SEO Tools",
    desc: "Titles, scripts, captions & meta tags",
    icon: Video,
    accent: "blue",
  },
  {
    href: "/#multilingual-tools",
    label: "Multilingual Creator Tools",
    desc: "14 global languages + Hinglish hub",
    icon: Globe2,
    accent: "gold",
  },
] as const;

export function Header({ searchTools, locale = "en" }: HeaderProps) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { locale: activeLocale, dict } = useLanguage();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [categoriesOpenPath, setCategoriesOpenPath] = useState<string | null>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);

  const mobileOpen = mobileOpenPath === pathname;
  const categoriesOpen = categoriesOpenPath === pathname;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCategoriesOpenPath(null);
      }
    };
    const onOutside = (e: MouseEvent) => {
      if (
        categoriesRef.current &&
        !categoriesRef.current.contains(e.target as Node)
      ) {
        setCategoriesOpenPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onOutside);
    };
  }, []);

  const effectiveLocale = activeLocale ?? locale;
  const homeHref = LANGUAGES[effectiveLocale]?.hubPath ?? "/";

  const navLinkClass = (active: boolean) =>
    `whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] ${
      active
        ? "bg-slate-900/5 text-[#0b0f19] dark:bg-white/10 dark:text-[#F5F5F7]"
        : "text-slate-600 hover:bg-slate-900/5 hover:text-[#0b0f19] dark:text-[#9CA3AF] dark:hover:bg-white/[0.06] dark:hover:text-[#F5F5F7]"
    }`;

  const isCategoryRoute =
    pathname.startsWith("/category/") || pathname === "/hi";

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-[#252B36]/80 dark:bg-[#050507]/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            href={homeHref}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#0b0f19] transition-opacity hover:opacity-90 dark:text-[#F5F5F7]"
          >
            <BrandLogo size="md" priority />
            <span className="text-base font-bold tracking-tight">
              {siteConfig.brandName}
            </span>
          </Link>

          {/* Single-Line Desktop Navigation Pill */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 rounded-full border border-slate-200/90 bg-slate-100/70 px-1.5 py-1 backdrop-blur-md lg:flex dark:border-[#252B36] dark:bg-[#10141E]/85"
          >
            <Link href={homeHref} className={navLinkClass(pathname === homeHref)}>
              {dict.nav.home}
            </Link>

            <Link href="/tools" className={navLinkClass(pathname === "/tools")}>
              {dict.nav.allTools}
            </Link>

            {/* Unified Categories Dropdown */}
            <div
              ref={categoriesRef}
              className="relative"
              onMouseEnter={() => setCategoriesOpenPath(pathname)}
              onMouseLeave={() => setCategoriesOpenPath(null)}
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={categoriesOpen}
                onClick={() =>
                  setCategoriesOpenPath((prev) =>
                    prev === pathname ? null : pathname
                  )
                }
                className={`flex items-center gap-1 ${navLinkClass(
                  isCategoryRoute || categoriesOpen
                )}`}
              >
                <span>Categories</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 opacity-65 transition-transform ${
                    categoriesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {categoriesOpen && (
                <div
                  role="menu"
                  aria-label="Tool categories"
                  className="absolute left-1/2 top-full z-50 w-[34rem] max-w-[92vw] -translate-x-1/2 pt-2.5"
                >
                  <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200 bg-white/98 p-2.5 shadow-2xl backdrop-blur-xl dark:border-[#252B36] dark:bg-[#10141E]/98">
                    {CATEGORY_MENU_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          role="menuitem"
                          href={item.href}
                          onClick={() => setCategoriesOpenPath(null)}
                          className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] dark:hover:bg-[#151B26]"
                        >
                          <span
                            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                              item.accent === "gold"
                                ? "border-[#C9A96E]/30 bg-[#C9A96E]/10 text-[#a68242] dark:text-[#C9A96E]"
                                : "border-[#2563EB]/30 bg-[#2563EB]/10 text-[#2563EB] dark:text-[#60A5FA]"
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-semibold text-[#0b0f19] group-hover:text-[#a68242] dark:text-[#F5F5F7] dark:group-hover:text-[#C9A96E]">
                              {item.label}
                            </span>
                            <span className="block truncate text-xs text-slate-500 dark:text-[#9CA3AF]">
                              {item.desc}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                    <Link
                      role="menuitem"
                      href="/hi"
                      onClick={() => setCategoriesOpenPath(null)}
                      className="group flex items-center justify-between rounded-xl border border-dashed border-slate-200 p-2.5 text-xs font-medium text-slate-600 transition-colors hover:border-[#C9A96E]/50 hover:text-[#a68242] dark:border-[#252B36] dark:text-[#9CA3AF] dark:hover:text-[#C9A96E]"
                    >
                      <span>हिंदी व हिंग्लिश हब (/hi)</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/guides"
              className={navLinkClass(pathname.startsWith("/guides"))}
            >
              {dict.nav.guides}
            </Link>

            <Link href="/about" className={navLinkClass(pathname === "/about")}>
              {dict.nav.about}
            </Link>
          </nav>

          {/* Right Action Controls (never wraps or crowds) */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search tools"
              title="Search tools (⌘K)"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#a68242]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] dark:border-[#252B36] dark:bg-[#10141E]/90 dark:text-[#9CA3AF] dark:hover:border-[#C9A96E]/50 dark:hover:text-[#F5F5F7]"
            >
              <Search className="h-4 w-4" />
            </button>

            <LanguageSelector />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#a68242]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] dark:border-[#252B36] dark:bg-[#10141E]/90 dark:text-[#9CA3AF] dark:hover:border-[#C9A96E]/50 dark:hover:text-[#C9A96E]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                setMobileOpenPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#a68242]/50 dark:border-[#252B36] dark:bg-[#10141E]/90 dark:text-[#F5F5F7] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Clean Responsive Mobile Navigation Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-slate-200 bg-white/98 px-4 py-4 backdrop-blur-xl dark:border-[#252B36] dark:bg-[#0A0E17]/98 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              <Link
                href={homeHref}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0b0f19] dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7]"
              >
                {dict.nav.home}
              </Link>
              <Link
                href="/tools"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0b0f19] dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7]"
              >
                {dict.nav.allTools}
              </Link>
              {CATEGORY_MENU_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0b0f19] dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/guides"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0b0f19] dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7]"
              >
                {dict.nav.guides}
              </Link>
              <Link
                href="/about"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0b0f19] dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7]"
              >
                {dict.nav.about}
              </Link>
            </div>
          </nav>
        )}
      </header>

      <CommandSearch
        tools={searchTools}
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        locale={effectiveLocale}
      />
    </>
  );
}
