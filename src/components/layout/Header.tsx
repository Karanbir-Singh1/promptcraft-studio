"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Moon,
  Search,
  Sun,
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

export function Header({ searchTools, locale = "en" }: HeaderProps) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { locale: activeLocale, dict } = useLanguage();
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
  const writingLinks = searchTools.filter((t) => t.category === "writing-tools");
  const languageLinks = searchTools.filter((t) => t.category === "language-tools");
  const flowVeoLinks = searchTools.filter(
    (t) => t.category === "google-flow-veo-tools"
  );
  const videoLinks = searchTools.filter(
    (t) => t.category === "video-production-tools"
  );
  const youtubeLinks = searchTools
    .filter((t) => t.category === "youtube-social-tools")
    .slice(0, 8);

  const effectiveLocale = activeLocale ?? locale;
  const homeHref = LANGUAGES[effectiveLocale]?.hubPath ?? "/";

  const navLinkClass = (active: boolean) =>
    `rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
      active
        ? "bg-slate-900/5 text-[#0b0f19] dark:bg-white/10 dark:text-[#F5F5F7]"
        : "text-slate-600 hover:bg-slate-900/5 hover:text-[#0b0f19] dark:text-[#9CA3AF] dark:hover:bg-white/[0.06] dark:hover:text-[#F5F5F7]"
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-[#252B36]/80 dark:bg-[#050507]/75">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href={homeHref}
            className="flex items-center gap-2.5 text-[#0b0f19] transition-opacity hover:opacity-90 dark:text-[#F5F5F7]"
          >
            <BrandLogo size="md" priority />
            <span className="text-base font-bold tracking-tight">
              {siteConfig.brandName}
            </span>
          </Link>

          {/* CosmooQ-inspired floating glass pill navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-0.5 rounded-full border border-slate-200/90 bg-slate-100/70 px-1.5 py-1 backdrop-blur-md lg:flex dark:border-[#252B36] dark:bg-[#10141E]/80"
          >
            <Link href={homeHref} className={navLinkClass(pathname === homeHref)}>
              {dict.nav.home}
            </Link>
            <Link href="/tools" className={navLinkClass(pathname === "/tools")}>
              {dict.nav.allTools}
            </Link>

            {/* Writing & Language Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown({ path: pathname, menu: "writing" })}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/category/writing-tools"
                className={`flex items-center gap-1 ${navLinkClass(
                  pathname.startsWith("/category/writing-tools") ||
                    pathname.startsWith("/category/language-tools")
                )}`}
              >
                {dict.nav.writingLanguage}
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </Link>
              {activeDropdown === "writing" && (
                <div className="absolute left-0 top-full pt-2">
                  <div className="grid w-[32rem] grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-2xl backdrop-blur-xl dark:border-[#252B36] dark:bg-[#10141E]/95">
                    <div>
                      <Link
                        href="/category/writing-tools"
                        className="mb-1.5 block px-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#a68242] dark:text-[#C9A96E]"
                      >
                        Writing Tools
                      </Link>
                      {writingLinks.map((t) => (
                        <Link
                          key={t.id}
                          href={t.canonicalUrl}
                          className="block rounded-xl px-2.5 py-1.5 text-sm text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0b0f19] dark:text-[#9CA3AF] dark:hover:bg-[#151B26] dark:hover:text-[#F5F5F7]"
                        >
                          {t.shortName}
                        </Link>
                      ))}
                    </div>
                    <div>
                      <Link
                        href="/category/language-tools"
                        className="mb-1.5 block px-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]"
                      >
                        Language &amp; Translation
                      </Link>
                      {languageLinks.map((t) => (
                        <Link
                          key={t.id}
                          href={t.canonicalUrl}
                          className="block rounded-xl px-2.5 py-1.5 text-sm text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0b0f19] dark:text-[#9CA3AF] dark:hover:bg-[#151B26] dark:hover:text-[#F5F5F7]"
                        >
                          {t.shortName}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Prompt Tools Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown({ path: pathname, menu: "prompt" })}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/category/writing-tools"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0b0f19] transition-colors hover:border-[#a68242]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7] dark:hover:border-[#C9A96E]/45"
              >
                Writing Tools
              </Link>
              <Link
                href="/category/language-tools"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0b0f19] transition-colors hover:border-[#a68242]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7] dark:hover:border-[#C9A96E]/45"
              >
                Language Tools
              </Link>
              <Link
                href="/category/prompt-tools"
                className={`flex items-center gap-1 ${navLinkClass(
                  pathname.startsWith("/category/prompt-tools")
                )}`}
              >
                Prompt Tools
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </Link>
              {activeDropdown === "prompt" && (
                <div className="absolute left-0 top-full pt-2">
                  <div className="w-68 rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-2xl backdrop-blur-xl dark:border-[#252B36] dark:bg-[#10141E]/95">
                    {promptLinks.map((t) => (
                      <Link
                        key={t.id}
                        href={t.canonicalUrl}
                        className="block rounded-xl px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0b0f19] dark:text-[#9CA3AF] dark:hover:bg-[#151B26] dark:hover:text-[#F5F5F7]"
                      >
                        {t.name}
                      </Link>
                    ))}
                  </div>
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
                className={`flex items-center gap-1 ${navLinkClass(
                  pathname.startsWith("/category/google-flow-veo-tools") ||
                    pathname.startsWith("/category/video-production-tools")
                )}`}
              >
                Video Tools
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </Link>
              {activeDropdown === "video" && (
                <div className="absolute left-0 top-full pt-2">
                  <div className="grid w-[32rem] grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-2xl backdrop-blur-xl dark:border-[#252B36] dark:bg-[#10141E]/95">
                    <div>
                      <Link
                        href="/category/google-flow-veo-tools"
                        className="mb-1.5 block px-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#a68242] dark:text-[#C9A96E]"
                      >
                        Google Flow &amp; Veo
                      </Link>
                      {flowVeoLinks.map((t) => (
                        <Link
                          key={t.id}
                          href={t.canonicalUrl}
                          className="block rounded-xl px-2.5 py-1.5 text-sm text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0b0f19] dark:text-[#9CA3AF] dark:hover:bg-[#151B26] dark:hover:text-[#F5F5F7]"
                        >
                          {t.shortName}
                        </Link>
                      ))}
                    </div>
                    <div>
                      <Link
                        href="/category/video-production-tools"
                        className="mb-1.5 block px-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]"
                      >
                        Video Production
                      </Link>
                      {videoLinks.map((t) => (
                        <Link
                          key={t.id}
                          href={t.canonicalUrl}
                          className="block rounded-xl px-2.5 py-1.5 text-sm text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0b0f19] dark:text-[#9CA3AF] dark:hover:bg-[#151B26] dark:hover:text-[#F5F5F7]"
                        >
                          {t.shortName}
                        </Link>
                      ))}
                    </div>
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
                className={`flex items-center gap-1 ${navLinkClass(
                  pathname.startsWith("/category/youtube-social-tools")
                )}`}
              >
                YouTube Tools
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </Link>
              {activeDropdown === "youtube" && (
                <div className="absolute left-0 top-full pt-2">
                  <div className="w-68 rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-2xl backdrop-blur-xl dark:border-[#252B36] dark:bg-[#10141E]/95">
                    {youtubeLinks.map((t) => (
                      <Link
                        key={t.id}
                        href={t.canonicalUrl}
                        className="block rounded-xl px-3 py-1.5 text-sm text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0b0f19] dark:text-[#9CA3AF] dark:hover:bg-[#151B26] dark:hover:text-[#F5F5F7]"
                      >
                        {t.shortName}
                      </Link>
                    ))}
                    <Link
                      href="/category/youtube-social-tools"
                      className="mt-1.5 block border-t border-slate-200 px-3 pt-2.5 pb-1 text-xs font-semibold text-[#a68242] hover:underline dark:border-[#252B36] dark:text-[#C9A96E]"
                    >
                      View all YouTube &amp; IG tools →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/hi" className={navLinkClass(pathname.startsWith("/hi"))}>
              Hindi Tools
            </Link>
            <Link href="/guides" className={navLinkClass(pathname.startsWith("/guides"))}>
              Guides
            </Link>
            <Link href="/about" className={navLinkClass(pathname === "/about")}>
              About
            </Link>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search tools"
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#a68242]/50 hover:bg-slate-100 dark:border-[#252B36] dark:bg-[#10141E]/90 dark:text-[#9CA3AF] dark:hover:border-[#C9A96E]/50 dark:hover:text-[#F5F5F7]"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded-full bg-white px-1.5 py-0.5 text-[10px] text-slate-400 dark:bg-[#050507] dark:text-[#9CA3AF] md:inline">
                ⌘K
              </kbd>
            </button>

            <LanguageSelector />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="rounded-full border border-slate-200 bg-white p-2 text-slate-700 transition-colors hover:border-[#a68242]/50 dark:border-[#252B36] dark:bg-[#10141E]/90 dark:text-[#9CA3AF] dark:hover:border-[#C9A96E]/50 dark:hover:text-[#C9A96E]"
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
              className="rounded-full border border-slate-200 bg-white p-2 text-slate-700 transition-colors hover:border-[#a68242]/50 dark:border-[#252B36] dark:bg-[#10141E]/90 dark:text-[#F5F5F7] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-xl dark:border-[#252B36] dark:bg-[#0A0E17]/98 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0b0f19] transition-colors hover:border-[#a68242]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7] dark:hover:border-[#C9A96E]/45"
              >
                Home
              </Link>
              <Link
                href="/tools"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0b0f19] transition-colors hover:border-[#a68242]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7] dark:hover:border-[#C9A96E]/45"
              >
                All Tools
              </Link>
              <Link
                href="/category/writing-tools"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0b0f19] transition-colors hover:border-[#a68242]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7] dark:hover:border-[#C9A96E]/45"
              >
                Writing Tools
              </Link>
              <Link
                href="/category/language-tools"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0b0f19] transition-colors hover:border-[#a68242]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7] dark:hover:border-[#C9A96E]/45"
              >
                Language Tools
              </Link>
              <Link
                href="/category/prompt-tools"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0b0f19] transition-colors hover:border-[#a68242]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7] dark:hover:border-[#C9A96E]/45"
              >
                Prompt Tools
              </Link>
              <Link
                href="/category/google-flow-veo-tools"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0b0f19] transition-colors hover:border-[#a68242]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7] dark:hover:border-[#C9A96E]/45"
              >
                Flow &amp; Veo Tools
              </Link>
              <Link
                href="/category/video-production-tools"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0b0f19] transition-colors hover:border-[#a68242]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7] dark:hover:border-[#C9A96E]/45"
              >
                Video Production
              </Link>
              <Link
                href="/category/youtube-social-tools"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0b0f19] transition-colors hover:border-[#a68242]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7] dark:hover:border-[#C9A96E]/45"
              >
                YouTube Tools
              </Link>
              <Link
                href="/hi"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0b0f19] transition-colors hover:border-[#a68242]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7] dark:hover:border-[#C9A96E]/45"
              >
                Hindi Tools (हिंदी)
              </Link>
              <Link
                href="/guides"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0b0f19] transition-colors hover:border-[#a68242]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7] dark:hover:border-[#C9A96E]/45"
              >
                Guides
              </Link>
              <Link
                href="/about"
                className="col-span-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0b0f19] transition-colors hover:border-[#a68242]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7] dark:hover:border-[#C9A96E]/45"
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
