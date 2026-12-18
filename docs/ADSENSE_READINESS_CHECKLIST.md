# Google AdSense Readiness Checklist

## Mandatory Trust & Policy Pages (All Linked in Footer)
- [x] **About Us** (`/about`) — Explains platform mission, hybrid architecture, and editorial independence.
- [x] **Contact Us** (`/contact`) — Working accessible contact form (`/api/contact`) with Zod validation, honeypot spam guard, rate limiting, and direct support email.
- [x] **Privacy Policy** (`/privacy-policy`) — Discloses ephemeral server-side prompt handling, local browser storage, in-memory image processing, Gemini API usage, GA4 consent mode, advertising cookies, retention, and user choices.
- [x] **Terms of Service** (`/terms-of-service`) — Clear usage terms, output ownership, and rate-limit policies.
- [x] **Disclaimer** (`/disclaimer`) — Explicit non-affiliation with Google/DeepMind/YouTube/Midjourney/Meta and zero false view/CTR/revenue guarantees.
- [x] **Cookie Policy** (`/cookie-policy`) — Explains `localStorage` vs. consent-gated analytics and ad cookies.
- [x] **Acceptable Use Policy** (`/acceptable-use-policy`) — Prohibits deepfake impersonation, non-consensual likenesses, scams, and API abuse.
- [x] **Editorial Policy** (`/editorial-policy`) — Explains documentation verification and zero fabricated stats/testimonials.
- [x] **Copyright & Removal Requests** (`/dmca-copyright`) — Clear takedown contact workflow.

## Technical AdSense & Consent Infrastructure
- [x] **Environment-Gated Ads (`NEXT_PUBLIC_ADS_ENABLED=false` by default):** Live ad units do not render until approval.
- [x] **Dynamic `/ads.txt` Route (`src/app/ads.txt/route.ts`):** Returns `404` until a genuine `ADSENSE_PUBLISHER_ID` is configured; zero placeholder publisher IDs shipped.
- [x] **CLS-Safe `AdSlot` (`src/components/ads/AdSlot.tsx`):** Reserves explicit `min-h-[90px]` / `min-h-[250px]` containers and includes an unmistakable `"Advertisement"` label above every slot.
- [x] **Consent Management (`ConsentBanner` + Google Consent Mode v2):** Defaults `ad_storage`, `ad_user_data`, `ad_personalization`, and `analytics_storage` to `denied` until user choice, plus `NEXT_PUBLIC_CMP_SCRIPT_URL` hook for a Google-certified CMP in EEA, UK, and Switzerland.
- [x] **Zero Low-Value / Unfinished Pages:** Gated Phase 2/3 tools are excluded from public navigation, sitemap, and static routes; `/search` is marked `noindex`.
