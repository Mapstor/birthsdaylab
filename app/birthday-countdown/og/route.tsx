import { ImageResponse } from "next/og";
import {
  ageOnNextBirthday,
  breakdownToTarget,
  formatLongDateFromMs,
  formatShortDate,
  nextBirthdayTargetMs,
  ordinalSuffix,
  parseBirthdayParams,
} from "@/lib/countdown";

export const runtime = "edge";

const size = { width: 1200, height: 630 };

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const d = searchParams.get("d");
  const y = searchParams.get("y");
  const parsed = parseBirthdayParams({ d, y });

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
            Birthday Countdown
          </div>
        </div>
      ),
      size
    );
  }

  const nowMs = Date.now();
  const targetMs = nextBirthdayTargetMs(parsed.month, parsed.day, nowMs);
  const b = breakdownToTarget(nowMs, targetMs);
  const longDate = formatLongDateFromMs(targetMs);
  const short = formatShortDate(parsed.month, parsed.day);

  let headline: string;
  let sub: string;
  if (parsed.year) {
    const age = ageOnNextBirthday(parsed.year, targetMs);
    const ord = `${age}${ordinalSuffix(age)}`;
    headline = `${b.days.toLocaleString()} days until your ${ord} birthday`;
    sub = `${longDate} — that's a snapshot from the moment this card was generated; the live countdown ticks down on the page.`;
  } else {
    headline = `${b.days.toLocaleString()} days until ${short}`;
    sub = `${longDate} — that's a snapshot from the moment this card was generated; the live countdown ticks down on the page.`;
  }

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
            BirthdayLab · Birthday Countdown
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
            {short}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 88,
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
              fontSize: 26,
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
            birthdaylab.com/birthday-countdown?d={d}
            {parsed.year ? `&y=${parsed.year}` : ""}
          </div>
          <div style={{ display: "flex" }}>Pure date math</div>
        </div>
      </div>
    ),
    size
  );
}
