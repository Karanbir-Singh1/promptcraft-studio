import type { AppLocale } from "@/lib/i18n/config";

export type Locale = AppLocale;

export type CategorySlug =
  | "prompt-tools"
  | "writing-tools"
  | "language-tools"
  | "google-flow-veo-tools"
  | "video-production-tools"
  | "youtube-social-tools"
  | "hindi-creator-tools";

export type WorkspaceType =
  | "standard"
  | "script-to-video"
  | "duration-calculator"
  | "image-to-prompt";

export type ProviderRequirement =
  | "hybrid-text"
  | "template-only"
  | "hybrid-vision"
  | "paid-video-api"
  | "paid-image-api"
  | "paid-tts-api";

export interface FieldOption {
  value: string;
  label: string;
}

export interface ToolField {
  name: string;
  label: string;
  type: "text" | "textarea" | "select" | "checkbox" | "number";
  placeholder?: string;
  helpText?: string;
  required?: boolean;
  defaultValue?: string | boolean;
  maxLength?: number;
  rows?: number;
  options?: FieldOption[];
}

export interface ToolPreset {
  id: string;
  label: string;
  description?: string;
  values: Record<string, string | boolean>;
}

export interface ToolExample {
  id: string;
  title: string;
  summary: string;
  inputs: Record<string, string | boolean>;
  sampleOutput: string;
}

export interface ToolFAQ {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  id: string;
  slug: string;
  locale: Locale;
  category: CategorySlug;
  name: string;
  shortName: string;
  h1: string;
  tagline: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  canonicalUrl: string;
  alternateLocaleUrl?: string;
  status: "published" | "gated";
  phase: 1 | 2 | 3;
  featured?: boolean;
  popular?: boolean;
  workspaceType: WorkspaceType;
  providerRequirements: ProviderRequirement;
  outputFormatHint?: "prompt" | "script" | "list" | "json" | "markdown";
  disclaimer?: string;
  presets?: ToolPreset[];
  fields: ToolField[];
  examples: ToolExample[];
  howToUse: string[];
  settingsGuide: Array<{ name: string; description: string }>;
  useCases: string[];
  limitations: string[];
  faqs: ToolFAQ[];
  relatedTools: string[];
  relatedGuides: string[];
}

export interface CategoryDefinition {
  slug: CategorySlug;
  locale: Locale;
  name: string;
  shortName: string;
  h1: string;
  description: string;
  introParagraph: string;
  seoTitle: string;
  seoDescription: string;
  canonicalUrl: string;
  alternateLocaleUrl?: string;
  iconName: string;
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  codeExample?: string;
  bullets?: string[];
}

export interface GuideDefinition {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  category: CategorySlug;
  readingTimeMinutes: number;
  publishedAt: string;
  updatedAt: string;
  author: {
    name: string;
    role: string;
  };
  linkedTools: string[];
  sections: GuideSection[];
  references?: Array<{ label: string; note: string }>;
}
