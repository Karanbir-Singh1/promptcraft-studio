import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

interface PolicyPageShellProps {
  title: string;
  subtitle: string;
  canonicalPath: string;
  lastUpdated?: string;
  children: ReactNode;
}

export function PolicyPageShell({
  title,
  subtitle,
  canonicalPath,
  lastUpdated = "December 10, 2026",
  children,
}: PolicyPageShellProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: title, path: canonicalPath },
        ]}
      />
      <header className="border-b border-slate-200 pb-6 dark:border-[#252B36]">
        <h1 className="text-3xl font-bold tracking-tight text-[#0b0f19] sm:text-4xl dark:text-[#F5F5F7]">
          {title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
          {subtitle}
        </p>
        <p className="mt-3 text-xs text-slate-500 dark:text-[#6B7280]">
          Last updated: {lastUpdated}
        </p>
      </header>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 dark:text-[#9CA3AF] [&_a]:text-[#a68242] dark:[&_a]:text-[#C9A96E] [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-[#0b0f19] dark:[&_h2]:text-[#F5F5F7] [&_strong]:text-[#0b0f19] dark:[&_strong]:text-[#F5F5F7] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </div>
  );
}
