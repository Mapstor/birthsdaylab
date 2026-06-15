import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "The Birthday Paradox — BirthdayLab";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background:
            "linear-gradient(135deg, #f5f6f8 0%, #ffffff 55%, #ffe2d9 100%)",
          color: "#0b0f1a",
          fontFamily:
            'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 32,
            fontWeight: 600,
            letterSpacing: -0.5,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 999,
              background: "#ff5a3c",
              display: "flex",
            }}
          />
          <div style={{ display: "flex" }}>BirthdayLab</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              display: "flex",
              fontSize: 88,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: -2,
              maxWidth: 1000,
            }}
          >
            The birthday paradox
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 36,
              color: "#4a5366",
              maxWidth: 980,
              lineHeight: 1.25,
            }}
          >
            In a room of 23 people there's a 50.7% chance two share a
            birthday. Interactive simulator, the math, and the cryptographic
            birthday attack.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 24,
            color: "#6b7383",
            width: "100%",
          }}
        >
          <div style={{ display: "flex" }}>
            birthdaylab.com/birthday-paradox
          </div>
          <div style={{ display: "flex" }}>
            Computed · 200k-trial Monte Carlo · NIST cite
          </div>
        </div>
      </div>
    ),
    size
  );
}
