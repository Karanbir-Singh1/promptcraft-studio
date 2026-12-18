export interface KeywordMapping {
  keyword: string;
  intent: "prompt" | "flow-veo" | "video-production" | "youtube-social" | "hindi";
  canonicalUrl: string;
  locale: "en" | "hi";
}

/**
 * Centralized keyword-to-canonical-URL map ensuring synonymous search phrases
 * consolidate onto a single canonical tool URL instead of competing doorway pages.
 */
export const SEO_KEYWORD_MAP: KeywordMapping[] = [
  // Category A: Prompt & Image
  { keyword: "ai prompt generator", intent: "prompt", canonicalUrl: "/tools/ai-prompt-generator", locale: "en" },
  { keyword: "ai prompt generator free", intent: "prompt", canonicalUrl: "/tools/ai-prompt-generator", locale: "en" },
  { keyword: "ai prompt builder", intent: "prompt", canonicalUrl: "/tools/ai-prompt-generator", locale: "en" },
  { keyword: "image prompt generator", intent: "prompt", canonicalUrl: "/tools/image-prompt-generator", locale: "en" },
  { keyword: "ai image prompt generator", intent: "prompt", canonicalUrl: "/tools/image-prompt-generator", locale: "en" },
  { keyword: "prompt generator from image", intent: "prompt", canonicalUrl: "/tools/image-to-prompt", locale: "en" },
  { keyword: "ai image to prompt", intent: "prompt", canonicalUrl: "/tools/image-to-prompt", locale: "en" },
  { keyword: "ai prompt enhancer", intent: "prompt", canonicalUrl: "/tools/prompt-enhancer", locale: "en" },
  { keyword: "ai art prompt generator", intent: "prompt", canonicalUrl: "/tools/art-prompt-generator", locale: "en" },
  { keyword: "midjourney ai prompt generator", intent: "prompt", canonicalUrl: "/tools/midjourney-prompt-generator", locale: "en" },

  // Category B: Google Flow & Veo
  { keyword: "google flow prompt generator", intent: "flow-veo", canonicalUrl: "/tools/google-flow-prompt-generator", locale: "en" },
  { keyword: "google flow ingredients to video prompt", intent: "flow-veo", canonicalUrl: "/tools/google-flow-prompt-generator", locale: "en" },
  { keyword: "veo prompt generator", intent: "flow-veo", canonicalUrl: "/tools/veo-prompt-generator", locale: "en" },
  { keyword: "veo 3.1 prompt generator", intent: "flow-veo", canonicalUrl: "/tools/veo-prompt-generator", locale: "en" },
  { keyword: "veo dialogue prompt generator", intent: "flow-veo", canonicalUrl: "/tools/veo-dialogue-prompt-generator", locale: "en" },
  { keyword: "character consistency prompt generator", intent: "flow-veo", canonicalUrl: "/tools/character-consistency-prompt", locale: "en" },
  { keyword: "image to video prompt generator", intent: "flow-veo", canonicalUrl: "/tools/image-to-video-prompt-generator", locale: "en" },
  { keyword: "cinematic video prompt generator", intent: "flow-veo", canonicalUrl: "/tools/cinematic-prompt-generator", locale: "en" },

  // Category C: Video Production
  { keyword: "ai video prompt generator", intent: "video-production", canonicalUrl: "/tools/ai-video-prompt-generator", locale: "en" },
  { keyword: "script to video prompt generator", intent: "video-production", canonicalUrl: "/tools/script-to-video-prompts", locale: "en" },
  { keyword: "ai storyboard generator", intent: "video-production", canonicalUrl: "/tools/ai-storyboard-generator", locale: "en" },
  { keyword: "ai story generator", intent: "video-production", canonicalUrl: "/tools/story-from-prompt", locale: "en" },
  { keyword: "ai plot generator", intent: "video-production", canonicalUrl: "/tools/plot-generator", locale: "en" },
  { keyword: "video scene planner", intent: "video-production", canonicalUrl: "/tools/video-scene-planner", locale: "en" },
  { keyword: "shot list generator", intent: "video-production", canonicalUrl: "/tools/shot-list-generator", locale: "en" },
  { keyword: "video script duration calculator", intent: "video-production", canonicalUrl: "/tools/video-script-duration-calculator", locale: "en" },

  // Category D: YouTube & Social
  { keyword: "youtube title generator", intent: "youtube-social", canonicalUrl: "/tools/youtube-title-generator", locale: "en" },
  { keyword: "youtube description generator", intent: "youtube-social", canonicalUrl: "/tools/youtube-description-generator", locale: "en" },
  { keyword: "youtube script generator", intent: "youtube-social", canonicalUrl: "/tools/youtube-script-generator", locale: "en" },
  { keyword: "youtube shorts script generator", intent: "youtube-social", canonicalUrl: "/tools/youtube-shorts-script-generator", locale: "en" },
  { keyword: "youtube hook generator", intent: "youtube-social", canonicalUrl: "/tools/youtube-hook-generator", locale: "en" },
  { keyword: "youtube video ideas generator", intent: "youtube-social", canonicalUrl: "/tools/youtube-video-ideas-generator", locale: "en" },
  { keyword: "youtube thumbnail prompt generator", intent: "youtube-social", canonicalUrl: "/tools/youtube-thumbnail-prompt-generator", locale: "en" },
  { keyword: "youtube hashtag generator", intent: "youtube-social", canonicalUrl: "/tools/youtube-hashtag-generator", locale: "en" },
  { keyword: "youtube tag generator", intent: "youtube-social", canonicalUrl: "/tools/youtube-tag-generator", locale: "en" },
  { keyword: "youtube channel name generator", intent: "youtube-social", canonicalUrl: "/tools/youtube-channel-name-generator", locale: "en" },
  { keyword: "instagram caption generator", intent: "youtube-social", canonicalUrl: "/tools/instagram-caption-generator", locale: "en" },
  { keyword: "instagram reels script generator", intent: "youtube-social", canonicalUrl: "/tools/instagram-reels-script-generator", locale: "en" },

  // Category E: Hindi & Hinglish
  { keyword: "hindi youtube script generator", intent: "hindi", canonicalUrl: "/hi/tools/youtube-script-generator", locale: "hi" },
  { keyword: "hindi voiceover script generator", intent: "hindi", canonicalUrl: "/hi/tools/voiceover-script-generator", locale: "hi" },
  { keyword: "hinglish script generator", intent: "hindi", canonicalUrl: "/hi/tools/hinglish-script-generator", locale: "hi" },
  { keyword: "hindi youtube shorts script generator", intent: "hindi", canonicalUrl: "/hi/tools/shorts-script-generator", locale: "hi" },
  { keyword: "hindi youtube title generator", intent: "hindi", canonicalUrl: "/hi/tools/youtube-title-generator", locale: "hi" },
  { keyword: "hindi ai video prompt generator", intent: "hindi", canonicalUrl: "/hi/tools/video-prompt-generator", locale: "hi" },
  { keyword: "hindi documentary script generator", intent: "hindi", canonicalUrl: "/hi/tools/documentary-script-generator", locale: "hi" },
];
