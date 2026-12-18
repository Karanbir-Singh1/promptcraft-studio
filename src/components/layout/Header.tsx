"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Globe,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { useTheme } from "./ThemeProvider";
import { CommandSearch, type ToolSearchItem } from "@/components/search/CommandSearch";
import type { Locale } from "@/types/tool";

interface HeaderProps {
  searchTools: ToolSearchItem[];
  locale?: Locale;
}

export function Header({ searchTools, locale = "en" }: HeaderProps) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<{
    path: string;
    menu: string;
  } | null>(null);

  const mobileOpen = mobileOpenPath === pathname;
  const activeDropdown =
    openDropdown?.path === pathname ? openDropdown.menu : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const promptLinks = searchTools.filter((t) => t.category === "prompt-tools");
  const flowVeoLinks = searchTools.filter(
    (t) => t.category === "google-flow-veo-tools"
  );
  const videoLinks = searchTools.filter(
    (t) => t.category === "video-production-tools"
  );
  const youtubeLinks = searchTools
    .filter((t) => t.category === "youtube-social-tools")
    .slice(0, 8);

  const isHindi = locale === "hi";
  const alternateHome = isHindi ? "/" : "/hi";

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0b1120]/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href={isHindi ? "/hi" : "/"}
            className="flex items-center gap-2.5 text-slate-900 dark:text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-xs">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="text-base font-bold tracking-tight">
              {siteConfig.brandName}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            <Link
              href="/"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              Home
            </Link>
            <Link
              href="/tools"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              All Tools
            </Link>

            {/* Prompt Tools Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown({ path: pathname, menu: "prompt" })}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/category/prompt-tools"
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                Prompt Tools
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </Link>
              {activeDropdown === "prompt" && (
                <div className="absolute left-0 top-full w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-slate-900">
                  {promptLinks.map((t) => (
                    <Link
                      key={t.id}
                      href={t.canonicalUrl}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-300"
                    >
                      {t.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Video & Flow/Veo Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown({ path: pathname, menu: "video" })}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/category/google-flow-veo-tools"
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                Video Tools
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </Link>
              {activeDropdown === "video" && (
                <div className="absolute left-0 top-full grid w-[32rem] grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-800 dark:bg-slate-900">
                  <div>
                    <Link
                      href="/category/google-flow-veo-tools"
                      className="mb-1 block px-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400"
                    >
                      Google Flow &amp; Veo
                    </Link>
                    {flowVeoLinks.map((t) => (
                      <Link
                        key={t.id}
                        href={t.canonicalUrl}
                        className="block rounded-lg px-2 py-1.5 text-sm text-slate-700 hover:bg-indigo-50 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        {t.shortName}
                      </Link>
                    ))}
                  </div>
                  <div>
                    <Link
                      href="/category/video-production-tools"
                      className="mb-1 block px-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400"
                    >
                      Video Production
                    </Link>
                    {videoLinks.map((t) => (
                      <Link
                        key={t.id}
                        href={t.canonicalUrl}
                        className="block rounded-lg px-2 py-1.5 text-sm text-slate-700 hover:bg-indigo-50 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        {t.shortName}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* YouTube Tools Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown({ path: pathname, menu: "youtube" })}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/category/youtube-social-tools"
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                YouTube Tools
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </Link>
              {activeDropdown === "youtube" && (
                <div className="absolute left-0 top-full w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-slate-900">
                  {youtubeLinks.map((t) => (
                    <Link
                      key={t.id}
                      href={t.canonicalUrl}
                      className="block rounded-lg px-3 py-1.5 text-sm text-slate-700 hover:bg-indigo-50 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      {t.shortName}
                    </Link>
                  ))}
                  <Link
                    href="/category/youtube-social-tools"
                    className="mt-1 block border-t border-slate-100 px-3 pt-2 pb-1 text-xs font-semibold text-indigo-600 dark:border-slate-800 dark:text-indigo-400"
                  >
                    View all YouTube &amp; IG tools →
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/hi"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              Hindi Tools
            </Link>
            <Link
              href="/guides"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              Guides
            </Link>
            <Link
              href="/about"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              About
            </Link>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search tools"
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded bg-white px-1.5 py-0.5 text-[10px] text-slate-400 shadow-2xs dark:bg-slate-900 md:inline">
                ⌘K
              </kbd>
            </button>

            <Link
              href={alternateHome}
              title={isHindi ? "Switch to English" : "हिंदी टूल्स (Hindi)"}
              className="flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{isHindi ? "EN" : "हिंदी"}</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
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
              className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* One-hand mobile navigation drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-[#0b1120] lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/"
                className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-800 dark:border-slate-800 dark:text-slate-100"
              >
                Home
              </Link>
              <Link
                href="/tools"
                className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-800 dark:border-slate-800 dark:text-slate-100"
              >
                All Tools
              </Link>
              <Link
                href="/category/prompt-tools"
                className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-800 dark:border-slate-800 dark:text-slate-100"
              >
                Prompt Tools
              </Link>
              <Link
                href="/category/google-flow-veo-tools"
                className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-800 dark:border-slate-800 dark:text-slate-100"
              >
                Flow &amp; Veo Tools
              </Link>
              <Link
                href="/category/video-production-tools"
                className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-800 dark:border-slate-800 dark:text-slate-100"
              >
                Video Production
              </Link>
              <Link
                href="/category/youtube-social-tools"
                className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-800 dark:border-slate-800 dark:text-slate-100"
              >
                YouTube Tools
              </Link>
              <Link
                href="/hi"
                className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-800 dark:border-slate-800 dark:text-slate-100"
              >
                Hindi Tools (हिंदी)
              </Link>
              <Link
                href="/guides"
                className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-800 dark:border-slate-800 dark:text-slate-100"
              >
                Guides
              </Link>
              <Link
                href="/about"
                className="col-span-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-800 dark:border-slate-800 dark:text-slate-100"
              >
                About &amp; Contact
              </Link>
            </div>
          </nav>
        )}
      </header>

      <CommandSearch
        tools={searchTools}
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        locale={locale}
      />
    </>
  );
}
