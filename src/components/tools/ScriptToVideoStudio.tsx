"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  CopyPlus,
  Download,
  Loader2,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Wand2,
} from "lucide-react";
import type { ToolDefinition } from "@/types/tool";
import type { SceneItem } from "@/lib/ai/templates/video-builders";
import { downloadTextFile } from "@/lib/utils";
import { trackCreatorEvent } from "@/lib/analytics/events";

export function ScriptToVideoStudio({ tool }: { tool: ToolDefinition }) {
  const [scriptText, setScriptText] = useState("");
  const [visualStyle, setVisualStyle] = useState("Cinematic documentary photography");
  const [aspectRatio, setAspectRatio] = useState("16:9");
  const [clipDuration, setClipDuration] = useState("8s");
  const [mode, setMode] = useState<"template" | "ai">("template");
  const [scenes, setScenes] = useState<SceneItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (overrideScript?: string) => {
    const activeScript = overrideScript ?? scriptText;
    if (!activeScript.trim()) {
      setError("Please paste a video script or beat outline first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setNotice(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toolId: tool.id,
          mode,
          locale: "en",
          inputs: {
            scriptText: activeScript,
            visualStyle,
            aspectRatio,
            clipDuration,
          },
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Scene generation failed.");

      let parsedScenes: SceneItem[] = [];
      try {
        const cleanJson = String(data.output)
          .replace(/^```json\s*/i, "")
          .replace(/```$/i, "")
          .trim();
        const parsed = JSON.parse(cleanJson);
        if (Array.isArray(parsed.scenes)) {
          parsedScenes = parsed.scenes;
        }
      } catch {
        throw new Error("Could not parse structured scene JSON. Try Template mode or shorten input.");
      }

      setScenes(parsedScenes);
      setNotice(data.notice || null);
      trackCreatorEvent("generation_completed", {
        tool_id: tool.id,
        category: tool.category,
        mode: data.modeUsed,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to build scenes.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadExample = () => {
    const ex = tool.examples[0];
    if (!ex) return;
    const sampleScript = String(ex.inputs.scriptText ?? "");
    setScriptText(sampleScript);
    setVisualStyle(String(ex.inputs.visualStyle ?? visualStyle));
    setAspectRatio(String(ex.inputs.aspectRatio ?? aspectRatio));
    setClipDuration(String(ex.inputs.clipDuration ?? clipDuration));
    void handleGenerate(sampleScript);
  };

  const handleReset = () => {
    setScriptText("");
    setScenes([]);
    setError(null);
    setNotice(null);
  };

  const updateScene = (index: number, key: keyof SceneItem, value: string) => {
    setScenes((prev) =>
      prev.map((scene, i) => (i === index ? { ...scene, [key]: value } : scene))
    );
  };

  const moveScene = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= scenes.length) return;
    setScenes((prev) => {
      const copy = [...prev];
      const [moved] = copy.splice(index, 1);
      copy.splice(target, 0, moved);
      return copy.map((s, idx) => ({ ...s, sceneNumber: idx + 1 }));
    });
  };

  const duplicateScene = (index: number) => {
    setScenes((prev) => {
      const copy = [...prev];
      const orig = copy[index];
      copy.splice(index + 1, 0, {
        ...orig,
        id: `scene-${Date.now()}`,
      });
      return copy.map((s, idx) => ({ ...s, sceneNumber: idx + 1 }));
    });
  };

  const deleteScene = (index: number) => {
    setScenes((prev) =>
      prev
        .filter((_, i) => i !== index)
        .map((s, idx) => ({ ...s, sceneNumber: idx + 1 }))
    );
  };

  const addBlankScene = () => {
    setScenes((prev) => [
      ...prev,
      {
        id: `scene-${Date.now()}`,
        sceneNumber: prev.length + 1,
        duration: clipDuration,
        sceneDescription: "",
        visualPrompt: "",
        cameraMovement: "Eye-level medium shot",
        characterDetails: "",
        narration: "",
        dialogue: "",
        soundEffects: "",
        transition: "Clean straight cut",
      },
    ]);
  };

  const buildTxtExport = () =>
    scenes
      .map(
        (s) =>
          `=== SCENE ${s.sceneNumber} (${s.duration}) ===\nDescription: ${s.sceneDescription}\nVisual Prompt: ${s.visualPrompt}\nCamera: ${s.cameraMovement}\nCharacter Details: ${s.characterDetails}\nNarration: ${s.narration}\nDialogue: ${s.dialogue || "None"}\nSFX: ${s.soundEffects}\nTransition: ${s.transition}`
      )
      .join("\n\n");

  const handleCopyTxt = async () => {
    if (!scenes.length) return;
    await navigator.clipboard.writeText(buildTxtExport());
    setCopied(true);
    trackCreatorEvent("output_copied", { tool_id: tool.id });
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      aria-label="Script-to-Video Scene Studio"
      className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/75"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 sm:px-6 dark:border-slate-800">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setMode("template")}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
              mode === "template"
                ? "bg-white text-slate-900 shadow-2xs dark:bg-slate-900 dark:text-white"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            Instant Scene Split
          </button>
          <button
            type="button"
            onClick={() => setMode("ai")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium ${
              mode === "ai"
                ? "bg-indigo-600 text-white"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <Sparkles className="h-3 w-3" />
            AI Scene Director
          </button>
        </div>

        <button
          type="button"
          onClick={handleLoadExample}
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Load Example Script
        </button>
      </div>

      <div className="grid divide-y divide-slate-200 lg:grid-cols-12 lg:divide-x lg:divide-y-0 dark:divide-slate-800">
        {/* Input Controls */}
        <div className="space-y-4 p-4 sm:p-6 lg:col-span-4">
          <div>
            <label
              htmlFor="s2v-script"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300"
            >
              Video Script / Narration *
            </label>
            <textarea
              id="s2v-script"
              rows={8}
              maxLength={5000}
              value={scriptText}
              onChange={(e) => {
                setScriptText(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Paste paragraphs or distinct narrative beats separated by blank lines..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100"
            />
          </div>

          <div>
            <label
              htmlFor="s2v-style"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300"
            >
              Visual Style
            </label>
            <select
              id="s2v-style"
              value={visualStyle}
              onChange={(e) => setVisualStyle(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100"
            >
              <option value="Cinematic documentary photography">Cinematic Documentary</option>
              <option value="Warm editorial storytelling film">Editorial Storytelling</option>
              <option value="Clean minimalist 3D explainer">Clean 3D Explainer</option>
              <option value="Historical archive & atmospheric reenactment">Historical Documentary</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="s2v-ar"
                className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300"
              >
                Aspect Ratio
              </label>
              <select
                id="s2v-ar"
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100"
              >
                <option value="16:9">16:9</option>
                <option value="9:16">9:16</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="s2v-dur"
                className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300"
              >
                Clip Length
              </label>
              <select
                id="s2v-dur"
                value={clipDuration}
                onChange={(e) => setClipDuration(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100"
              >
                <option value="8s">8s</option>
                <option value="6s">6s</option>
                <option value="4s">4s</option>
              </select>
            </div>
          </div>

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
              onClick={() => handleGenerate()}
              disabled={isLoading}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Splitting...
                </>
              ) : (
                <>
                  <Wand2 className="h-4 w-4" />
                  Break Into Scenes
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </div>

        {/* Interactive Scene Workspace */}
        <div className="p-4 sm:p-6 lg:col-span-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Editable Scene Breakdown ({scenes.length} {scenes.length === 1 ? "scene" : "scenes"})
            </h2>

            {scenes.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={addBlankScene}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Scene
                </button>
                <button
                  type="button"
                  onClick={handleCopyTxt}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied" : "Copy All"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    downloadTextFile("script-scenes.txt", buildTxtExport());
                    trackCreatorEvent("output_downloaded", { tool_id: tool.id, format: "txt" });
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <Download className="h-3.5 w-3.5" />
                  TXT
                </button>
                <button
                  type="button"
                  onClick={() => {
                    downloadTextFile(
                      "script-scenes.json",
                      JSON.stringify({ scenes }, null, 2),
                      "application/json;charset=utf-8"
                    );
                    trackCreatorEvent("output_downloaded", { tool_id: tool.id, format: "json" });
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700"
                >
                  <Download className="h-3.5 w-3.5" />
                  JSON
                </button>
              </div>
            )}
          </div>

          {notice && (
            <div className="mb-3 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-300">
              {notice}
            </div>
          )}

          {scenes.length === 0 ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/50 p-6 text-center dark:border-slate-700 dark:bg-slate-950/30">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Paste a script or click &ldquo;Load Example Script&rdquo; to generate editable scene cards.
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Each scene card lets you edit prompts, camera motion, dialogue, SFX, and transitions before exporting to TXT or JSON.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {scenes.map((scene, idx) => (
                <article
                  key={scene.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      Scene {scene.sceneNumber}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveScene(idx, -1)}
                        disabled={idx === 0}
                        aria-label={`Move scene ${scene.sceneNumber} up`}
                        className="rounded p-1 text-slate-500 hover:bg-slate-200 disabled:opacity-30 dark:hover:bg-slate-800"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveScene(idx, 1)}
                        disabled={idx === scenes.length - 1}
                        aria-label={`Move scene ${scene.sceneNumber} down`}
                        className="rounded p-1 text-slate-500 hover:bg-slate-200 disabled:opacity-30 dark:hover:bg-slate-800"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => duplicateScene(idx)}
                        aria-label={`Duplicate scene ${scene.sceneNumber}`}
                        className="rounded p-1 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
                      >
                        <CopyPlus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteScene(idx)}
                        aria-label={`Delete scene ${scene.sceneNumber}`}
                        className="rounded p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                        Duration
                      </label>
                      <input
                        type="text"
                        value={scene.duration}
                        onChange={(e) => updateScene(idx, "duration", e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                        Camera Movement
                      </label>
                      <input
                        type="text"
                        value={scene.cameraMovement}
                        onChange={(e) => updateScene(idx, "cameraMovement", e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                        Visual Prompt (Ready for Veo / Flow)
                      </label>
                      <textarea
                        rows={2}
                        value={scene.visualPrompt}
                        onChange={(e) => updateScene(idx, "visualPrompt", e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                        Scene Description
                      </label>
                      <input
                        type="text"
                        value={scene.sceneDescription}
                        onChange={(e) => updateScene(idx, "sceneDescription", e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                        Character Details
                      </label>
                      <input
                        type="text"
                        value={scene.characterDetails}
                        onChange={(e) => updateScene(idx, "characterDetails", e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                        Narration
                      </label>
                      <input
                        type="text"
                        value={scene.narration}
                        onChange={(e) => updateScene(idx, "narration", e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                        Dialogue (Optional)
                      </label>
                      <input
                        type="text"
                        value={scene.dialogue}
                        onChange={(e) => updateScene(idx, "dialogue", e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                        Sound Effects (SFX)
                      </label>
                      <input
                        type="text"
                        value={scene.soundEffects}
                        onChange={(e) => updateScene(idx, "soundEffects", e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                        Transition Suggestion
                      </label>
                      <input
                        type="text"
                        value={scene.transition}
                        onChange={(e) => updateScene(idx, "transition", e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
