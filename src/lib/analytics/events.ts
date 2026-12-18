export type AnalyticsEventName =
  | "tool_started"
  | "generation_completed"
  | "generation_failed"
  | "output_copied"
  | "output_downloaded"
  | "tool_search"
  | "related_tool_opened";

export interface AnalyticsPayload {
  tool_id?: string;
  category?: string;
  locale?: string;
  mode?: string;
  format?: string;
  target_tool?: string;
  search_term_length?: number;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    __promptcraftAnalyticsConsent?: boolean;
  }
}

/**
 * Consent-aware analytics helper. Never transmits user prompts, uploaded filenames,
 * or personal data—only non-sensitive interaction metadata.
 */
export function trackCreatorEvent(
  event: AnalyticsEventName,
  payload: AnalyticsPayload = {}
): void {
  if (typeof window === "undefined") return;
  if (window.__promptcraftAnalyticsConsent !== true) return;
  if (typeof window.gtag !== "function") return;

  window.gtag("event", event, payload);
}
