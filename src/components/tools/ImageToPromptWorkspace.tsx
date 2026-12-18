"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Download,
  Image as ImageIcon,
  Loader2,
  RotateCcw,
  Upload,
  Wand2,
} from "lucide-react";
import type { ToolDefinition } from "@/types/tool";
import { downloadTextFile } from "@/lib/utils";
import { trackCreatorEvent } from "@/lib/analytics/events";

interface ImageMetrics {
  width: number;
  height: number;
  aspectRatioLabel: string;
  colors: string[];
}

function simplifyRatio(w: number, h: number): string {
  const ratio = w / h;
  if (Math.abs(ratio - 16 / 9) < 0.08) return "16:9";
  if (Math.abs(ratio - 9 / 16) < 0.08) return "9:16";
  if (Math.abs(ratio - 4 / 5) < 0.06) return "4:5";
  if (Math.abs(ratio - 1) < 0.05) return "1:1";
  if (Math.abs(ratio - 3 / 2) < 0.06) return "3:2";
  return `${w}x${h}`;
}

function rgbToHex(r: number, g: number, b: number): string {
  return (
    "#" +
    [r, g, b]
      .map((x) => Math.max(0, Math.min(255, x)).toString(16).padStart(2, "0"))
      .join("")
  );
}

export function ImageToPromptWorkspace({ tool }: { tool: ToolDefinition }) {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<ImageMetrics | null>(null);
  const [hasPermission, setHasPermission] = useState(false);
  const [targetFormat, setTargetFormat] = useState(
    "Natural Descriptive (Imagen / Flux / Veo)"
  );
  const [focusNotes, setFocusNotes] = useState("");
  const [output, setOutput] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const inspectImage = (selectedFile: File) => {
    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return objectUrl;
    });

    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const sampleSize = 16;
      canvas.width = sampleSize;
      canvas.height = sampleSize;
      const ctx = canvas.getContext("2d");
      const colors: string[] = [];

      if (ctx) {
        ctx.drawImage(img, 0, 0, sampleSize, sampleSize);
        const pts = [
          [4, 4],
          [11, 4],
          [4, 11],
          [11, 11],
        ];
        for (const [x, y] of pts) {
          const px = ctx.getImageData(x, y, 1, 1).data;
          colors.push(rgbToHex(px[0], px[1], px[2]));
        }
      }

      setMetrics({
        width: img.naturalWidth,
        height: img.naturalHeight,
        aspectRatioLabel: simplifyRatio(img.naturalWidth, img.naturalHeight),
        colors: Array.from(new Set(colors)),
      });
    };
    img.src = objectUrl;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    setError(null);
    if (!selected) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(selected.type)) {
      setError("Please select a JPG, PNG, or WebP image file.");
      return;
    }
    if (selected.size > 4 * 1024 * 1024) {
      setError("Maximum allowed image size is 4 MB.");
      return;
    }

    setFile(selected);
    inspectImage(selected);
  };

  const handleReset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl(null);
    setMetrics(null);
    setHasPermission(false);
    setFocusNotes("");
    setOutput("");
    setNotice(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError("Please upload a reference image first.");
      return;
    }
    if (!hasPermission) {
      setError("Please confirm you own or have permission to analyze this image.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setNotice(null);

    try {
      const formData = new FormData();
      formData.append("image", file);
      formData.append("hasPermission", "true");
      formData.append("targetFormat", targetFormat);
      formData.append("focusNotes", focusNotes);
      if (metrics?.colors.length) {
        formData.append("dominantColors", metrics.colors.join(", "));
      }
      if (metrics?.aspectRatioLabel) {
        formData.append("aspectRatioLabel", metrics.aspectRatioLabel);
      }

      const res = await fetch("/api/image-to-prompt", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Image analysis failed.");

      setOutput(data.output);
      setNotice(data.notice || null);
      trackCreatorEvent("generation_completed", {
        tool_id: tool.id,
        category: tool.category,
        mode: data.modeUsed,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze image.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    trackCreatorEvent("output_copied", { tool_id: tool.id });
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      aria-label="Image to Prompt Workspace"
      className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/75"
    >
      <div className="grid divide-y divide-slate-200 lg:grid-cols-12 lg:divide-x lg:divide-y-0 dark:divide-slate-800">
        <div className="space-y-4 p-4 sm:p-6 lg:col-span-5">
          <div>
            <label
              htmlFor="img-upload-input"
              className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/60 p-6 text-center transition-colors hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-950/40"
            >
              <Upload className="h-6 w-6 text-indigo-500" />
              <span className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
                {file ? file.name : "Choose JPG, PNG, or WebP (max 4 MB)"}
              </span>
              <span className="mt-1 text-xs text-slate-500">
                Processed in memory and discarded immediately after generation
              </span>
              <input
                id="img-upload-input"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
          </div>

          {previewUrl && metrics && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt="Uploaded reference preview"
                className="max-h-44 w-full rounded-lg object-contain"
              />
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
                <span>
                  {metrics.width}×{metrics.height} ({metrics.aspectRatioLabel})
                </span>
                <div className="flex items-center gap-1.5">
                  {metrics.colors.map((hex) => (
                    <span
                      key={hex}
                      title={hex}
                      className="inline-block h-4 w-4 rounded-full border border-slate-300 dark:border-slate-600"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor="img-target-format"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300"
            >
              Target Generator Style
            </label>
            <select
              id="img-target-format"
              value={targetFormat}
              onChange={(e) => setTargetFormat(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100"
            >
              <option value="Natural Descriptive (Imagen / Flux / Veo)">
                Natural Descriptive (Imagen / Flux / Veo)
              </option>
              <option value="Midjourney v6/v7 Style">Midjourney Style + Parameters</option>
              <option value="Video Motion Ready (Google Flow / Veo)">
                Video Motion Ready (Flow / Veo)
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor="img-focus-notes"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300"
            >
              Optional Emphasis Notes
            </label>
            <textarea
              id="img-focus-notes"
              rows={2}
              maxLength={400}
              value={focusNotes}
              onChange={(e) => setFocusNotes(e.target.value)}
              placeholder="e.g., Focus on camera lens, material texture, or soft side lighting"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100"
            />
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-300">
            <input
              type="checkbox"
              checked={hasPermission}
              onChange={(e) => {
                setHasPermission(e.target.checked);
                if (error) setError(null);
              }}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600"
            />
            <span>
              I confirm that I own or have explicit permission to analyze this image and that it contains no non-consensual likenesses or private sensitive data.
            </span>
          </label>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
            >
              {error}
            </div>
          )}

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleAnalyze}
              disabled={isLoading}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Wand2 className="h-4 w-4" />
                  Analyze Image
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Extracted Visual Prompt
            </h2>
            {output && (
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </button>
                <button
                  type="button"
                  onClick={() => downloadTextFile("image-prompt.txt", output)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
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
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/50 p-6 text-center dark:border-slate-700 dark:bg-slate-950/30">
              <ImageIcon className="h-7 w-7 text-indigo-500/70" />
              <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                Upload a permitted JPG, PNG, or WebP image to generate a prompt.
              </p>
              <p className="mt-1 max-w-md text-xs text-slate-500">
                Client inspection extracts aspect ratio and color swatches before optional Gemini Vision analysis on the server.
              </p>
            </div>
          ) : (
            <pre className="min-h-[300px] whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
              {output}
            </pre>
          )}
        </div>
      </div>
    </section>
  );
}
