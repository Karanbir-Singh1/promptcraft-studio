import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ToolDefinition } from "@/types/tool";

export function ToolCard({ tool }: { tool: ToolDefinition }) {
  return (
    <Link
      href={tool.canonicalUrl}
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
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-[#252B36]/80 dark:text-[#9CA3AF]">
        <span
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
            tool.locale === "hi"
              ? "border border-[#C9A96E]/30 bg-[#C9A96E]/10 text-[#a68242] dark:text-[#C9A96E]"
              : "border border-[#2563EB]/25 bg-[#2563EB]/10 text-[#2563EB] dark:text-[#93C5FD]"
          }`}
        >
          {tool.locale === "hi" ? "हिंदी / Hinglish" : "Free Tool"}
        </span>
        <span className="transition-colors group-hover:text-[#0b0f19] dark:group-hover:text-[#F5F5F7]">
          Open workspace
        </span>
      </div>
    </Link>
  );
}
