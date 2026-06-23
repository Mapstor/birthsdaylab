import { ImageResponse } from "next/og";

/**
 * iOS home-screen icon (180×180, the modern Apple touch icon size).
 *
 * Next.js convention: a default-exported route at app/apple-icon.tsx
 * is automatically inserted into <head> as
 * <link rel="apple-touch-icon" sizes="180×180" href="...">.
 *
 * iOS rounds the square — no manual border-radius needed. The mark
 * matches the favicon at scale: solid #ff5a3c brand color with a
 * centered "B".
 */
export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#ff5a3c",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 130,
          fontWeight: 800,
          fontFamily:
            'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
          letterSpacing: -4,
        }}
      >
        B
      </div>
    ),
    { ...size }
  );
}
