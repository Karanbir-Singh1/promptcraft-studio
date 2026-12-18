type InputMap = Record<string, string | boolean>;

function str(inputs: InputMap, key: string, fallback = ""): string {
  const v = inputs[key];
  return typeof v === "string" && v.trim() ? v.trim() : fallback;
}

export interface SceneItem {
  id: string;
  sceneNumber: number;
  duration: string;
  sceneDescription: string;
  visualPrompt: string;
  cameraMovement: string;
  characterDetails: string;
  narration: string;
  dialogue: string;
  soundEffects: string;
  transition: string;
}

export function buildScriptToVideoScenes(inputs: InputMap): SceneItem[] {
  const rawScript = str(inputs, "scriptText", "Opening establishing scene.");
  const style = str(inputs, "visualStyle", "Cinematic documentary photography");
  const aspectRatio = str(inputs, "aspectRatio", "16:9");
  const clipDuration = str(inputs, "clipDuration", "8s");

  const chunks = rawScript
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const segments =
    chunks.length > 1
      ? chunks
      : rawScript
          .split(/(?<=[.!?।])\s+/)
          .map((s) => s.trim())
          .filter(Boolean);

  const cameraMoves = [
    "Wide establishing shot, slow crane drift",
    "Eye-level medium tracking shot",
    "Slow dolly push-in, shallow depth of field",
    "Close-up detail insert, subtle handheld stability",
    "Slow lateral pan revealing background depth",
  ];

  const transitions = [
    "Clean straight cut on ambient audio bridge",
    "Smooth audio J-cut into next scene",
    "Soft cross-dissolve (0.5s)",
    "Match-cut on motion direction",
  ];

  return segments.slice(0, 12).map((segment, index) => {
    const cam = cameraMoves[index % cameraMoves.length];
    const trans = transitions[index % transitions.length];
    return {
      id: `scene-${index + 1}`,
      sceneNumber: index + 1,
      duration: clipDuration,
      sceneDescription: `Visualizes narration beat ${index + 1}: "${segment.slice(0, 110)}${segment.length > 110 ? "..." : ""}"`,
      visualPrompt: `${cam}, ${aspectRatio} framing. ${style} depicting: ${segment} Natural motivated lighting, crisp environmental depth.`,
      cameraMovement: cam,
      characterDetails: "Keep subject wardrobe and era consistent with Scene 1 reference sheet.",
      narration: segment,
      dialogue: "",
      soundEffects: "Subtle environmental foley matching scene action + clean room tone.",
      transition: index === segments.length - 1 ? "Fade out over final room tone" : trans,
    };
  });
}

export function buildVideoProductionOutput(
  toolId: string,
  inputs: InputMap
): string {
  switch (toolId) {
    case "ai-video-prompt-generator": {
      const subjectAction = str(inputs, "subjectAction", "A craftsperson carefully inspects wooden joinery");
      const setting = str(inputs, "setting", "sunlit timber workshop");
      const shotType = str(inputs, "shotType", "Medium tracking shot");
      const pace = str(inputs, "motionPace", "Natural real-time motion");
      const lighting = str(inputs, "lightingMood", "Warm morning window light with gentle shadow depth");

      return `${shotType}, ${pace.toLowerCase()}. Inside ${setting}, ${subjectAction}. ${lighting}, sharp subject detail and coherent motion physics.`;
    }

    case "script-to-video-prompts": {
      const scenes = buildScriptToVideoScenes(inputs);
      return JSON.stringify({ scenes }, null, 2);
    }

    case "ai-storyboard-generator": {
      const concept = str(inputs, "concept", "A creator prepares a dawn rooftop shoot");
      const count = Math.min(8, Math.max(4, Number(str(inputs, "panelCount", "6")) || 6));
      const style = str(inputs, "style", "Clean cinema pre-vis photography");
      const templates = [
        { shot: "Wide Establishing Shot", focus: "Introduce location geography, time of day, and atmosphere." },
        { shot: "Medium Tracking Shot", focus: "Follow protagonist entering the space with clear intent." },
        { shot: "Close-Up Insert", focus: "Highlight tactile object or emotional micro-reaction." },
        { shot: "Over-the-Shoulder / POV", focus: "Show the obstacle, discovery, or key turning point." },
        { shot: "Low-Angle Medium", focus: "Escalate energy or commitment as action peaks." },
        { shot: "Wide Pull-Back / Resolution", focus: "Settle emotional payoff and visual breathing room." },
        { shot: "Detail Reaction Shot", focus: "Capture quiet aftermath on character or prop." },
        { shot: "Closing Tableau", focus: "Final memorable frame ready for title or voice-over wrap." },
      ];

      const lines = [`# ${count}-Panel Storyboard: ${concept}`, `Style: ${style}`, ""];
      for (let i = 0; i < count; i++) {
        const t = templates[i % templates.length];
        lines.push(
          `## Panel ${i + 1} — ${t.shot}`,
          `- **Purpose:** ${t.focus}`,
          `- **Visual Prompt:** ${t.shot} in ${style}. ${concept} — beat ${i + 1}: ${t.focus}`,
          `- **Audio / VO Cue:** Layer clean room tone and subtle foley supporting Beat ${i + 1}.`,
          ""
        );
      }
      return lines.join("\n");
    }

    case "story-from-prompt": {
      const premise = str(inputs, "premise", "A restorer discovers an unsigned letter inside an antique clock.");
      const genre = str(inputs, "genre", "Realistic Drama");
      const pov = str(inputs, "pov", "Third-person close");
      const setting = str(inputs, "setting", "quiet coastal town in autumn");

      return [
        `# Story Draft (${genre} | ${pov})`,
        `**Setting:** ${setting}`,
        "",
        `## Act I — Opening Hook`,
        `Establish the sensory rhythm of ${setting}. Introduce the central tension directly: ${premise}`,
        "",
        `## Act II — Rising Discovery`,
        `Following the first clue forces the protagonist out of routine. Each small detail deepens the emotional stakes while grounding the scene in concrete objects, weather, and quiet dialogue.`,
        "",
        `## Act III — Turning Point & Payoff`,
        `At the decisive moment, the protagonist chooses honesty or action over comfort—resolving the opening question while leaving a lingering visual image.`,
      ].join("\n");
    }

    case "plot-generator": {
      const conflict = str(inputs, "coreConflict", "A hidden flaw threatens an important launch.");
      const protagonist = str(inputs, "protagonist", "A meticulous lead engineer");
      const structure = str(inputs, "structure", "Three-Act Structure");

      return [
        `# ${structure} Plot Outline`,
        `**Protagonist:** ${protagonist}`,
        `**Central Conflict:** ${conflict}`,
        "",
        `1. **Setup / Normal World:** Show ${protagonist} in their daily environment before disruption.`,
        `2. **Inciting Incident:** ${conflict}`,
        `3. **Midpoint Complication:** A deadline tightens or a trusted assumption proves false.`,
        `4. **Climax:** ${protagonist} must act decisively with incomplete certainty.`,
        `5. **Resolution:** Show the tangible cost or quiet transformation afterward.`,
      ].join("\n");
    }

    case "video-scene-planner": {
      const topic = str(inputs, "topic", "How creator audio workflows work");
      const totalMinutes = str(inputs, "totalMinutes", "5 minutes");
      const format = str(inputs, "format", "Hybrid A-Roll + AI B-Roll");

      return [
        `# Video Scene & Pacing Plan (${totalMinutes})`,
        `**Topic:** ${topic}`,
        `**Format:** ${format}`,
        "",
        `| Time Block | Beat Purpose | Visual Layer | Audio / Music Shift |`,
        `| :--- | :--- | :--- | :--- |`,
        `| 0:00–0:25 | Immediate Hook | High-contrast opening visual + title payoff | Dry vocal + crisp opening SFX |`,
        `| 0:25–1:30 | Context & Stakes | ${format} alternating every 5–7s | Subtle low ambient bed enters |`,
        `| 1:30–3:30 | Core Breakdown | Step-by-step demonstration & close-up inserts | Clean narration, light transition whoosh |`,
        `| 3:30–End | Synthesis & Takeaway | Wide reflective wrap-up frame | Music resolves naturally |`,
      ].join("\n");
    }

    case "shot-list-generator": {
      const sceneSummary = str(inputs, "sceneSummary", "Creator preparing gear in a workshop");
      const shootStyle = str(inputs, "shootStyle", "Standard Narrative Coverage");
      const shotCount = Math.min(12, Math.max(4, Number(str(inputs, "shotCount", "8")) || 8));

      const baseShots = [
        ["1A", "Wide Establishing", "24mm", "Static / Slow Drift", "Full room geography & light direction"],
        ["1B", "Medium Master", "35mm", "Slow Push-In", "Primary subject interaction in environment"],
        ["1C", "Close-Up Subject", "50mm", "Locked-Off", "Facial expression & vocal clarity"],
        ["1D", "Detail Insert", "85mm Macro", "Static", "Hands, tools, or key story prop"],
        ["1E", "Over-the-Shoulder", "50mm", "Subtle Handheld", "Viewer perspective on task"],
        ["1F", "Low-Angle Medium", "35mm", "Lateral Track", "Dynamic movement through doorway/space"],
        ["1G", "Reverse Reaction", "50mm", "Static", "Listener reaction or environmental cutaway"],
        ["1H", "Wide Exit / Transition", "24mm", "Slow Pull-Back", "Clean edit bridge to next scene"],
      ];

      const rows = Array.from({ length: shotCount }, (_, idx) => {
        const s = baseShots[idx % baseShots.length];
        return `| ${s[0]} | ${s[1]} | ${s[2]} | ${s[3]} | ${s[4]} — (${sceneSummary.slice(0, 60)}) |`;
      });

      return [
        `# Production Shot List (${shootStyle})`,
        "",
        `| Shot | Framing | Lens | Movement | Action & Notes |`,
        `| :--- | :--- | :--- | :--- | :--- |`,
        ...rows,
      ].join("\n");
    }

    default:
      return "Template compiler not configured for this video production tool.";
  }
}
