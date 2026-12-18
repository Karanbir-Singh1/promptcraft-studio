import { z } from "zod";
import { SUPPORTED_LOCALES } from "@/lib/i18n/config";

export const generateRequestSchema = z.object({
  toolId: z.string().min(2).max(100),
  mode: z.enum(["template", "ai"]).default("template"),
  locale: z.enum(SUPPORTED_LOCALES).default("en"),
  inputs: z.record(
    z.string().min(1).max(64),
    z.union([z.string().max(5000), z.boolean()])
  ),
});

export const contactRequestSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  subject: z.string().trim().min(3, "Please enter a brief subject.").max(150),
  category: z.enum([
    "General Feedback",
    "Bug Report",
    "Tool Suggestion",
    "Privacy / Data Request",
    "Copyright / Removal Request",
    "Business / Partnerships",
  ]),
  message: z
    .string()
    .trim()
    .min(15, "Please include at least 15 characters so we can help.")
    .max(3000),
  honeypot: z.string().max(200).optional(),
});

export const imageToPromptFormSchema = z.object({
  hasPermission: z.literal("true", {
    message: "Please confirm you own or have permission to analyze this image.",
  }),
  targetFormat: z.string().min(2).max(120),
  focusNotes: z.string().max(500).optional(),
  dominantColors: z.string().max(200).optional(),
  aspectRatioLabel: z.string().max(40).optional(),
});

export type GenerateRequestPayload = z.infer<typeof generateRequestSchema>;
export type ContactRequestPayload = z.infer<typeof contactRequestSchema>;
