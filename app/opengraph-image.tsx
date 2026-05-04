import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site-config";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.description}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          backgroundColor: "#FAF6F1",
          color: "#1A1614",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 24,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#6B5F58",
          }}
        >
          Cybersecurity · Practitioner · Researcher
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 96,
              lineHeight: 1.05,
              color: "#49111C",
              fontWeight: 600,
            }}
          >
            {siteConfig.name}
          </div>
          <div style={{ fontSize: 32, color: "#1A1614", maxWidth: 900 }}>
            {siteConfig.description}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            color: "#6B5F58",
            fontFamily: "monospace",
          }}
        >
          <span>zawiya.dev</span>
          <span
            style={{
              width: 200,
              height: 2,
              backgroundColor: "#C9A690",
              alignSelf: "center",
            }}
          />
          <span>2026</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
