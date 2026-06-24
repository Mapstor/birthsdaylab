import { ImageResponse } from "next/og";
import { formatLongDate } from "@/lib/rarity";
import {
  computeTwinsForDate,
  formatApprox,
  parseTwinsParam,
} from "@/lib/twins";

export const runtime = "edge";
const size = { width: 1200, height: 630 };

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = parseTwinsParam(searchParams.get("d"));

  if (!parsed) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            background: "linear-gradient(135deg, #f5f6f8, #ffe2d9)",
            color: "#0b0f1a",
            fontFamily:
              'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
          }}
        >
          <div style={{ display: "flex", fontSize: 80, fontWeight: 700 }}>
            How many people share my birthday?
          </div>
        </div>
      ),
      size
    );
  }

  const result = computeTwinsForDate(parsed.month, parsed.day)!;
  const long = formatLongDate(parsed.month, parsed.day);

  const headline = result.isLeap
    ? `About ${formatApprox(result.worldwide)} leaplings share Feb 29`
    : `About ${formatApprox(result.worldwide)} people share ${long}`;

  const pct = Math.round((result.multiplier - 1) * 100);
  const variation =
    Math.abs(pct) < 2
      ? "about average for a U.S. date"
      : pct > 0
        ? `${pct}% above an average date`
        : `${Math.abs(pct)}% below an average date`;
  const sub = result.isLeap
    ? `~${(result.us / 1000).toFixed(0)}k in the U.S. Feb 29 occurs once every four years — see the 1-in-1,461 math.`
    : `${formatApprox(result.us)} in the U.S. — ${variation}. Scaled from world population by U.S. birth-frequency.`;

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
            BirthdayLab · Birthday Twins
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
            {long}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 80,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: -2,
              maxWidth: 1080,
            }}
          >
            {headline}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#4a5366",
              maxWidth: 1080,
              lineHeight: 1.3,
            }}
          >
            {sub}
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
            birthdaylab.net/birthday-twins?d=
            {String(parsed.month).padStart(2, "0")}-
            {String(parsed.day).padStart(2, "0")}
          </div>
          <div style={{ display: "flex" }}>Estimate — UN · Census · CDC</div>
        </div>
      </div>
    ),
    size
  );
}
