"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";

interface ConsentPreferences {
  essential: true;
  analytics: boolean;
  advertising: boolean;
  updatedAt: string;
}

const CONSENT_STORAGE_KEY = "promptcraft_consent_v1";
const CONSENT_EVENT = "promptcraft-consent-change";

function applyConsentState(prefs: ConsentPreferences) {
  if (typeof window === "undefined") return;
  window.__promptcraftAnalyticsConsent = prefs.analytics;
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: prefs.analytics ? "granted" : "denied",
      ad_storage: prefs.advertising ? "granted" : "denied",
      ad_user_data: prefs.advertising ? "granted" : "denied",
      ad_personalization: prefs.advertising ? "granted" : "denied",
    });
  }
}

function subscribeConsent(callback: () => void) {
  window.addEventListener(CONSENT_EVENT, callback);
  return () => window.removeEventListener(CONSENT_EVENT, callback);
}

function getConsentSnapshot(): boolean {
  try {
    return Boolean(window.localStorage.getItem(CONSENT_STORAGE_KEY));
  } catch {
    return true;
  }
}

function getConsentServerSnapshot(): boolean {
  return true;
}

export function ConsentBanner() {
  const hasStoredConsent = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getConsentServerSnapshot
  );
  const [showCustomize, setShowCustomize] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ConsentPreferences;
        applyConsentState(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const saveConsent = (allowAnalytics: boolean, allowAds: boolean) => {
    const prefs: ConsentPreferences = {
      essential: true,
      analytics: allowAnalytics,
      advertising: allowAds,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage failures
    }
    applyConsentState(prefs);
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  if (hasStoredConsent) return null;

  return (
    <div
      role="dialog"
      aria-label="Privacy and cookie preferences"
      className="fixed bottom-4 right-4 left-4 z-50 mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 rounded-lg bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Your Privacy &amp; Cookie Choices
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              We use essential local storage for theme preferences and optional analytics cookies only with your consent. Your prompts are never sold or sent to analytics. Read our{" "}
              <Link
                href="/privacy-policy"
                className="font-medium text-indigo-600 underline underline-offset-2 dark:text-indigo-400"
              >
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/cookie-policy"
                className="font-medium text-indigo-600 underline underline-offset-2 dark:text-indigo-400"
              >
                Cookie Policy
              </Link>
              .
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => saveConsent(false, false)}
          aria-label="Reject non-essential cookies and close"
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {showCustomize && (
        <div className="mt-4 space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center justify-between">
            <span className="font-medium text-slate-900 dark:text-slate-100">
              Essential Preferences (Theme &amp; Local Favorites)
            </span>
            <span className="text-slate-500">Always active</span>
          </div>
          <label className="flex cursor-pointer items-center justify-between">
            <span className="text-slate-700 dark:text-slate-300">
              Consent-aware Analytics (Usage counts without prompt text)
            </span>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600"
            />
          </label>
          <label className="flex cursor-pointer items-center justify-between">
            <span className="text-slate-700 dark:text-slate-300">
              Advertising Personalization (Applies when ads are enabled)
            </span>
            <input
              type="checkbox"
              checked={advertising}
              onChange={(e) => setAdvertising(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600"
            />
          </label>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setShowCustomize((prev) => !prev)}
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {showCustomize ? "Hide Options" : "Manage Choices"}
        </button>
        <button
          type="button"
          onClick={() => saveConsent(false, false)}
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Essential Only
        </button>
        {showCustomize ? (
          <button
            type="button"
            onClick={() => saveConsent(analytics, advertising)}
            className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
          >
            Save Preferences
          </button>
        ) : (
          <button
            type="button"
            onClick={() => saveConsent(true, true)}
            className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
          >
            Accept All
          </button>
        )}
      </div>
    </div>
  );
}
