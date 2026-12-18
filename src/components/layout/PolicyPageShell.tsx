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
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: title, path: canonicalPath },
        ]}
      />
      <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {title}
        </h1>
        <p className="mt-2.5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {subtitle}
        </p>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Last updated: {lastUpdated}
        </p>
      </header>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300 [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-slate-900 dark:[&_h2]:text-white [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
        {children}
      </div>
    </div>
  );
}
