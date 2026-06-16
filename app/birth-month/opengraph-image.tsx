import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "The Most Common Birth Month — BirthdayLab";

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
            fontSize: 28,
            fontWeight: 600,
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 999,
              background: "#ff5a3c",
              display: "flex",
            }}
          />
          <div style={{ display: "flex" }}>
            BirthdayLab · Birth Month
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              display: "flex",
              fontSize: 32,
              fontWeight: 600,
              color: "#e94a2c",
              letterSpacing: 1,
              textTransform: "uppercase",
            }}
          >
            US births, 1994–2014
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: -2,
              maxWidth: 1000,
            }}
          >
            September per day. August total.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "#4a5366",
              maxWidth: 1000,
              lineHeight: 1.3,
            }}
          >
            The full 12-month US ranking — and why the per-day winner
            (September) differs from the total winner (August: 31 days).
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 22,
            color: "#6b7383",
            width: "100%",
          }}
        >
          <div style={{ display: "flex" }}>birthdaylab.com/birth-month</div>
          <div style={{ display: "flex" }}>
            FiveThirtyEight · CDC · SSA · CC BY 4.0
          </div>
        </div>
      </div>
    ),
    size
  );
}
