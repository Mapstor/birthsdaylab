import { ImageResponse } from "next/og";

/**
 * Browser tab favicon — the BirthdayLab brand mark at favicon scale.
 *
 * Next.js convention: a default-exported route at app/icon.tsx is
 * served at /icon-<hash> and automatically inserted into <head> as
 * <link rel="icon" type="image/png" sizes="32x32" href="...">.
 *
 * Brand: solid accent (#ff5a3c) — same color the header pill and the
 * opengraph-image generator use — with a centered "B" in white. The
 * "B" is the smallest mark that survives 16×16 favicon downscaling
 * while still reading as BirthdayLab rather than a generic orange dot.
 */
export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          fontSize: 24,
          fontWeight: 800,
          fontFamily:
            'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
          letterSpacing: -1,
          borderRadius: 6,
        }}
      >
        B
      </div>
    ),
    { ...size }
  );
}
