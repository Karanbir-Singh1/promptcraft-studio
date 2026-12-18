type InputMap = Record<string, string | boolean>;

function str(inputs: InputMap, key: string, fallback = ""): string {
  const v = inputs[key];
  return typeof v === "string" && v.trim() ? v.trim() : fallback;
}

export function buildPromptCategoryOutput(
  toolId: string,
  inputs: InputMap
): string {
  switch (toolId) {
    case "ai-prompt-generator": {
      const goal = str(inputs, "goal", "Complete the requested creative task");
      const aiModel = str(inputs, "aiModel", "Gemini 2.5 Flash / Pro");
      const role = str(inputs, "role", "Senior content strategist and subject-matter specialist");
      const context = str(inputs, "context");
      const tone = str(inputs, "tone", "Clear, practical, and objective");
      const constraints = str(inputs, "constraints");
      const outputFormat = str(inputs, "outputFormat", "Structured Markdown with headings and bullet points");
      const promptLength = str(inputs, "promptLength", "Balanced");
      const custom = str(inputs, "customInstructions");

      if (promptLength === "Concise") {
        return [
          `Act as a ${role}.`,
          `Objective: ${goal}.`,
          context ? `Context: ${context}.` : "",
          `Tone: ${tone}.`,
          constraints ? `Constraints: ${constraints}.` : "",
          `Output format: ${outputFormat}.`,
          custom ? `Extra instructions: ${custom}` : "",
        ]
          .filter(Boolean)
          .join(" ");
      }

      const blocks = [
        `# Target Model: ${aiModel}`,
        `### Role\nAct as a ${role}.`,
        `### Primary Objective\n${goal}`,
      ];
      if (context) blocks.push(`### Context & Audience\n${context}`);
      blocks.push(`### Tone & Style\nMaintain a ${tone.toLowerCase()} tone throughout.`);
      if (constraints) {
        blocks.push(
          `### Constraints & Guardrails\n- ${constraints}\n- Do not fabricate statistics, citations, or unverified claims.`
        );
      } else {
        blocks.push(
          `### Constraints & Guardrails\n- Prioritize concrete, verifiable specifics over generic filler.\n- Clearly mark any assumptions that require human confirmation.`
        );
      }
      blocks.push(`### Required Output Format\n${outputFormat}`);
      if (promptLength === "Detailed") {
        blocks.push(
          `### Quality Check Before Responding\n1. Verify every constraint is satisfied.\n2. Remove fluff introductions.\n3. Ensure formatting matches the requested schema.`
        );
      }
      if (custom) blocks.push(`### Custom Instructions\n${custom}`);
      return blocks.join("\n\n");
    }

    case "image-prompt-generator": {
      const subject = str(inputs, "subject", "A detailed focal subject");
      const environment = str(inputs, "environment", "in a natural, atmospheric setting");
      const style = str(inputs, "style", "Editorial documentary photography");
      const lighting = str(inputs, "lighting", "soft directional natural light");
      const composition = str(inputs, "composition", "eye-level medium shot, 50mm lens");
      const palette = str(inputs, "palette");
      const aspectRatio = str(inputs, "aspectRatio", "16:9 (Widescreen)");
      const avoid = str(inputs, "avoid");

      const primary = [
        `${style} of ${subject}`,
        environment ? `set in ${environment}` : "",
        `${composition}.`,
        `Lighting: ${lighting}.`,
        palette ? `Color palette anchored in ${palette}.` : "",
        avoid
          ? `Keep the composition clean and completely free of ${avoid}.`
          : "Sharp focus on primary subject textures with natural optical depth.",
      ]
        .filter(Boolean)
        .join(" ");

      return `${primary}\n\n[Platform Parameter Note: Select aspect ratio ${aspectRatio.split(" ")[0]} in your image generator UI.]`;
    }

    case "prompt-enhancer": {
      const raw = str(inputs, "rawPrompt", "Describe your scene or task");
      const domain = str(inputs, "targetDomain", "Text / LLM (Gemini / ChatGPT / Claude)");
      const focus = str(inputs, "enhancementFocus", "Clarity & specificity");

      if (domain.includes("Video")) {
        return [
          `[Enhanced AI Video Prompt — Focus: ${focus}]`,
          "",
          `Medium tracking shot at eye level, 35mm cinema lens. ${raw}.`,
          "Capture a single clear physical action unfolding smoothly over 6–8 seconds with grounded natural lighting, directional shadows, and authentic surface textures.",
          "SFX: Crisp primary action foley synchronized to movement.",
          "Ambient noise: Subtle, natural environmental room tone.",
        ].join("\n");
      }

      if (domain.includes("Image")) {
        return [
          `[Enhanced AI Image Prompt — Focus: ${focus}]`,
          "",
          `Editorial studio photograph of ${raw}, framed at eye level on a 50mm prime lens with shallow depth of field.`,
          "Natural motivated directional lighting casting soft highlights and realistic textures, balanced neutral color grading, and uncluttered background composition.",
        ].join("\n");
      }

      return [
        `[Enhanced LLM Prompt — Focus: ${focus}]`,
        "",
        `### Role\nAct as a domain specialist skilled in practical, audience-first communication.`,
        "",
        `### Task\n${raw}`,
        "",
        `### Quality Requirements\n- State assumptions explicitly and skip generic filler.\n- Structure the response with clear headings and actionable steps.\n- Flag any facts or numbers that need external verification.`,
      ].join("\n");
    }

    case "art-prompt-generator": {
      const concept = str(inputs, "concept", "A serene architectural scene");
      const medium = str(inputs, "medium", "Gouache and fine ink linework");
      const mood = str(inputs, "mood", "quiet atmospheric wonder");
      const palette = str(inputs, "palette", "warm ochre, deep indigo, and muted sage");
      const composition = str(inputs, "composition", "balanced wide editorial framing");

      return `${medium} illustration depicting ${concept}. ${composition}, evoking ${mood}. Cohesive color harmony built around ${palette}, showing authentic pigment texture and physical surface grain.`;
    }

    case "midjourney-prompt-generator": {
      const subject = str(inputs, "subject", "Minimalist studio composition");
      const styleMode = str(inputs, "styleMode", "Photographic (--style raw)");
      const aspectRatio = str(inputs, "aspectRatio", "16:9");
      const stylize = str(inputs, "stylize", "150");
      const chaos = str(inputs, "chaos", "0");
      const negative = str(inputs, "negative");
      const tile = inputs.tile === true;

      const styleFlag = styleMode.includes("--style raw") ? "--style raw" : "";
      const stylePrefix = styleMode.includes("--style raw") ? "" : `${styleMode} of `;
      const flags = [
        `--ar ${aspectRatio}`,
        styleFlag,
        `--s ${stylize}`,
        chaos !== "0" ? `--c ${chaos}` : "",
        negative ? `--no ${negative}` : "",
        tile ? "--tile" : "",
      ]
        .filter(Boolean)
        .join(" ");

      return `${stylePrefix}${subject} ${flags}`.trim();
    }

    default:
      return "Template compiler not configured for this prompt tool.";
  }
}
