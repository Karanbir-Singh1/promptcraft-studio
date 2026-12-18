# PromptCraft Studio — AI Content Creator Tools Platform

Production-ready Next.js App Router platform for organic search growth, structured AI prompt engineering, Google Flow & Veo 3.1 video workflows, YouTube & Reels scripting, and localized Hindi/Hinglish creator tools.

> **Temporary Brand Configuration:** All brand names, taglines, domain URLs, and support emails are centralized in [`src/config/site.ts`](src/config/site.ts) and configurable via `.env` variables (`NEXT_PUBLIC_BRAND_NAME`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPPORT_EMAIL`).

---

## Key Architecture Highlights

- **39 Published, Fully Functional Creator Tools** across 5 categories (`prompt-tools`, `google-flow-veo-tools`, `video-production-tools`, `youtube-social-tools`, and `/hi/` Hindi & Hinglish tools) + **15 Original Guides**.
- **6 Gated Paid-Media Tools** (`ai-video-generator`, `script-to-video`, `ai-youtube-thumbnail-generator`, `video-voiceover-generator`, `/hi/tools/voiceover-generator`, `/hi/tools/ai-video-generator`) safely excluded from navigation, search, static generation, and `sitemap.xml` until paid rendering APIs are configured.
- **Hybrid Zero-Cost + Gemini AI Engine:** Every published tool works immediately via deterministic server-side template compilers at zero API cost, with optional Gemini (`@google/genai`) refinement and graceful automatic fallback if `GEMINI_API_KEY` is omitted or times out.
- **Technical & Multilingual SEO:** Unique metadata, self-referencing canonicals, reciprocal `en` / `hi` / `x-default` `hreflang` links, automatic `/sitemap.xml` and `/robots.txt`, dynamic Open Graph images, and grounded JSON-LD (`Organization`, `WebSite`, `WebApplication`, `Article`, `BreadcrumbList` — zero fake ratings or counts).
- **Security & AdSense Readiness:** Zod validation, input sanitization, anti-impersonation/deepfake safety checks, Upstash Redis rate limiting (with in-memory fallback), magic-byte + 4 MB upload verification, CSP & HSTS headers, 9 trust/policy pages, Consent Mode v2 banner, and env-gated CLS-safe `AdSlot` + `/ads.txt`.

---

## Local Setup & Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env.local` and adjust values as needed:
   ```bash
   cp .env.example .env.local
   ```
   > **Note:** Leaving `GEMINI_API_KEY`, `UPSTASH_REDIS_REST_*`, and `ADSENSE_PUBLISHER_ID` blank is completely safe for local development—tools run in Instant Template mode, rate limiting uses the in-memory sliding window, and ads remain disabled.

3. **Run development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) (English) or [http://localhost:3000/hi](http://localhost:3000/hi) (Hindi Hub).

---

## Testing & Quality Checks

```bash
# TypeScript strict check
npx tsc --noEmit

# ESLint check
npm run lint

# Unit & API route integration tests (Vitest)
npm run test

# Production build (verifies static generation for all tools, categories & guides)
npm run build

# End-to-End browser verification (Playwright)
npm run test:e2e
```

---

## Rebranding Before Launch

When your final brand name and domain are ready:
1. Update `NEXT_PUBLIC_BRAND_NAME`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_BRAND_TAGLINE`, and `NEXT_PUBLIC_SUPPORT_EMAIL` in your deployment environment variables (and optionally the fallback strings in `src/config/site.ts`).
2. Redeploy so `metadataBase`, canonicals, `sitemap.xml`, `robots.txt`, JSON-LD, and Open Graph images update globally.

---

## Deployment on Vercel & Search Console Setup

1. Push the repository to GitHub/GitLab and import into **Vercel**.
2. Set production environment variables (`NEXT_PUBLIC_SITE_URL`, `GEMINI_API_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, etc.).
3. **Google Search Console & Bing Webmaster Tools:**
   - Set `NEXT_PUBLIC_GSC_VERIFICATION` and `NEXT_PUBLIC_BING_VERIFICATION` to render the verification `<meta>` tags automatically.
   - Submit `https://www.promptcrafts.site/sitemap.xml` in both consoles.
   - Review the **Pages** / **Indexing** report to verify `/tools/*`, `/hi/tools/*`, `/guides/*`, and `/category/*` are indexed while `/search` (`noindex`) and `/api/*` (`Disallow`) stay excluded.
4. **Google AdSense Activation (Only After Approval):**
   - Add your authorized `ADSENSE_PUBLISHER_ID` (`pub-xxxxxxxxxxxxxxxx`) and `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` (`ca-pub-xxxxxxxxxxxxxxxx`).
   - Verify `/ads.txt` serves `google.com, pub-..., DIRECT, f08c47fec0942fa0`.
   - Set `NEXT_PUBLIC_CMP_SCRIPT_URL` for EEA/UK/Switzerland compliance and set `NEXT_PUBLIC_ADS_ENABLED=true`.
