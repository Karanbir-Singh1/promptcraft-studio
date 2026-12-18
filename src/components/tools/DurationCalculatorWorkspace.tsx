"use client";

import { useMemo, useState } from "react";
import { Check, Clock, Copy, RotateCcw } from "lucide-react";
import { countWords, formatSecondsToMMSS } from "@/lib/utils";

const PACE_PRESETS = [
  { id: "doc", label: "Documentary (125 WPM)", wpm: 125 },
  { id: "conv", label: "Conversational YouTube (148 WPM)", wpm: 148 },
  { id: "shorts", label: "Fast Shorts / Reels (168 WPM)", wpm: 168 },
  { id: "hindi-doc", label: "Hindi / Hinglish Clear Narration (130 WPM)", wpm: 130 },
];

const SAMPLE_SCRIPT =
  "For over a century, remote coastal lighthouses relied on keepers climbing spiral stone stairs every night to trim oil wicks.\n\nIn the 1960s, automated Fresnel lenses and solar-powered beacons began replacing solitary keepers across treacherous headlands.\n\nToday, only a handful of heritage towers still carry the brass clockwork mechanisms that guided wooden ships safely home.";

export function DurationCalculatorWorkspace() {
  const [script, setScript] = useState("");
  const [wpm, setWpm] = useState(148);
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const words = countWords(script);
    const chars = script.trim().length;
    const totalSeconds = words > 0 ? Math.round((words / wpm) * 60) : 0;
    const clips6s = totalSeconds > 0 ? Math.ceil(totalSeconds / 6) : 0;
    const clips8s = totalSeconds > 0 ? Math.ceil(totalSeconds / 8) : 0;
    const fitsShorts = totalSeconds > 0 && totalSeconds <= 58;
    return {
      words,
      chars,
      totalSeconds,
      formattedTime: formatSecondsToMMSS(totalSeconds),
      clips6s,
      clips8s,
      fitsShorts,
    };
  }, [script, wpm]);

  const handleCopySummary = async () => {
    const summary = `Script Words: ${stats.words}\nSpeaking Rate: ${wpm} WPM\nEstimated Duration: ${stats.formattedTime} (${stats.totalSeconds}s)\n6s Clips Needed: ${stats.clips6s}\n8s Clips Needed: ${stats.clips8s}`;
    await navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      aria-label="Video Script Duration Calculator"
      className="cosmo-card overflow-hidden rounded-2xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/70 px-4 py-3 sm:px-6 dark:border-[#252B36] dark:bg-[#0A0E17]/90">
        <div className="flex flex-wrap items-center gap-2">
          {PACE_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setWpm(p.wpm)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                wpm === p.wpm
                  ? "bg-[#C9A96E] text-[#050507]"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-[#C9A96E]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#9CA3AF] dark:hover:text-[#F5F5F7]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setScript(SAMPLE_SCRIPT)}
          className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#C9A96E]/50 dark:border-[#252B36] dark:bg-[#10141E] dark:text-[#F5F5F7] dark:hover:bg-[#151B26]"
        >
          Load Sample Script
        </button>
      </div>

      <div className="grid divide-y divide-slate-200 lg:grid-cols-12 lg:divide-x lg:divide-y-0 dark:divide-[#252B36]">
        <div className="space-y-4 p-4 sm:p-6 lg:col-span-7">
          <label
            htmlFor="duration-script-input"
            className="block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300"
          >
            Paste English, Hindi (देवनागरी), or Hinglish Script
          </label>
          <textarea
            id="duration-script-input"
            rows={11}
            value={script}
            onChange={(e) => setScript(e.target.value)}
            placeholder="Paste your voice-over or YouTube script here to calculate exact runtime..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm leading-relaxed text-[#0b0f19] placeholder-slate-400 focus:border-[#C9A96E] focus:bg-white focus:outline-none dark:border-[#252B36] dark:bg-[#0A0E17] dark:text-[#F5F5F7]"
          />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                <label htmlFor="wpm-slider">Speaking Pace</label>
                <span>{wpm} words/min</span>
              </div>
              <input
                id="wpm-slider"
                type="range"
                min={90}
                max={220}
                step={2}
                value={wpm}
                onChange={(e) => setWpm(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#C9A96E]"
              />
            </div>

            <button
              type="button"
              onClick={() => setScript("")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear Script
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between p-4 sm:p-6 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Timing &amp; Scene Estimate
              </h2>
              <button
                type="button"
                onClick={handleCopySummary}
                disabled={stats.words === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy Summary"}
              </button>
            </div>

            <div className="rounded-2xl border border-[#C9A96E]/35 bg-[#C9A96E]/10 p-5 dark:bg-[#0A0E17]">
              <div className="flex items-center gap-2 text-xs font-medium text-[#a68242] dark:text-[#C9A96E]">
                <Clock className="h-4 w-4" />
                Estimated Speaking Runtime
              </div>
              <div className="mt-2 text-4xl font-bold tracking-tight text-[#0b0f19] dark:text-[#F5F5F7]">
                {stats.formattedTime}
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-[#9CA3AF]">
                {stats.totalSeconds} seconds at {wpm} WPM
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                <div className="text-xs text-slate-500 dark:text-slate-400">Word Count</div>
                <div className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                  {stats.words}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                <div className="text-xs text-slate-500 dark:text-slate-400">Characters</div>
                <div className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                  {stats.chars}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                <div className="text-xs text-slate-500 dark:text-slate-400">8s AI Clips (Veo)</div>
                <div className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                  {stats.clips8s}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                <div className="text-xs text-slate-500 dark:text-slate-400">6s AI Clips</div>
                <div className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                  {stats.clips6s}
                </div>
              </div>
            </div>

            {stats.words > 0 && (
              <div
                className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                  stats.fitsShorts
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-300"
                    : "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-300"
                }`}
              >
                {stats.fitsShorts
                  ? "Shorts / Reels Check: Fits cleanly within the 60-second vertical limit."
                  : "Shorts / Reels Check: Exceeds 58 seconds—trim ~" +
                    Math.max(1, stats.words - Math.floor((55 / 60) * wpm)) +
                    " words for Shorts."}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
