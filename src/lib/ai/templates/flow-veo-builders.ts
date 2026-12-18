type InputMap = Record<string, string | boolean>;

function str(inputs: InputMap, key: string, fallback = ""): string {
  const v = inputs[key];
  return typeof v === "string" && v.trim() ? v.trim() : fallback;
}

function reframePositiveExclusions(rawExclusions: string): string {
  if (!rawExclusions.trim()) return "";
  return `maintaining a clean, uncluttered frame completely free of ${rawExclusions.trim()}`;
}

export function buildFlowVeoOutput(
  toolId: string,
  inputs: InputMap
): string {
  switch (toolId) {
    case "google-flow-prompt-generator": {
      const mode = str(inputs, "workflowMode", "Text-to-Video (Scenebuilder)");
      const subject = str(inputs, "subject", "A creator working at a wooden desk");
      const action = str(inputs, "action", "turns pages in a linen notebook");
      const environment = str(inputs, "environment", "quiet sunlit studio");
      const visualStyle = str(inputs, "visualStyle", "Photorealistic live-action cinema");
      const lighting = str(inputs, "lighting", "soft directional window light");
      const cameraAngle = str(inputs, "cameraAngle", "Eye-level medium shot");
      const cameraMovement = str(inputs, "cameraMovement", "Slow dolly push-in");
      const lens = str(inputs, "lensComposition", "50mm prime lens, shallow depth of field");
      const aspectRatio = str(inputs, "aspectRatio", "16:9");
      const duration = str(inputs, "duration", "8s");
      const startFrame = str(inputs, "startFrameNote");
      const endFrame = str(inputs, "endFrameNote");
      const dialogue = str(inputs, "dialogue");
      const sfx = str(inputs, "sfx");
      const ambient = str(inputs, "ambientAudio");
      const exclusions = reframePositiveExclusions(str(inputs, "exclusions"));

      const lines: string[] = [
        `[Google Flow Prompt — ${mode} | Platform Settings: aspectRatio=${aspectRatio}, duration=${duration}]`,
        "",
        `${cameraAngle} with a ${cameraMovement.toLowerCase()}, ${lens}. ${subject} ${action}, set in ${environment}. ${visualStyle}; ${lighting}${exclusions ? `, ${exclusions}` : ""}.`,
      ];

      if (startFrame || endFrame) {
        lines.push("");
        lines.push("[Frames-to-Video Keyframe Transition]");
        if (startFrame) lines.push(`Start Frame State: ${startFrame}`);
        if (endFrame) lines.push(`End Frame Target: ${endFrame}`);
      }

      if (dialogue || sfx || ambient) {
        lines.push("");
        if (dialogue) lines.push(`Dialogue: ${dialogue}`);
        if (sfx) lines.push(`SFX: ${sfx}`);
        if (ambient) lines.push(`Ambient noise: ${ambient}`);
      }

      if (mode.includes("Ingredients")) {
        lines.push("");
        lines.push("Tip: Attach clean plain-background Ingredient reference images in Flow and keep duration at 8s.");
      }

      return lines.join("\n");
    }

    case "veo-prompt-generator": {
      const preset = str(inputs, "modelPreset", "Veo 3.1 Standard");
      const subject = str(inputs, "subject", "A craftsman in a workshop");
      const action = str(inputs, "action", "shapes warm metal steadily");
      const environment = str(inputs, "environment", "brick studio with sunlit windows");
      const style = str(inputs, "visualStyle", "Naturalistic 35mm documentary cinema");
      const lighting = str(inputs, "lighting", "soft directional sidelight");
      const angle = str(inputs, "cameraAngle", "Medium close-up");
      const move = str(inputs, "cameraMovement", "Slow dolly push-in");
      const lens = str(inputs, "lensComposition", "50mm prime lens");
      const aspectRatio = str(inputs, "aspectRatio", "16:9");
      const duration = str(inputs, "duration", "8s");
      const dialogue = str(inputs, "dialogue");
      const sfx = str(inputs, "sfx");
      const ambient = str(inputs, "ambientAudio");
      const exclusions = reframePositiveExclusions(str(inputs, "exclusions"));

      const durationNum = duration.replace("s", "");
      const out: string[] = [
        `[${preset} | API Params: aspectRatio=${aspectRatio}, durationSeconds=${durationNum}]`,
        "",
        `${angle}, ${move.toLowerCase()}, ${lens}. ${subject} ${action} inside ${environment}. ${style}; ${lighting}${exclusions ? `, ${exclusions}` : ""}.`,
      ];

      if (dialogue || sfx || ambient) {
        out.push("");
        if (dialogue) out.push(`Dialogue: ${dialogue}`);
        if (sfx) out.push(`SFX: ${sfx}`);
        if (ambient) out.push(`Ambient noise: ${ambient}`);
      }
      return out.join("\n");
    }

    case "veo-dialogue-prompt-generator": {
      const speakerOne = str(inputs, "speakerOne", "A presenter in casual studio attire");
      const lineOne = str(inputs, "lineOne", "Here is the one change that makes every shot feel grounded.");
      const deliveryOne = str(inputs, "deliveryOne", "calmly and warmly");
      const speakerTwo = str(inputs, "speakerTwo");
      const lineTwo = str(inputs, "lineTwo");
      const setting = str(inputs, "setting", "warmly lit studio desk with soft depth of field");
      const aspectRatio = str(inputs, "aspectRatio", "16:9");
      const sfx = str(inputs, "sfx");
      const ambient = str(inputs, "ambientAudio", "clean indoor room tone");

      const words = `${lineOne} ${lineTwo}`.trim().split(/\s+/).filter(Boolean).length;
      const lines = [
        `[Veo 3.1 Dialogue Prompt | Platform Settings: ${aspectRatio}, 8s | Spoken Words: ${words}]`,
        "",
        `Medium close-up at eye level, steady tripod framing with shallow depth of field. In a ${setting}, ${speakerOne} looks forward naturally and says ${deliveryOne}: "${lineOne.replace(/^"|"$/g, "")}"`,
      ];

      if (speakerTwo && lineTwo) {
        lines.push(
          `Beside them, ${speakerTwo} responds smoothly: "${lineTwo.replace(/^"|"$/g, "")}"`
        );
      }

      lines.push("");
      if (sfx) lines.push(`SFX: ${sfx}`);
      if (ambient) lines.push(`Ambient noise: ${ambient}`);
      if (words > 20) {
        lines.push("");
        lines.push("Pacing Note: Your dialogue exceeds 20 words; consider trimming 3–5 words so speech finishes comfortably inside 8 seconds.");
      }

      return lines.join("\n");
    }

    case "character-consistency-prompt": {
      const name = str(inputs, "characterName", "Lead Character");
      const traits = str(inputs, "physicalTraits", "late 20s, distinctive hairstyle");
      const wardrobe = str(inputs, "wardrobe", "tailored olive jacket over dark crewneck");
      const props = str(inputs, "props");
      const shot1 = str(inputs, "sceneOneAction", "walking through a misty street at dawn");
      const shot2 = str(inputs, "sceneTwoAction");
      const aspectRatio = str(inputs, "aspectRatio", "16:9");

      const identityBlock = `${name}: ${traits}, wearing ${wardrobe}${props ? `, carrying ${props}` : ""}`;

      const sections = [
        `### 1. Clean Ingredient Reference Image Prompt (Generate First)`,
        `Full-body and medium portrait turnaround sheet of ${identityBlock}. Even neutral studio lighting against a plain soft grey background so features and wardrobe isolate cleanly for Google Flow Ingredients-to-Video.`,
        "",
        `### 2. Shot 1 (Google Flow / Veo 3.1 — ${aspectRatio}, 8s)`,
        `Eye-level medium tracking shot, 40mm lens. ${name} (matching attached Ingredient reference: ${identityBlock}) is ${shot1}. Natural cinematic lighting, crisp facial continuity.`,
      ];

      if (shot2) {
        sections.push(
          "",
          `### 3. Shot 2 (Google Flow / Veo 3.1 — ${aspectRatio}, 8s)`,
          `Medium close-up, slow dolly push-in, 50mm lens. ${name} (matching exact Ingredient reference: ${identityBlock}) is ${shot2}. Preserve identical hair, eyewear, and garment colors.`
        );
      }

      return sections.join("\n");
    }

    case "image-to-video-prompt-generator": {
      const summary = str(inputs, "imageSummary", "the starting reference frame");
      const motion = str(inputs, "subjectMotion", "the primary subject moves smoothly");
      const physics = str(inputs, "secondaryPhysics");
      const camera = str(inputs, "cameraMotion", "Slow smooth push-in");
      const pace = str(inputs, "motionPace", "Measured and natural");
      const endState = str(inputs, "endState");

      return [
        `[Image-to-Video / Frames-to-Video Motion Prompt]`,
        "",
        `Starting from the reference image (${summary}), animate at a ${pace.toLowerCase()} pace: ${motion}.`,
        physics ? `Secondary environmental physics: ${physics}.` : "",
        `Camera trajectory: ${camera}${endState ? `, resolving with ${endState}` : ""}.`,
        `Preserve the exact geometry, character likeness, wardrobe, and color palette established in the starting image.`,
      ]
        .filter(Boolean)
        .join("\n");
    }

    case "cinematic-prompt-generator": {
      const scene = str(inputs, "scene", "A solitary figure pauses by a rain-streaked window");
      const rig = str(inputs, "cameraRig", "Slow motorized dolly push-in");
      const lens = str(inputs, "lens", "35mm anamorphic prime with subtle oval bokeh");
      const lighting = str(inputs, "lightingMotivation", "Warm practical tungsten lamps balanced against cool twilight outside");
      const look = str(inputs, "filmLook", "Natural 35mm film grain with rich shadow detail");

      return `${rig} captured on a ${lens}. ${scene}. ${lighting}, ${look}.`;
    }

    default:
      return "Template compiler not configured for this Flow/Veo tool.";
  }
}
