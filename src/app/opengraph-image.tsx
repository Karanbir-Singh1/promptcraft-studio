import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.brandName} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "linear-gradient(135deg, #0b1120 0%, #1e1b4b 60%, #312e81 100%)",
          color: "#f8fafc",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            P
          </div>
          <span style={{ fontSize: 26, fontWeight: 600, color: "#cbd5e1" }}>
            {siteConfig.brandName}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.15 }}>
            Free AI Tools for Content Creators
          </div>
          <div style={{ fontSize: 26, color: "#cbd5e1", maxWidth: 920 }}>
            Prompt engineering, Google Flow &amp; Veo 3.1 workflows, YouTube scripting, and Hindi/Hinglish creator utilities.
          </div>
        </div>

        <div style={{ display: "flex", gap: 24, fontSize: 20, color: "#a5b4fc" }}>
          <span>Prompt Builders</span>
          <span>•</span>
          <span>Flow &amp; Veo 3.1</span>
          <span>•</span>
          <span>YouTube &amp; Shorts</span>
          <span>•</span>
          <span>हिंदी &amp; Hinglish</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
