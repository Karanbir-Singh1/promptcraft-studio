import type { GuideDefinition } from "@/types/tool";

const EDITORIAL_AUTHOR = {
  name: "PromptCraft Editorial Team",
  role: "Creator Workflow & Prompt Engineering Desk",
};

export const GUIDES: GuideDefinition[] = [
  {
    slug: "how-to-write-effective-google-flow-prompts",
    title: "How to Write Effective Google Flow Prompts",
    seoTitle: "How to Write Effective Google Flow Prompts (Scenebuilder & Veo 3.1)",
    seoDescription:
      "Learn a practical directorial structure for Google Flow prompts: cinematography first, clear physical action, Ingredients-to-Video assets, and layered audio.",
    excerpt:
      "Replace generic quality buzzwords with directorial framing, single-action physics, Ingredients-to-Video notes, and separated audio cues.",
    category: "google-flow-veo-tools",
    readingTimeMinutes: 6,
    publishedAt: "2026-10-12",
    updatedAt: "2026-12-10",
    author: EDITORIAL_AUTHOR,
    linkedTools: ["google-flow-prompt-generator", "veo-prompt-generator", "character-consistency-prompt"],
    sections: [
      {
        heading: "Think Like a Director, Not a Keyword List",
        paragraphs: [
          "Google Flow is built around narrative filmmaking workflows using Gemini-backed natural language understanding and the Veo 3.1 video engine. Rather than stuffing comma-separated tags like 'ultra 8k masterpiece trending', Flow responds best to natural, readable camera and action sentences.",
          "Start every prompt by establishing where the camera stands and how it moves, then introduce the subject, the action unfolding across the clip, the physical environment, and the lighting motivation.",
        ],
        codeExample:
          "Medium tracking shot at eye level, 40mm anamorphic lens. A botanist in a rain-darkened waxed coat kneels beside a mossy stone wall, gently inspecting an alpine fern while fog drifts behind her. Soft overcast dawn light, cool slate greens. SFX: Damp leaves rustling. Ambient noise: Thin mountain wind.",
      },
      {
        heading: "Match Your Workflow Mode to the Shot",
        paragraphs: [
          "Choosing the right workflow inside Flow saves dozens of retries. Use Text-to-Video when introducing a fresh setting, Ingredients-to-Video when carrying a character or prop across cuts, and Frames-to-Video when bridging two exact compositions.",
        ],
        bullets: [
          "Text-to-Video: Best for establishing shots, atmospheric B-roll, and isolated micro-stories.",
          "Ingredients-to-Video: Upload up to 3 clean reference assets (character, prop, location) on plain backgrounds so traits persist.",
          "Frames-to-Video: Anchor both the opening frame and closing frame when a transition must land on a specific pose or object.",
          "Platform Controls: Set 16:9 or 9:16 and clip duration (4s, 6s, or 8s; 8s required for 1080p/4K, Ingredients, and extensions) directly in the platform toggles.",
        ],
      },
      {
        heading: "Layer Spoken Dialogue, SFX, and Ambient Noise Separately",
        paragraphs: [
          "When using native audio generation in Veo 3.1, separate sound instructions from visual prose so dialogue remains clear and timed to lip or body motion.",
        ],
      },
    ],
    references: [
      { label: "Google DeepMind Veo Prompting Guidance", note: "5-part directorial prompt structure, audio cue separation, and 4s/6s/8s parameter constraints." },
    ],
  },
  {
    slug: "google-flow-video-prompt-examples",
    title: "Google Flow Video Prompt Examples Across 6 Creator Niches",
    seoTitle: "Google Flow Video Prompt Examples — Documentary, Product & Shorts",
    seoDescription:
      "Copy and adapt practical Google Flow prompt templates for documentary B-roll, tabletop product shots, vertical Shorts hooks, and Ingredients-to-Video scenes.",
    excerpt:
      "Six ready-to-adapt Google Flow prompt examples showing exact camera, motion, environment, and audio phrasing.",
    category: "google-flow-veo-tools",
    readingTimeMinutes: 5,
    publishedAt: "2026-10-18",
    updatedAt: "2026-12-10",
    author: EDITORIAL_AUTHOR,
    linkedTools: ["google-flow-prompt-generator", "cinematic-prompt-generator", "image-to-video-prompt-generator"],
    sections: [
      {
        heading: "1. Documentary Establishing Shot (16:9, 8s)",
        paragraphs: [
          "Establishing shots work best with measured camera drift and grounded environmental motion like drifting mist, water ripples, or distant traffic.",
        ],
        codeExample:
          "Wide aerial crane shot descending gently over a terraced tea estate at dawn. Low ribbons of mist drift between emerald ridges as two pickers walk along a narrow stone footpath carrying woven baskets. Soft golden sunrise rim light. Ambient noise: Distant morning birds and soft breeze through leaves.",
      },
      {
        heading: "2. Commercial Tabletop Product Reveal (9:16, 4s–8s)",
        paragraphs: [
          "Keep product shots clean by specifying surface material, key light angle, and zero background clutter.",
        ],
        codeExample:
          "Close-up 85mm macro shot, slow subtle push-in. A matte ceramic pour-over dripper resting on a limestone counter as hot water streams steadily into dark roasted grounds, creating rich amber bloom bubbles. Diffused morning window light from camera left. SFX: Gentle steady water pour and light ceramic clink.",
      },
      {
        heading: "3. Direct-to-Camera Presenter Hook (9:16, 8s)",
        paragraphs: [
          "Keep spoken dialogue concise (12–18 words) so delivery finishes cleanly before the 8-second mark.",
        ],
        codeExample:
          "Medium close-up eye level, static tripod. A young audio engineer in a warmly lit home studio leans slightly forward toward the lens and speaks clearly: \"Most echo problems come from bare walls right behind your mic—not your microphone.\" Ambient noise: Quiet treated studio room tone.",
      },
    ],
  },
  {
    slug: "cinematic-camera-movement-prompts-for-ai-video",
    title: "Cinematic Camera Movement Prompts for AI Video",
    seoTitle: "Cinematic Camera Movement Prompts for AI Video (Dolly, Crane & Rig Guide)",
    seoDescription:
      "Learn which camera movement terms AI video models understand reliably—from motorized dolly push-ins to Steadicam tracking and locked-off tableaus.",
    excerpt:
      "Use real camera rig, focal length, and movement vocabulary to eliminate erratic floating motion in AI video generations.",
    category: "google-flow-veo-tools",
    readingTimeMinutes: 6,
    publishedAt: "2026-10-22",
    updatedAt: "2026-12-10",
    author: EDITORIAL_AUTHOR,
    linkedTools: ["cinematic-prompt-generator", "veo-prompt-generator", "shot-list-generator"],
    sections: [
      {
        heading: "Why One Camera Move Beats Three Combined Moves",
        paragraphs: [
          "Asking a 6-second video model to perform a whip pan, crane rise, and zoom simultaneously almost always produces rubbery geometry. Pick a single deliberate camera trajectory that serves the emotion of the beat.",
        ],
        bullets: [
          "Slow dolly push-in: Builds focus, intimacy, or realization as the frame tightens toward a face or object.",
          "Lateral tracking shot: Follows walking subjects or reveals layered foreground/background depth via parallax.",
          "Locked-off tripod tableau: Lets subject physics (rain, steam, traffic, gesture) carry the frame with maximum stability.",
          "Slow crane / jib rise: Transitions from an intimate detail up into a wide geographical reveal.",
        ],
      },
      {
        heading: "Pairing Focal Length with Camera Motion",
        paragraphs: [
          "Wide lenses (24mm) emphasize room geometry and make lateral tracking feel dynamic, while 50mm–85mm lenses compress backgrounds and work cleanly with slow push-ins.",
        ],
      },
    ],
  },
  {
    slug: "how-to-maintain-character-consistency-in-ai-videos",
    title: "How to Maintain Character Consistency in AI Videos",
    seoTitle: "How to Maintain Character Consistency Across AI Video Scenes",
    seoDescription:
      "Practical workflow for locking character identity across scenes using clean reference sheets, immutable wardrobe traits, and Google Flow Ingredients.",
    excerpt:
      "Stop characters from morphing between cuts by building an immutable Character Identity Block and clean neutral-backdrop reference sheets.",
    category: "google-flow-veo-tools",
    readingTimeMinutes: 6,
    publishedAt: "2026-10-28",
    updatedAt: "2026-12-10",
    author: EDITORIAL_AUTHOR,
    linkedTools: ["character-consistency-prompt", "google-flow-prompt-generator", "ai-storyboard-generator"],
    sections: [
      {
        heading: "Step 1: Build an Immutable Character Identity Block",
        paragraphs: [
          "Write one fixed paragraph covering age range, hairstyle, eyewear, exact garment fabrics/colors, and signature prop. Paste this exact block unchanged into every scene prompt rather than paraphrasing it.",
        ],
        codeExample:
          "Mira: South Asian woman in her late 20s, wavy dark hair in a low bun, round tortoiseshell glasses, mustard corduroy overshirt over a charcoal turtleneck, carrying a worn tan canvas satchel.",
      },
      {
        heading: "Step 2: Generate Clean Reference 'Ingredients' First",
        paragraphs: [
          "Before rendering outdoor action shots, generate a clean character turnaround or portrait against a plain neutral grey backdrop. Removing noisy backgrounds prevents lighting and wall textures from bleeding into subsequent scenes when using Ingredients-to-Video.",
        ],
      },
      {
        heading: "Step 3: Keep Lighting Transitions Plausible",
        paragraphs: [
          "Extreme color-cast shifts (from bright noon to heavy neon pink) make facial features look like a different person. Keep skin-tone illumination readable across cuts whenever continuity matters.",
        ],
      },
    ],
  },
  {
    slug: "how-to-create-ai-video-prompts-from-images",
    title: "How to Create AI Video Prompts From Images",
    seoTitle: "How to Write AI Video Prompts From Images (Image-to-Video Guide)",
    seoDescription:
      "Learn why image-to-video prompts should describe motion and secondary physics rather than repeating static visual attributes already in your starting frame.",
    excerpt:
      "Animate still images cleanly by focusing prompts on primary motion, subtle environmental physics, and realistic camera paths.",
    category: "google-flow-veo-tools",
    readingTimeMinutes: 5,
    publishedAt: "2026-11-02",
    updatedAt: "2026-12-10",
    author: EDITORIAL_AUTHOR,
    linkedTools: ["image-to-video-prompt-generator", "image-to-prompt", "google-flow-prompt-generator"],
    sections: [
      {
        heading: "Don't Re-Describe the Whole Picture",
        paragraphs: [
          "When you supply a starting image, the video model already reads every pixel of color, wardrobe, and architecture. Spending 80 words re-listing colors wastes prompt focus—describe what changes from frame 1 to the end.",
        ],
      },
      {
        heading: "The 3-Part Motion Formula",
        paragraphs: [
          "Combine (1) primary subject movement, (2) subtle environmental motion such as steam, hair, ripples, or drifting clouds, and (3) one simple camera trajectory.",
        ],
        codeExample:
          "Starting from the reference dock photo, the wooden rowboat bobs gently on small ripples while a brass bow lantern sways slightly. Thin morning mist drifts across the glassy lake as the camera performs a slow, steady push-in.",
      },
    ],
  },
  {
    slug: "veo-prompt-structure-and-examples",
    title: "Veo 3.1 Prompt Structure and Practical Examples",
    seoTitle: "Veo 3.1 Prompt Structure, Audio Cues & Parameter Examples",
    seoDescription:
      "Master Veo 3.1's 5-part cinematography formula, 4s/6s/8s duration constraints, positive exclusion framing, and Dialogue/SFX/Ambient audio cues.",
    excerpt:
      "A clear reference covering Veo 3.1's 5-part prompt architecture, positive exclusion framing, and synchronized audio cues.",
    category: "google-flow-veo-tools",
    readingTimeMinutes: 7,
    publishedAt: "2026-11-05",
    updatedAt: "2026-12-11",
    author: EDITORIAL_AUTHOR,
    linkedTools: ["veo-prompt-generator", "veo-dialogue-prompt-generator", "google-flow-prompt-generator"],
    sections: [
      {
        heading: "The 5-Part Visual Ordering",
        paragraphs: [
          "1. Cinematography & framing -> 2. Concrete subject traits -> 3. Single clear action -> 4. Context & environment -> 5. Lighting & visual ambiance.",
        ],
      },
      {
        heading: "Aspect Ratio & Duration Dependencies",
        paragraphs: [
          "Veo 3.1 supports 16:9 (landscape) and 9:16 (vertical) via platform/API parameters—not prose text. Standard 720p clips support 4s, 6s, or 8s durations, whereas 1080p, 4K, reference images, and video extensions require an 8-second duration.",
        ],
      },
      {
        heading: "Positive Exclusion Framing Over 'No' Lists",
        paragraphs: [
          "Instead of writing 'no cars, no buildings, no blur', describe what positively occupies the frame: 'an empty desert highway stretching beneath crisp clear skies, sharp foreground focus'.",
        ],
      },
    ],
  },
  {
    slug: "how-to-write-ai-image-generation-prompts",
    title: "How to Write AI Image Generation Prompts Without Buzzwords",
    seoTitle: "How to Write AI Image Generation Prompts — Subject, Lens & Light",
    seoDescription:
      "Write stronger prompts for Imagen, Midjourney, and Flux by replacing vague quality buzzwords with concrete materials, optical lenses, and lighting direction.",
    excerpt:
      "Build crisp, predictable AI images by controlling subject materials, focal length, lighting direction, and color restraint.",
    category: "prompt-tools",
    readingTimeMinutes: 5,
    publishedAt: "2026-11-08",
    updatedAt: "2026-12-10",
    author: EDITORIAL_AUTHOR,
    linkedTools: ["image-prompt-generator", "midjourney-prompt-generator", "art-prompt-generator"],
    sections: [
      {
        heading: "Specifics Beat Superlatives",
        paragraphs: [
          "Words like 'photorealistic', '8k', and 'award-winning' rarely rescue an underspecified prompt. Specifying 'editorial 85mm portrait by a rainy window with soft directional overcast light and natural skin texture' gives the model actionable visual rules.",
        ],
      },
      {
        heading: "Control Color With 2–3 Intentional Anchors",
        paragraphs: [
          "Naming a restrained palette (e.g., matte slate, brushed brass, warm cream) keeps outputs looking cohesive for thumbnails, websites, or storyboard frames.",
        ],
      },
    ],
  },
  {
    slug: "how-to-turn-a-youtube-script-into-video-scenes",
    title: "How to Turn a YouTube Script Into Visual Video Scenes",
    seoTitle: "How to Turn a YouTube Script Into Timed AI Video Scenes",
    seoDescription:
      "A step-by-step workflow to break narration scripts into 4–8 second visual scenes with camera variety, transitions, and accurate timing.",
    excerpt:
      "Transform long narration scripts into manageable 6–8 second shot lists with clear visual changes and sound design cues.",
    category: "video-production-tools",
    readingTimeMinutes: 6,
    publishedAt: "2026-11-12",
    updatedAt: "2026-12-10",
    author: EDITORIAL_AUTHOR,
    linkedTools: ["script-to-video-prompts", "video-script-duration-calculator", "video-scene-planner"],
    sections: [
      {
        heading: "1. Measure Spoken Beat Lengths First",
        paragraphs: [
          "Every 15 to 22 words of conversational narration takes roughly 6 to 8 seconds—matching standard AI video clip durations. Dividing your script into 18-word beats immediately reveals how many clips you need.",
        ],
      },
      {
        heading: "2. Avoid Literal Word-for-Word Illustration",
        paragraphs: [
          "Instead of illustrating every noun literally, pair conceptual sentences with atmospheric establishing shots, close-up hands/object inserts, and visual metaphors.",
        ],
      },
    ],
  },
  {
    slug: "how-to-write-youtube-shorts-scripts",
    title: "How to Write YouTube Shorts Scripts That Hold Attention",
    seoTitle: "How to Write YouTube Shorts Scripts (Structure, Word Budget & Hooks)",
    seoDescription:
      "Learn the ideal word count (75–140 words), 2-second hook framing, and tight beat pacing for 30–55 second YouTube Shorts and Instagram Reels.",
    excerpt:
      "Practical vertical scripting structure covering the first 2 seconds, spoken word budgets, and clean narrative payoffs.",
    category: "youtube-social-tools",
    readingTimeMinutes: 5,
    publishedAt: "2026-11-15",
    updatedAt: "2026-12-10",
    author: EDITORIAL_AUTHOR,
    linkedTools: ["youtube-shorts-script-generator", "youtube-hook-generator", "instagram-reels-script-generator"],
    sections: [
      {
        heading: "One Core Idea Per Short",
        paragraphs: [
          "Shorts fail when creators cram five tips into 55 seconds. Pick a single surprising contrast, mistake, or concrete demonstration and deliver it cleanly.",
        ],
      },
      {
        heading: "Respect the 140-Word Ceiling",
        paragraphs: [
          "At an energetic 155–165 words per minute, 140 words fills roughly 52 seconds, leaving breathing room for visual cuts and a clean final line without rushed audio.",
        ],
      },
    ],
  },
  {
    slug: "how-to-create-hindi-ai-voiceover-scripts",
    title: "How to Create Natural Hindi & Hinglish AI Voice-Over Scripts",
    seoTitle: "How to Write Natural Hindi & Hinglish AI Voice-Over Scripts",
    seoDescription:
      "Improve pronunciation, rhythm, and emotional clarity in Hindi and Hinglish voice-over scripts using short sentences, punctuation cues, and Devanagari formatting.",
    excerpt:
      "Write cleaner Hindi and Hinglish voice-over scripts that sound natural both for human voice artists and neural speech tools.",
    category: "hindi-creator-tools",
    readingTimeMinutes: 6,
    publishedAt: "2026-11-19",
    updatedAt: "2026-12-10",
    author: EDITORIAL_AUTHOR,
    linkedTools: ["hindi-voiceover-script-generator", "hinglish-script-generator", "hindi-youtube-script-generator"],
    sections: [
      {
        heading: "Keep Sentences Between 10 and 16 Words",
        paragraphs: [
          "Long multi-clause Hindi translations often sound robotic or run out of breath. Splitting ideas into crisp 10–16 word sentences with clear purna viram (।) and commas creates natural cadence.",
        ],
      },
      {
        heading: "Choose Devanagari vs. Roman Hinglish Intentionally",
        paragraphs: [
          "Use Devanagari Hindi for documentary narration and pure Hindi pronunciation accuracy. Use natural Roman Hinglish when recording casual tech or creator talking-head videos from a teleprompter.",
        ],
      },
    ],
  },
  {
    slug: "how-to-create-ai-documentary-videos",
    title: "How to Plan and Produce Documentary Videos Using AI Workflows",
    seoTitle: "How to Create AI Documentary Videos — Research, Script & Scene Plan",
    seoDescription:
      "An end-to-end documentary workflow combining primary source verification, narrative pacing, Hindi/English voice-over prep, and cohesive AI visual scenes.",
    excerpt:
      "Produce credible, atmospheric documentary videos by grounding scripts in verified research and pairing consistent visual eras.",
    category: "video-production-tools",
    readingTimeMinutes: 7,
    publishedAt: "2026-11-24",
    updatedAt: "2026-12-10",
    author: EDITORIAL_AUTHOR,
    linkedTools: ["hindi-documentary-script-generator", "script-to-video-prompts", "video-scene-planner"],
    sections: [
      {
        heading: "Never Automate Historical Fact-Checking",
        paragraphs: [
          "Language models can confuse dates, names, or technical specs. Always confirm historical timelines against books, museum archives, or primary reporting before locking narration.",
        ],
      },
      {
        heading: "Lock Visual Era & Color Temperature Across All Scenes",
        paragraphs: [
          "A documentary feels disjointed when one shot looks like glossy sci-fi CGI and the next looks like 1970s grain. Define one visual style bible and carry it across every scene prompt.",
        ],
      },
    ],
  },
  {
    slug: "how-to-write-better-youtube-titles",
    title: "How to Write Clear, Honest YouTube Titles That Earn Clicks",
    seoTitle: "How to Write Better YouTube Titles Without Empty Clickbait",
    seoDescription:
      "Craft concise YouTube titles under 65 characters that balance search clarity, honest curiosity, and synergy with your thumbnail.",
    excerpt:
      "Pair clear viewer outcomes with thumbnail contrast—and avoid repeating the exact same phrase in both title and image.",
    category: "youtube-social-tools",
    readingTimeMinutes: 5,
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-10",
    author: EDITORIAL_AUTHOR,
    linkedTools: ["youtube-title-generator", "youtube-thumbnail-prompt-generator", "youtube-hook-generator"],
    sections: [
      {
        heading: "Lead With the Subject Before Truncation (~60 Chars)",
        paragraphs: [
          "On mobile browse feeds, titles longer than 60–65 characters often get cut off. Put the strongest subject and payoff early.",
        ],
      },
      {
        heading: "Title + Thumbnail = Two Halves of One Promise",
        paragraphs: [
          "If your thumbnail says 'FIX ECHO FAST' next to a condenser mic, your title doesn't need to repeat 'Fix Echo'. Use the title to clarify the context: 'Clean Bedroom Voice-Over Audio Without Acoustic Foam'.",
        ],
      },
    ],
  },
  {
    slug: "how-to-create-effective-youtube-thumbnail-prompts",
    title: "How to Create Effective YouTube Thumbnail Prompts",
    seoTitle: "How to Design YouTube Thumbnail Prompts (Layout & Contrast Guide)",
    seoDescription:
      "Design uncluttered 16:9 AI thumbnail bases with a single bold focal subject, strong lighting contrast, and clean negative space for legible typography.",
    excerpt:
      "Why the strongest AI thumbnail prompts leave clean negative space and keep text overlays separate from image generation.",
    category: "youtube-social-tools",
    readingTimeMinutes: 5,
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-10",
    author: EDITORIAL_AUTHOR,
    linkedTools: ["youtube-thumbnail-prompt-generator", "image-prompt-generator", "youtube-title-generator"],
    sections: [
      {
        heading: "Design for Small Mobile Screens First",
        paragraphs: [
          "Most viewers see your thumbnail smaller than a postage stamp on a phone feed. One clear subject with bright rim lighting against a darker background reads instantly; busy collages disappear.",
        ],
      },
      {
        heading: "Reserve Clean Space for Manual Typography",
        paragraphs: [
          "Specify 'subject on the right third, clean dark slate negative space on the left' and explicitly request no embedded text so you can add crisp typography afterward.",
        ],
      },
    ],
  },
  {
    slug: "how-to-generate-realistic-cinematic-ai-prompts",
    title: "How to Generate Realistic Cinematic AI Prompts",
    seoTitle: "How to Generate Realistic Cinematic AI Prompts (Optics & Lighting)",
    seoDescription:
      "Move beyond plastic AI aesthetics by writing prompts grounded in motivated lighting, natural skin and material textures, and restrained color contrast.",
    excerpt:
      "Achieve grounded photographic realism by describing light sources, real-world wear, and optical depth rather than generic 'cinematic' tags.",
    category: "prompt-tools",
    readingTimeMinutes: 5,
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-10",
    author: EDITORIAL_AUTHOR,
    linkedTools: ["cinematic-prompt-generator", "image-prompt-generator", "veo-prompt-generator"],
    sections: [
      {
        heading: "Give Every Light Source a Physical Origin",
        paragraphs: [
          "Instead of 'cinematic lighting', write 'warm sodium streetlamp filtering through wet window blinds, cool moonlight shadow side'. Motivated light creates believable depth and skin tones.",
        ],
      },
      {
        heading: "Include Subtle Imperfections",
        paragraphs: [
          "Mentioning scuffed wood, stray hair strands, condensation on glass, or dust motes in a sunbeam immediately breaks the sterile synthetic look.",
        ],
      },
    ],
  },
  {
    slug: "common-mistakes-in-ai-video-generation",
    title: "7 Common Mistakes in AI Video Generation (And How to Fix Them)",
    seoTitle: "7 Common Mistakes in AI Video Generation & Practical Fixes",
    seoDescription:
      "Fix warping physics, inconsistent characters, unreadable dialogue pacing, and muddy audio in AI video workflows like Veo and Google Flow.",
    excerpt:
      "Avoid the most frequent prompting pitfalls—overstuffed actions, conflicting camera moves, negative-word traps, and unpaced dialogue.",
    category: "video-production-tools",
    readingTimeMinutes: 6,
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-10",
    author: EDITORIAL_AUTHOR,
    linkedTools: ["veo-prompt-generator", "google-flow-prompt-generator", "prompt-enhancer"],
    sections: [
      {
        heading: "1. Cramming Three Story Beats Into One 6-Second Clip",
        paragraphs: [
          "Asking a character to walk in, open an envelope, read a letter, and run outside in one generation produces rushed, morphing motion. Stick to one primary action per clip.",
        ],
      },
      {
        heading: "2. Using Negative Language Inside Descriptive Video Prompts",
        paragraphs: [
          "Writing 'no buildings, no crowds' can paradoxically draw attention to those nouns. Frame the scene positively: 'an empty coastal road bordered strictly by sand dunes and open ocean'.",
        ],
      },
      {
        heading: "3. Neglecting Audio Pacing and Room Tone",
        paragraphs: [
          "Keep spoken lines to ~12–18 words for an 8-second clip and pair sharp SFX: cues with subtle Ambient noise: so edits glue together smoothly.",
        ],
      },
    ],
  },
];

function computeReadingTimeMinutes(guide: GuideDefinition): number {
  const parts: string[] = [guide.title, guide.excerpt];
  for (const sec of guide.sections) {
    parts.push(sec.heading, ...sec.paragraphs);
    if (sec.bullets) parts.push(...sec.bullets);
    if (sec.codeExample) parts.push(sec.codeExample);
  }
  const words = parts
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

const COMPUTED_GUIDES: GuideDefinition[] = GUIDES.map((guide) => ({
  ...guide,
  readingTimeMinutes: computeReadingTimeMinutes(guide),
}));

export function getAllGuides(): GuideDefinition[] {
  return COMPUTED_GUIDES;
}

export function getGuideBySlug(slug: string): GuideDefinition | undefined {
  return COMPUTED_GUIDES.find((g) => g.slug === slug);
}

export function getRelatedGuides(slugs: string[]): GuideDefinition[] {
  return slugs
    .map((slug) => getGuideBySlug(slug))
    .filter((g): g is GuideDefinition => Boolean(g));
}
