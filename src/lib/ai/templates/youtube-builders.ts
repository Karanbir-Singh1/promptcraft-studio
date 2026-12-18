type InputMap = Record<string, string | boolean>;

function str(inputs: InputMap, key: string, fallback = ""): string {
  const v = inputs[key];
  return typeof v === "string" && v.trim() ? v.trim() : fallback;
}

export function buildYoutubeSocialOutput(
  toolId: string,
  inputs: InputMap
): string {
  switch (toolId) {
    case "youtube-title-generator": {
      const topic = str(inputs, "topic", "Recording clean voiceovers at home");
      const kw = str(inputs, "primaryKeyword", topic.split(" ").slice(0, 4).join(" "));
      const audience = str(inputs, "audience", "creators");
      const style = str(inputs, "style", "Balanced Mix");

      return [
        `# YouTube Title Concepts (${style})`,
        "",
        `1. How to Master ${kw} (Practical Workflow for ${audience})`,
        `2. ${kw}: 5 Common Mistakes That Hurt Quality`,
        `3. Why Your ${kw} Feels Off—And the Simple Fix`,
        `4. ${topic.slice(0, 52)}${topic.length > 52 ? "..." : ""} (Step-by-Step)`,
        `5. Honest Breakdown: ${kw} Without Expensive Gear`,
        `6. Stop Guessing ${kw} — Use This Clean Framework`,
        "",
        `### Packaging Reminder`,
        `- Keep core words inside the first 60 characters so mobile feeds don't cut off the promise.`,
        `- Pair with a 2–3 word thumbnail phrase that complements rather than repeats the title.`,
      ].join("\n");
    }

    case "youtube-description-generator": {
      const title = str(inputs, "videoTitle", "Creator Production Guide");
      const summary = str(inputs, "summary", "Practical steps, examples, and workflow breakdown.");
      const kw = str(inputs, "primaryKeyword", "creator workflow");
      const cta = str(inputs, "cta", "Bookmark this checklist or share your questions in the comments.");

      return [
        `In this video (${title}), we walk through ${summary} with practical examples focused on ${kw}.`,
        "",
        `Whether you are planning your first project or refining an existing workflow, use the chapters below to jump straight to the steps you need.`,
        "",
        `## Chapters`,
        `00:00 Introduction & Core Problem`,
        `00:45 Step 1 — Setup & Baseline`,
        `02:30 Step 2 — Practical Walkthrough`,
        `04:45 Common Mistakes to Avoid`,
        `06:15 Summary & Next Steps`,
        "",
        `## Next Steps`,
        `${cta}`,
      ].join("\n");
    }

    case "youtube-script-generator": {
      const topic = str(inputs, "topic", "Building repeatable creator workflows");
      const niche = str(inputs, "niche", "Content Creation");
      const audience = str(inputs, "audience", "independent creators");
      const duration = str(inputs, "duration", "5–7 minutes");
      const tone = str(inputs, "tone", "Clear, practical, and conversational");

      return [
        `# YouTube Script Draft (${duration} | Tone: ${tone})`,
        `**Niche:** ${niche} | **Audience:** ${audience}`,
        "",
        `## 1. Hook (0:00–0:25)`,
        `[VISUAL: Concrete before/after example on screen]`,
        `HOST: Most ${audience} spend hours fixing problems caused in the first five minutes of setup. Today we're breaking down ${topic}—step by step, with zero fluff.`,
        "",
        `## 2. Why This Matters (0:25–1:15)`,
        `[VISUAL: Clean graphic or workspace cutaway]`,
        `HOST: Here is what usually goes wrong when creators jump straight in without a clear plan...`,
        "",
        `## 3. Core Framework (1:15–4:30)`,
        `- **Step 1 — Establish the baseline:** Define one measurable goal before opening any tool.`,
        `- **Step 2 — Execute cleanly:** Focus on clarity, pacing, and visual contrast.`,
        `- **Step 3 — Review & trim:** Cut anything that slows down viewer comprehension.`,
        "",
        `## 4. Wrap-Up (4:30–End)`,
        `[VISUAL: Summary checklist card]`,
        `HOST: Try these three adjustments on your next upload and let me know which step saved you the most time.`,
      ].join("\n");
    }

    case "youtube-shorts-script-generator": {
      const topic = str(inputs, "topic", "One fast camera framing improvement");
      const duration = str(inputs, "duration", "45 seconds (~115 words)");
      const format = str(inputs, "format", "Myth vs Reality / Quick Tip");

      return [
        `# YouTube Shorts Script (${duration} | ${format})`,
        "",
        `**[0:00–0:03 | HOOK | ON-SCREEN: DON'T SKIP THIS]**`,
        `"Here is why ${topic.toLowerCase()} changes everything in under 45 seconds."`,
        "",
        `**[0:03–0:15 | BEAT 1 | 9:16 VISUAL: Tight close-up showing common mistake]**`,
        `"Most creators rush straight to final polish while overlooking the simplest structural detail."`,
        "",
        `**[0:15–0:35 | BEAT 2 | 9:16 VISUAL: Clear side-by-side comparison]**`,
        `"Instead, lock in your core focal point first, trim extra clutter, and give every beat breathing room."`,
        "",
        `**[0:35–0:45 | PAYOFF | ON-SCREEN: SAVE FOR YOUR NEXT EDIT]**`,
        `"Test this once on your next Short and compare the difference side by side."`,
      ].join("\n");
    }

    case "youtube-hook-generator": {
      const topic = str(inputs, "topic", "Fixing flat video lighting at home");
      const format = str(inputs, "format", "Long-form YouTube (8–15s hook)");
      const audience = str(inputs, "audience", "creators");

      return [
        `# 6 Opening Hooks (${format})`,
        `**Topic:** ${topic}`,
        "",
        `1. **Contrarian:** "You don't need new gear to fix ${topic.toLowerCase()}—you just need to stop doing this one habit." *(Visual: Direct comparison frame)*`,
        `2. **Visual Proof First:** "Look at the difference between Clip A and Clip B—both used the exact same setup." *(Visual: Split-screen reveal)*`,
        `3. **Common Mistake:** "If you're among the ${audience} struggling with ${topic.toLowerCase()}, check this setting first." *(Visual: Close-up pointer)*`,
        `4. **Stakes & Time:** "One five-minute change here saves hours of editing frustration later." *(Visual: Timeline scrub)*`,
        `5. **Question Loop:** "Why do two identical setups produce completely different results?" *(Visual: Side-by-side pan)*`,
        `6. **Story Entry:** "Last month, a single overlooked detail nearly ruined this entire shoot—here is how we fixed it." *(Visual: Behind-the-scenes clip)*`,
      ].join("\n");
    }

    case "youtube-video-ideas-generator": {
      const niche = str(inputs, "niche", "AI filmmaking");
      const audience = str(inputs, "audience", "solo creators");
      const mix = str(inputs, "formatMix", "Mixed");

      return [
        `# 8 Video Concepts for ${niche} (${mix})`,
        `**Audience:** ${audience}`,
        "",
        `1. **Beginner Roadmap:** Complete ${niche} Workflow from Blank Page to Final Export`,
        `2. **Mistake Breakdown:** 5 ${niche} Mistakes Costing Beginners Hours Every Week`,
        `3. **Real Budget Test:** Zero-Cost vs Paid ${niche} Setup — Honest Side-by-Side`,
        `4. **Deep Dive Case Study:** Breaking Down How Top ${niche} Projects Keep Pacing Tight`,
        `5. **Time-Boxed Challenge:** Building a Complete ${niche} Project in Under 60 Minutes`,
        `6. **Myth vs Reality:** 4 Popular ${niche} Tips That Don't Hold Up in Practice`,
        `7. **Checklist Guide:** My Pre-Publish ${niche} Quality Checklist`,
        `8. **Q&A Explainer:** Answering the Top Questions ${audience} Ask About ${niche}`,
      ].join("\n");
    }

    case "youtube-thumbnail-prompt-generator": {
      const topic = str(inputs, "videoTopic", "A broadcast microphone glowing in a dark studio");
      const layout = str(inputs, "layout", "Subject right, clean dark negative space left for 3-word text");
      const contrast = str(inputs, "colorContrast", "Deep slate background with warm amber rim lighting");
      const overlay = str(inputs, "overlayNote");

      return [
        `16:9 widescreen high-contrast thumbnail visual: ${topic}. Layout: ${layout}. Lighting: ${contrast}. Sharp subject focus with clean figure-ground separation, uncluttered composition, and completely free of embedded text, letters, or watermarks.`,
        overlay ? `\n[Design Note: Add "${overlay}" manually in Canva, Figma, or Photoshop over the reserved negative space.]` : "",
      ].join("");
    }

    case "youtube-hashtag-generator": {
      const topic = str(inputs, "topic", "Video Creation");
      const niche = str(inputs, "niche", "CreatorWorkflow");
      const isShorts = str(inputs, "isShorts", "Standard YouTube Video").includes("Shorts");

      const toTag = (text: string) =>
        "#" +
        text
          .replace(/[^a-zA-Z0-9\s]/g, "")
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 3)
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join("");

      const primary = toTag(topic) || "#CreatorTips";
      const nicheTag = toTag(niche) || "#ContentCreation";

      return [
        `# Recommended 3 Hashtags (Displayed Above Title)`,
        `${primary} ${nicheTag} ${isShorts ? "#YouTubeShorts" : "#VideoProduction"}`,
        "",
        `# Additional Relevant Options (Pick max 3–5 total)`,
        `${primary}Guide #CreatorWorkflow #StorytellingTips #FilmmakingForCreators`,
      ].join("\n");
    }

    case "youtube-tag-generator": {
      const topic = str(inputs, "topic", "ai video prompting");
      const related = str(inputs, "relatedTerms", "tutorial, workflow");
      const base = topic.toLowerCase().trim();
      const extras = related
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);

      const tags = [
        base,
        `${base} tutorial`,
        `${base} guide`,
        `how to ${base}`,
        `${base} for beginners`,
        ...extras.map((e) => `${base} ${e}`),
        ...extras,
      ];

      const unique = Array.from(new Set(tags)).join(", ").slice(0, 490);
      return `${unique}\n\n[Character count: ${unique.length} / 500 YouTube Studio limit]`;
    }

    case "youtube-channel-name-generator": {
      const niche = str(inputs, "niche", "Creator Studio");
      const seed = str(inputs, "keyword", "Frame");
      const cleanSeed = seed.replace(/[^a-zA-Z0-9]/g, "") || "Craft";
      const topicWord =
        niche
          .replace(/[^a-zA-Z\s]/g, "")
          .trim()
          .split(/\s+/)[0] || "Creator";

      return [
        `# Channel Name & @Handle Concepts`,
        `1. ${cleanSeed}Craft Lab — @${cleanSeed.toLowerCase()}craftlab`,
        `2. Quiet ${cleanSeed} Studio — @quiet${cleanSeed.toLowerCase()}studio`,
        `3. ${topicWord} Desk — @${topicWord.toLowerCase()}desk`,
        `4. Clear ${cleanSeed} Notes — @clear${cleanSeed.toLowerCase()}notes`,
        `5. The ${cleanSeed} Blueprint — @the${cleanSeed.toLowerCase()}blueprint`,
        `6. ${cleanSeed} & Signal — @${cleanSeed.toLowerCase()}andsignal`,
        "",
        "Verify handle and trademark availability directly before finalizing.",
      ].join("\n");
    }

    case "instagram-caption-generator": {
      const topic = str(inputs, "postTopic", "Lighting tips for solo creators");
      const tone = str(inputs, "tone", "Warm and practical");
      const cta = str(inputs, "ctaGoal", "Encourage thoughtful comments");

      return [
        `# Option 1 — Short & Punchy (${tone})`,
        `Stop overthinking ${topic.toLowerCase()}. Start with one clean change today—and save this post before your next shoot.`,
        "",
        `# Option 2 — Educational Breakdown`,
        `Most creators miss this about ${topic.toLowerCase()}:\n1. Keep your focal point clear.\n2. Remove distracting background clutter.\n3. Review once with sound off.\n\nGoal: ${cta}. Which point helped most?`,
        "",
        `# Suggested Hashtags`,
        `#ContentCreatorTips #CreatorWorkflow #FilmmakingBasics #ReelsStrategy`,
      ].join("\n");
    }

    case "instagram-reels-script-generator": {
      const topic = str(inputs, "topic", "One quick lighting adjustment");
      const duration = str(inputs, "duration", "30 seconds");
      const style = str(inputs, "style", "Talking Head + Cutaway B-Roll");

      return [
        `# Instagram Reels Script (${duration} | ${style})`,
        "",
        `- **0:00–0:03 [TEXT: FIX THIS IN 10 SECONDS]**`,
        `  "If you're working on ${topic.toLowerCase()}, try this one shift before hitting record."`,
        `- **0:03–0:18 [B-ROLL DEMO + CAPTIONS]**`,
        `  "Step one: simplify your frame. Step two: separate your subject from the background with directional light."`,
        `- **0:18–0:30 [PAYOFF + SAVE CTA]**`,
        `  "Save this Reel so you can test it on your next shoot."`,
      ].join("\n");
    }

    default:
      return "Template compiler not configured for this YouTube/Social tool.";
  }
}
