import { ImageResponse } from "next/og";

import { profile } from "@/content";
import { siteConfig } from "@/lib/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: 80,
        color: "#f7f7fb",
        backgroundColor: "#08080c",
        backgroundImage: "linear-gradient(225deg, #1e3a8a 0%, #08080c 55%)",
      }}
    >
      <div style={{ fontSize: 104, letterSpacing: "-0.05em", lineHeight: 1 }}>
        {profile.displayName}
      </div>
      <div style={{ marginTop: 28, fontSize: 42, lineHeight: 1.3, color: "#93c5fd" }}>
        {profile.headline}
      </div>
    </div>,
    size,
  );
}
