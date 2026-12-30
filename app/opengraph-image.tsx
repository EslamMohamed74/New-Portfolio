import { ImageResponse } from "next/og";

export const alt = "Eslam Mohamed, Senior Front-End Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          color: "#030712",
          background: "linear-gradient(120deg, #dbd7fb 0%, #f9fafb 50%, #fbe2e3 100%)",
        }}
      >
        <div style={{ fontSize: 88 }}>Eslam Mohamed</div>
        <div style={{ fontSize: 46, marginTop: 12 }}>Senior Front-End Developer</div>
        <div style={{ fontSize: 34, marginTop: 40, color: "#4b5563" }}>
          React, Next.js and TypeScript. Dashboards and real-time web apps.
        </div>
      </div>
    ),
    size
  );
}
