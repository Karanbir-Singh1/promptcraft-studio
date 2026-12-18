# Remaining Features Requiring External Credentials or Paid APIs

Every Phase 1 tool (plus all Phase 2 text/planning/reverse-prompt tools = **39 published tools**) is complete, functional, and ready for deployment. The following integrations and Phase 2/3 media features remain configurable or gated until you attach the corresponding credentials and billing accounts:

## 1. Optional Infrastructure & Analytics Credentials
| Feature | Env Variable(s) | Current Fallback Behavior |
| :--- | :--- | :--- |
| **Gemini AI Refinement & Vision** | `GEMINI_API_KEY`, `GEMINI_MODEL` | Tools run instantaneously in deterministic Template Mode; AI mode falls back cleanly to structured templates with a transparent notice. |
| **Distributed Rate Limiting** | `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Uses an automatic in-memory sliding-window limiter (suitable for single-instance/dev; configure Upstash for multi-region Vercel). |
| **Contact Form Notifications** | `CONTACT_WEBHOOK_URL` | Validates and acknowledges submissions; add a Slack/Discord/email relay webhook to receive instant notifications. |
| **Google Analytics 4 & Search Console** | `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`, `NEXT_PUBLIC_BING_VERIFICATION` | Consent-aware analytics code activates automatically once a GA4 ID is provided. |
| **Google AdSense & Certified CMP** | `NEXT_PUBLIC_ADS_ENABLED`, `ADSENSE_PUBLISHER_ID`, `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID`, `NEXT_PUBLIC_CMP_SCRIPT_URL` | Ads and `/ads.txt` remain disabled until your site is approved and real credentials are supplied. |

## 2. Gated Phase 2 & Phase 3 Paid-Media Tools (`status: "gated"`)
These 6 routes are registered in `src/data/tools/` with `status: "gated"` and strictly excluded from navigation, search, `sitemap.xml`, and static routes until the required paid APIs and user quota/billing backends are connected:

1. **AI Video Generator** (`/tools/ai-video-generator`) — Requires Google Vertex AI Veo video generation API + async job queue + cloud storage.
2. **Script-to-Video Renderer** (`/tools/script-to-video`) — Requires Veo video API + audio narration + server/cloud FFmpeg rendering pipeline.
3. **AI YouTube Thumbnail Generator** (`/tools/ai-youtube-thumbnail-generator`) — Requires paid Imagen 3 / Gemini Image generation API + CDN storage.
4. **Video Voice-over Generator** (`/tools/video-voiceover-generator`) — Requires Neural TTS API (Google Cloud TTS / ElevenLabs) delivering playable MP3/WAV output.
5. **Hindi AI Voice-over Generator** (`/hi/tools/voiceover-generator`) — Requires Hindi/Hinglish Neural TTS API delivering playable audio output.
6. **Hindi AI Video Generator** (`/hi/tools/ai-video-generator`) — Requires Vertex AI Veo video generation API + cost/quota controls.

## 3. Optional User Accounts & Cloud Saved Projects (Future Premium Tier)
- Local browser favorites and recent output history work today with zero database cost.
- Adding Supabase Auth + PostgreSQL (or Drizzle + Postgres) will enable cross-device project saving, team prompt libraries, and subscription quota tiers.
