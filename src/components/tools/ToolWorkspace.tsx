"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { LANGUAGES, OUTPUT_LANGUAGE_OPTIONS } from "@/lib/i18n/config";
import {
  Bookmark,
  Check,
  Copy,
  Download,
  Edit3,
  History,
  Loader2,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trash2,
  Wand2,
} from "lucide-react";
import type { ToolDefinition } from "@/types/tool";
import { siteConfig } from "@/config/site";
import { trackCreatorEvent } from "@/lib/analytics/events";
import {
  clearRecentHistory,
  downloadTextFile,
  saveRecentHistoryItem,
  toggleFavoriteToolId,
  type LocalHistoryItem,
} from "@/lib/utils";

function buildInitialValues(tool: ToolDefinition): Record<string, string | boolean> {
  const values: Record<string, string | boolean> = {};
  for (const field of tool.fields) {
    if (field.defaultValue !== undefined) {
      values[field.name] = field.defaultValue;
    } else if (field.type === "checkbox") {
      values[field.name] = false;
    } else {
      values[field.name] = "";
    }
  }
  return values;
}

const STORAGE_EVENT = "promptcraft-storage-change";

function subscribeStorage(callback: () => void) {
  window.addEventListener(STORAGE_EVENT, callback);
  return () => window.removeEventListener(STORAGE_EVENT, callback);
}

function getStorageSnapshot(key: string): string {
  try {
    return window.localStorage.getItem(key) ?? "[]";
  } catch {
    return "[]";
  }
}

function getStorageServerSnapshot(): string {
  return "[]";
}

export function ToolWorkspace({ tool }: { tool: ToolDefinition }) {
  const isHindi = tool.locale === "hi";
  const { locale: activeSiteLocale } = useLanguage();
  const hasOwnLanguageField = useMemo(
    () =>
      tool.fields.some(
        (f) => f.name === "outputLanguage" || f.name === "targetLanguage"
      ),
    [tool.fields]
  );

  const [inputs, setInputs] = useState<Record<string, string | boolean>>(() => ({
    ...buildInitialValues(tool),
    ...(!hasOwnLanguageField
      ? {
          inputLanguage: "Auto-detect",
          outputLanguage: isHindi ? "Hindi" : "English",
        }
      : {}),
  }));

  // Pre-select outputLanguage from ?lang= query param when launched from Multilingual Creator Tools
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang")?.trim();
      if (urlLang) {
        const match = OUTPUT_LANGUAGE_OPTIONS.find(
          (o) => o.value.toLowerCase() === urlLang.toLowerCase()
        );
        if (match) {
          setInputs((prev) => ({
            ...prev,
            outputLanguage: match.value,
            ...(tool.fields.some((f) => f.name === "targetLanguage")
              ? { targetLanguage: match.value }
              : {}),
          }));
        }
      }
    } catch {
      // Ignore URL parsing errors
    }
  }, [tool.fields]);

  // Keep website interface language and tool output language independently configurable
  // Only initialize when site locale is explicitly non-English on first mount if user hasn't picked via ?lang=
  useEffect(() => {
    const langMeta = LANGUAGES[activeSiteLocale];
    if (!langMeta) return;
    if (typeof window !== "undefined" && window.location.search.includes("lang=")) {
      return;
    }
    const hasOutputLang =
      !hasOwnLanguageField || tool.fields.some((f) => f.name === "outputLanguage");
    const hasTargetLang = tool.fields.some((f) => f.name === "targetLanguage");
    if (!hasOutputLang && !hasTargetLang) return;
    setInputs((prev) => ({
      ...prev,
      ...(hasOutputLang ? { outputLanguage: langMeta.englishName } : {}),
      ...(hasTargetLang && activeSiteLocale !== "en"
        ? { targetLanguage: langMeta.englishName }
        : {}),
    }));
  }, [activeSiteLocale, hasOwnLanguageField, tool.fields]);
  const [mode, setMode] = useState<"template" | "ai">("template");
  const [output, setOutput] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [modeUsedLabel, setModeUsedLabel] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [sessionCount, setSessionCount] = useState(0);
  const [showHistory, setShowHistory] = useState(false);

  const favJson = useSyncExternalStore(
    subscribeStorage,
    () => getStorageSnapshot("promptcraft_favorite_tools_v1"),
    getStorageServerSnapshot
  );
  const historyJson = useSyncExternalStore(
    subscribeStorage,
    () => getStorageSnapshot("promptcraft_recent_history_v1"),
    getStorageServerSnapshot
  );

  const isFavorite = useMemo(() => {
    try {
      const parsed = JSON.parse(favJson);
      return Array.isArray(parsed) && parsed.includes(tool.id);
    } catch {
      return false;
    }
  }, [favJson, tool.id]);

  const history = useMemo<LocalHistoryItem[]>(() => {
    try {
      const parsed = JSON.parse(historyJson);
      return Array.isArray(parsed)
        ? parsed.filter((h: LocalHistoryItem) => h.toolId === tool.id)
        : [];
    } catch {
      return [];
    }
  }, [historyJson, tool.id]);

  const handleFieldChange = (name: string, value: string | boolean) => {
    setInputs((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleApplyPreset = (presetValues: Record<string, string | boolean>) => {
    setInputs((prev) => ({ ...prev, ...presetValues }));
    setError(null);
  };

  const handleLoadExample = () => {
    const example = tool.examples[0];
    if (!example) return;
    setInputs((prev) => ({ ...prev, ...example.inputs }));
    setOutput(example.sampleOutput);
    setModeUsedLabel(isHindi ? "उदाहरण प्रीव्यू" : "Example Preview");
    setNotice(null);
    setError(null);
    setIsEditing(false);
  };

  const handleReset = () => {
    setInputs(buildInitialValues(tool));
    setOutput("");
    setError(null);
    setNotice(null);
    setModeUsedLabel(null);
    setIsEditing(false);
  };

  const handleGenerate = async () => {
    if (sessionCount >= siteConfig.features.maxDailySessionGenerations) {
      setError(
        isHindi
          ? "सत्र सीमा पूरी हो गई है। पेज रीफ्रेश करें या टेम्पलेट रीसेट करें।"
          : `Session limit of ${siteConfig.features.maxDailySessionGenerations} generations reached. Refresh the page to reset.`
      );
      return;
    }

    for (const field of tool.fields) {
      if (field.required) {
        const val = inputs[field.name];
        if (typeof val !== "string" || !val.trim()) {
          setError(
            isHindi
              ? `कृपया आवश्यक फ़ील्ड भरें: ${field.label}`
              : `Please fill in the required field: ${field.label}.`
          );
          return;
        }
      }
    }

    setIsLoading(true);
    setError(null);
    setNotice(null);
    setIsEditing(false);

    trackCreatorEvent("tool_started", {
      tool_id: tool.id,
      category: tool.category,
      locale: tool.locale,
      mode,
    });

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toolId: tool.id,
          mode,
          locale: tool.locale,
          inputs,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Generation failed.");
      }

      setOutput(data.output);
      setNotice(data.notice || null);
      setSessionCount((c) => c + 1);

      if (data.modeUsed === "ai") {
        setModeUsedLabel(
          `AI Generated (${data.modelUsed || "Gemini"})`
        );
      } else if (data.modeUsed === "template-fallback") {
        setModeUsedLabel("Template Fallback");
      } else {
        setModeUsedLabel("Structured Template");
      }

      saveRecentHistoryItem({
        id: `${tool.id}-${Date.now()}`,
        toolId: tool.id,
        toolName: tool.name,
        canonicalUrl: tool.canonicalUrl,
        outputPreview: String(data.output).slice(0, 140),
        createdAt: new Date().toISOString(),
      });
      window.dispatchEvent(new Event(STORAGE_EVENT));

      trackCreatorEvent("generation_completed", {
        tool_id: tool.id,
        category: tool.category,
        locale: tool.locale,
        mode: data.modeUsed,
      });
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to generate output.";
      setError(msg);
      trackCreatorEvent("generation_failed", {
        tool_id: tool.id,
        category: tool.category,
        locale: tool.locale,
        mode,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      trackCreatorEvent("output_copied", {
        tool_id: tool.id,
        category: tool.category,
      });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("Could not access clipboard. Select and copy manually.");
    }
  };

  const handleDownload = () => {
    if (!output) return;
    const ext = tool.outputFormatHint === "markdown" ? "md" : "txt";
    downloadTextFile(`${tool.slug}.${ext}`, output);
    trackCreatorEvent("output_downloaded", {
      tool_id: tool.id,
      format: ext,
    });
  };

  const handleToggleFavorite = () => {
    toggleFavoriteToolId(tool.id);
    window.dispatchEvent(new Event(STORAGE_EVENT));
  };

  const handleClearHistory = () => {
    clearRecentHistory();
    window.dispatchEvent(new Event(STORAGE_EVENT));
  };

  return (
    <section
      aria-label="Interactive tool workspace"
      className="cosmo-card overflow-hidden rounded-2xl"
    >
      {/* Top Bar: Presets, Mode Switcher, Favorite & History */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/70 px-4 py-3 sm:px-6 dark:border-[#252B36] dark:bg-[#0A0E17]/90">
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Generation mode"
            className="inline-flex rounded-full border border-slate-200 bg-white p-0.5 dark:border-[#252B36] dark:bg-[#10141E]"
          >
            <button
              type="button"
              onClick={() => setMode("template")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                mode === "template"
                  ? "bg-slate-900 text-white shadow-2xs dark:bg-[#151B26] dark:text-[#F5F5F7]"
                  : "text-slate-600 hover:text-slate-900 dark:text-[#9CA3AF] dark:hover:text-[#F5F5F7]"
              }`}
            >
              {isHindi ? "तुरंत टेम्पलेट" : "Instant Template"}
            </button>
            <button
              type="button"
              onClick={() => setMode("ai")}
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                mode === "ai"
                  ? "bg-[#C9A96E] text-[#050507] shadow-2xs"
                  : "text-slate-600 hover:text-slate-900 dark:text-[#9CA3AF] dark:hover:text-[#F5F5F7]"
              }`}
            >
              <Sparkles className="h-3 w-3" />
              {isHindi ? "AI सुधार (Gemini)" : "AI Refinement"}
            </button>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-[#9CA3AF]">
            {sessionCount}/{siteConfig.features.maxDailySessionGenerations}{" "}
            {isHindi ? "सत्र उपयोग" : "session runs"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {tool.examples.length > 0 && (
            <button
              type="button"
              onClick={handleLoadExample}
              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#C9A96E]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7] dark:hover:bg-[#151B26]"
            >
              {isHindi ? "उदाहरण लोड करें" : "Load Example"}
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowHistory((s) => !s)}
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#C9A96E]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7] dark:hover:bg-[#151B26]"
          >
            <History className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{isHindi ? "इतिहास" : "History"}</span>
          </button>
          <button
            type="button"
            onClick={handleToggleFavorite}
            aria-pressed={isFavorite}
            aria-label={isFavorite ? "Remove from favorites" : "Save tool to favorites"}
            className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              isFavorite
                ? "border-[#C9A96E]/50 bg-[#C9A96E]/15 text-[#a68242] dark:text-[#C9A96E]"
                : "border-slate-200 bg-white text-slate-700 hover:border-[#C9A96E]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7] dark:hover:bg-[#151B26]"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {isFavorite ? (isHindi ? "सेव्ड" : "Saved") : isHindi ? "सेव" : "Save"}
            </span>
          </button>
        </div>
      </div>

      {/* Optional Editable Presets Strip */}
      {tool.presets && tool.presets.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-slate-50/50 px-4 py-2.5 sm:px-6 dark:border-[#252B36] dark:bg-[#050507]/60">
          <span className="text-xs font-medium text-slate-500 dark:text-[#9CA3AF]">
            {isHindi ? "प्रीसेट:" : "Presets:"}
          </span>
          {tool.presets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleApplyPreset(preset.values)}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-[#C9A96E]/60 hover:text-[#a68242] dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#9CA3AF] dark:hover:border-[#C9A96E]/50 dark:hover:text-[#F5F5F7]"
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}

      {/* Optional Local History Drawer */}
      {showHistory && (
        <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 sm:px-6 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
              {isHindi
                ? "हाल ही के परिणाम (केवल आपके ब्राउज़र में सुरक्षित)"
                : "Recent outputs (stored locally in your browser only)"}
            </p>
            {history.length > 0 && (
              <button
                type="button"
                onClick={handleClearHistory}
                className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:underline dark:text-rose-400"
              >
                <Trash2 className="h-3 w-3" />
                {isHindi ? "इतिहास मिटाएं" : "Clear History"}
              </button>
            )}
          </div>
          {history.length === 0 ? (
            <p className="mt-2 text-xs text-slate-500">
              {isHindi ? "अभी कोई इतिहास नहीं है।" : "No recent generations saved yet."}
            </p>
          ) : (
            <ul className="mt-2 space-y-1.5">
              {history.slice(0, 5).map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <span className="truncate text-slate-600 dark:text-slate-300">
                    {item.outputPreview}
                  </span>
                  <span className="shrink-0 text-[11px] text-slate-400">
                    {new Date(item.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Main 2-Column Desktop / Stacked Mobile Split */}
      <div className="grid divide-y divide-slate-200 lg:grid-cols-12 lg:divide-x lg:divide-y-0 dark:divide-[#252B36]">
        {/* Left Panel: Inputs */}
        <div className="space-y-4 p-4 sm:p-6 lg:col-span-5">
          {/* Reusable Multilingual Input/Output Language Controls (for tools without built-in language fields) */}
          {!hasOwnLanguageField && (
            <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:grid-cols-2 dark:border-[#252B36] dark:bg-[#0A0E17]/80">
              <div>
                <label
                  htmlFor={`field-${tool.id}-inputLanguage`}
                  className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:text-[#9CA3AF]"
                >
                  {isHindi ? "इनपुट भाषा" : "Input Language"}
                </label>
                <select
                  id={`field-${tool.id}-inputLanguage`}
                  value={
                    typeof inputs.inputLanguage === "string"
                      ? inputs.inputLanguage
                      : "Auto-detect"
                  }
                  onChange={(e) =>
                    handleFieldChange("inputLanguage", e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-[#0b0f19] focus:border-[#C9A96E] focus:outline-none dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7]"
                >
                  <option value="Auto-detect">Auto-detect</option>
                  {OUTPUT_LANGUAGE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor={`field-${tool.id}-outputLanguage`}
                  className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:text-[#9CA3AF]"
                >
                  {isHindi ? "आउटपुट भाषा" : "Output Language"}
                </label>
                <select
                  id={`field-${tool.id}-outputLanguage`}
                  value={
                    typeof inputs.outputLanguage === "string"
                      ? inputs.outputLanguage
                      : isHindi
                        ? "Hindi"
                        : "English"
                  }
                  onChange={(e) =>
                    handleFieldChange("outputLanguage", e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-[#0b0f19] focus:border-[#C9A96E] focus:outline-none dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7]"
                >
                  {OUTPUT_LANGUAGE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {tool.fields.map((field) => {
            const val = inputs[field.name];
            const id = `field-${tool.id}-${field.name}`;

            if (field.type === "checkbox") {
              return (
                <label
                  key={field.name}
                  htmlFor={id}
                  className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-sm dark:border-slate-800 dark:bg-slate-950/40"
                >
                  <input
                    id={id}
                    type="checkbox"
                    checked={val === true}
                    onChange={(e) => handleFieldChange(field.name, e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-[#C9A96E]"
                  />
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {field.label}
                  </span>
                </label>
              );
            }

            return (
              <div key={field.name}>
                <label
                  htmlFor={id}
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300"
                >
                  {field.label}
                  {field.required && (
                    <span className="ml-1 text-rose-500" aria-hidden="true">
                      *
                    </span>
                  )}
                </label>

                {field.type === "textarea" ? (
                  <textarea
                    id={id}
                    rows={field.rows ?? 3}
                    maxLength={field.maxLength ?? 2000}
                    value={typeof val === "string" ? val : ""}
                    onChange={(e) => handleFieldChange(field.name, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-[#0b0f19] placeholder-slate-400 focus:border-[#C9A96E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C9A96E]/20 dark:border-[#252B36] dark:bg-[#0A0E17] dark:text-[#F5F5F7] dark:placeholder-[#6B7280] dark:focus:bg-[#0A0E17]"
                  />
                ) : field.type === "select" ? (
                  <select
                    id={id}
                    value={typeof val === "string" ? val : ""}
                    onChange={(e) => handleFieldChange(field.name, e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-[#0b0f19] focus:border-[#C9A96E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C9A96E]/20 dark:border-[#252B36] dark:bg-[#0A0E17] dark:text-[#F5F5F7] dark:focus:bg-[#0A0E17]"
                  >
                    {field.options?.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={id}
                    type={field.type === "number" ? "number" : "text"}
                    maxLength={field.maxLength ?? 300}
                    value={typeof val === "string" ? val : ""}
                    onChange={(e) => handleFieldChange(field.name, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-[#0b0f19] placeholder-slate-400 focus:border-[#C9A96E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C9A96E]/20 dark:border-[#252B36] dark:bg-[#0A0E17] dark:text-[#F5F5F7] dark:placeholder-[#6B7280] dark:focus:bg-[#0A0E17]"
                  />
                )}

                {field.helpText && (
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                    {field.helpText}
                  </p>
                )}
              </div>
            );
          })}

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
            >
              {error}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleGenerate}
              disabled={isLoading}
              className="cosmo-btn-gold inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {isHindi ? "तैयार हो रहा है..." : "Generating..."}
                </>
              ) : (
                <>
                  <Wand2 className="h-4 w-4" />
                  {isHindi ? "जेनरेट करें" : "Generate"}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-4 w-4" />
              {isHindi ? "रीसेट" : "Reset"}
            </button>
          </div>
        </div>

        {/* Right Panel: Output & Export */}
        <div className="flex flex-col justify-between p-4 sm:p-6 lg:col-span-7">
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {isHindi ? "जेनरेट किया गया आउटपुट" : "Generated Output"}
                </h2>
                {modeUsedLabel && (
                  <span className="rounded-full border border-[#C9A96E]/35 bg-[#C9A96E]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#a68242] dark:text-[#C9A96E]">
                    {modeUsedLabel}
                  </span>
                )}
              </div>

              {output && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleGenerate}
                    disabled={isLoading}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    {isHindi ? "पुनः बनाएं" : "Regenerate"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing((e) => !e)}
                    aria-pressed={isEditing}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                      isEditing
                        ? "border-[#C9A96E]/60 bg-[#C9A96E]/15 text-[#a68242] dark:text-[#C9A96E]"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    }`}
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    {isEditing ? (isHindi ? "पूर्वावलोकन" : "Done") : isHindi ? "संपादित करें" : "Edit"}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        {isHindi ? "कॉपी हुआ" : "Copied"}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        {isHindi ? "कॉपी" : "Copy"}
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {isHindi ? "डाउनलोड" : "Download"}
                  </button>
                </div>
              )}
            </div>

            {notice && (
              <div className="mb-3 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-300">
                {notice}
              </div>
            )}

            {!output ? (
              <div className="flex min-h-[280px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/50 p-6 text-center dark:border-[#252B36] dark:bg-[#050507]/70">
                <Sparkles className="h-7 w-7 text-[#C9A96E]" />
                <p className="mt-3 text-sm font-medium text-slate-700 dark:text-[#F5F5F7]">
                  {isHindi
                    ? "बाएं पैनल में विवरण भरें और 'जेनरेट करें' पर क्लिक करें"
                    : "Fill in your inputs and click Generate to build your result"}
                </p>
                <p className="mt-1 max-w-md text-xs text-slate-500 dark:text-[#9CA3AF]">
                  {isHindi
                    ? "तुरंत संरचना के लिए टेम्पलेट मोड चुनें, या उदाहरण देखने के लिए 'उदाहरण लोड करें' दबाएं।"
                    : "Use Instant Template for zero-latency structured output, or click Load Example to inspect a complete workflow."}
                </p>
              </div>
            ) : isEditing ? (
              <textarea
                aria-label="Edit generated output"
                value={output}
                onChange={(e) => setOutput(e.target.value)}
                rows={14}
                className="w-full rounded-xl border border-[#C9A96E]/60 bg-white p-4 font-mono text-xs leading-relaxed text-[#0b0f19] focus:outline-none focus:ring-2 focus:ring-[#C9A96E]/20 dark:bg-[#050507] dark:text-[#F5F5F7]"
              />
            ) : (
              <pre className="min-h-[280px] max-h-[520px] overflow-y-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 custom-scrollbar dark:border-[#252B36] dark:bg-[#050507] dark:text-[#E5E7EB]">
                {output}
              </pre>
            )}
          </div>

          <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
            {isHindi
              ? "नोट: टेम्पलेट मोड सीधे नियम-आधारित संरचना तैयार करता है; AI सुधार मोड सर्वर API उपलब्ध होने पर Gemini का उपयोग करता है।"
              : "Template mode compiles structured drafts locally on our server without external AI calls; AI Refinement invokes Gemini when configured."}
          </p>
        </div>
      </div>
    </section>
  );
}
