import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "US birth rate by year — BirthdayLab";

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
            BirthdayLab · US Birth-Rate Trends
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
            US births, 1909–2025
          </div>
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
            16% below the 2007 peak. Fertility 1.6, a record low.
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
            The full historical series, the Baby Boom / 1970s trough /
            2007 peak arc, and an honest look at why the rate is
            falling.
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
          <div style={{ display: "flex" }}>
            birthdaylab.com/birth-rate-trends
          </div>
          <div style={{ display: "flex" }}>
            CDC/NCHS · downloadable CSV
          </div>
        </div>
      </div>
    ),
    size
  );
}
