import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "What day of the week were you born? — BirthdayLab";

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
            "linear-gradient(135deg, #f5f6f8 0%, #ffffff 60%, #ffe2d9 100%)",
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
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: -2,
              maxWidth: 1000,
            }}
          >
            What day of the week were you born?
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 32,
              color: "#4a5366",
              maxWidth: 980,
              lineHeight: 1.3,
            }}
          >
            Find it instantly from your date of birth — plus why
            Tuesday is the busiest U.S. birth day and weekends have
            about 34% fewer births.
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
          <div style={{ display: "flex" }}>birthdaylab.com/day-of-week-born</div>
          <div style={{ display: "flex" }}>
            FiveThirtyEight · CDC · SSA · CC BY 4.0
          </div>
        </div>
      </div>
    ),
    size
  );
}
