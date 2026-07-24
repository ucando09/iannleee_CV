import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site-config";

// Static Open Graph card (1200×630) generated at build time — this is what a
// shared link renders as in Slack/email/iMessage. Uses next/og's bundled font,
// so no network fetch is required.
export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#09090b",
          padding: "80px",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              background: "#2dd4bf",
              color: "#05100e",
              fontSize: "32px",
              fontWeight: 700,
            }}
          >
            {siteConfig.initials}
          </div>
          <div style={{ color: "#2dd4bf", fontSize: "26px" }}>
            open to co-founder conversations
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              color: "#f4f4f5",
              fontSize: "84px",
              fontWeight: 700,
              lineHeight: 1.05,
            }}
          >
            {siteConfig.name}
          </div>
          <div style={{ color: "#a1a1aa", fontSize: "36px" }}>
            {siteConfig.role}
          </div>
        </div>

        <div style={{ color: "#71717a", fontSize: "26px" }}>
          {siteConfig.tagline}
        </div>
      </div>
    ),
    { ...size }
  );
}
