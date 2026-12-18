import { describe, expect, it } from "vitest";
import { getPublishedTools, getToolById } from "@/data/tools";
import { compileToolTemplate } from "@/lib/ai/templates";
import { buildScriptToVideoScenes } from "@/lib/ai/templates/video-builders";
import { countWords, formatSecondsToMMSS } from "@/lib/utils";

describe("Template Compilers Across All 5 Categories", () => {
  it("compiles realistic output for every published tool using its first example inputs", () => {
    for (const tool of getPublishedTools()) {
      if (tool.workspaceType === "duration-calculator") continue;
      if (tool.workspaceType === "image-to-prompt") continue;
      const sampleInputs = tool.examples[0]?.inputs ?? {};
      const out = compileToolTemplate(tool, sampleInputs);
      expect(typeof out).toBe("string");
      expect(out.trim().length).toBeGreaterThan(40);
    }
  });

  it("Google Flow & Veo 3.1 compilers enforce positive reframing and audio layers", () => {
    const veo = getToolById("veo-prompt-generator")!;
    const output = compileToolTemplate(veo, {
      modelPreset: "Veo 3.1 Standard (High Fidelity / Audio)",
      subject: "A courier on a bicycle",
      action: "pedals across a cobblestone bridge",
      environment: "Foggy morning riverside",
      aspectRatio: "16:9",
      duration: "8s",
      dialogue: 'She calls out, "Clear the lane!"',
      sfx: "Brass bicycle bell ringing twice",
      ambientAudio: "River current and soft city hum",
      exclusions: "cars, billboards",
    });

    expect(output).toContain("aspectRatio=16:9, durationSeconds=8");
    expect(output).toContain("completely free of cars, billboards");
    expect(output).toContain("Dialogue:");
    expect(output).toContain("SFX: Brass bicycle bell ringing twice");
    expect(output).toContain("Ambient noise:");
  });

  it("Script-to-Video breaks multi-paragraph scripts into editable scene objects", () => {
    const scenes = buildScriptToVideoScenes({
      scriptText: "Scene one narration.\n\nScene two narration.\n\nScene three narration.",
      visualStyle: "Cinematic documentary photography",
      aspectRatio: "16:9",
      clipDuration: "8s",
    });
    expect(scenes).toHaveLength(3);
    expect(scenes[0].sceneNumber).toBe(1);
    expect(scenes[0].duration).toBe("8s");
    expect(scenes[0].visualPrompt).toContain("16:9 framing");
    expect(scenes[2].transition).toContain("Fade out");
  });

  it("Hindi Video Prompt generator preserves English cinematography + optional Hindi dialogue", () => {
    const hiPrompt = getToolById("hindi-video-prompt-generator")!;
    const out = compileToolTemplate(hiPrompt, {
      hindiScene: "सुबह के कोहरे में नाव वाला",
      cameraStyle: "Eye-level medium tracking shot",
      lightingMood: "Soft golden sunrise light through morning mist",
      hindiDialogue: "सब तैयार है।",
      aspectRatio: "16:9",
    });
    expect(out).toContain("English Visual Prompt");
    expect(out).toContain("Eye-level medium tracking shot");
    expect(out).toContain("सब तैयार है।");
  });

  it("counts English and Devanagari words accurately for duration calculations", () => {
    expect(countWords("One two three four five")).toBe(5);
    expect(countWords("सुबह के समय नदी किनारे एक शांत दृश्य")).toBe(8);
    expect(formatSecondsToMMSS(125)).toBe("2:05");
  });
});
