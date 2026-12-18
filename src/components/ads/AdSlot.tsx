"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/config/site";

interface AdSlotProps {
  slotId: string;
  format?: "horizontal" | "rectangle";
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Policy-compliant, CLS-safe AdSense slot.
 * Renders null unless NEXT_PUBLIC_ADS_ENABLED=true AND a real Publisher ID is configured.
 * Always displays an explicit "Advertisement" label and reserves dimensions to prevent layout shift.
 */
export function AdSlot({
  slotId,
  format = "horizontal",
  className = "",
}: AdSlotProps) {
  const pushedRef = useRef(false);

  const isActive =
    siteConfig.ads.enabled &&
    Boolean(siteConfig.ads.publisherId) &&
    Boolean(slotId);

  useEffect(() => {
    if (!isActive || pushedRef.current) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushedRef.current = true;
    } catch {
      // Ad script not yet initialized or blocked
    }
  }, [isActive]);

  if (!isActive) return null;

  const minHeightClass =
    format === "rectangle" ? "min-h-[250px]" : "min-h-[90px]";

  return (
    <aside
      aria-label="Advertisement"
      className={`my-8 flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/50 ${minHeightClass} ${className}`}
    >
      <span className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
        Advertisement
      </span>
      <ins
        className="adsbygoogle block w-full"
        style={{
          display: "block",
          minHeight: format === "rectangle" ? "250px" : "90px",
        }}
        data-ad-client={siteConfig.ads.publisherId}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
