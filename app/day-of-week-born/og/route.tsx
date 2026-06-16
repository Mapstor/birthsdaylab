import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import { formatHumanDate, parseISODate } from "@/lib/age";
import { dayOfWeekFor } from "@/lib/rarity";

export const runtime = "edge";

const DOW_NAMES = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export async function GET(req: NextRequest) {
  const raw = req.nextUrl.searchParams.get("dob") ?? "";
  const dob = parseISODate(raw);
  if (!dob) {
    return new Response("Missing or invalid dob=YYYY-MM-DD", { status: 400 });
  }
  const weekday = DOW_NAMES[dayOfWeekFor(dob.year, dob.month, dob.day) - 1];
  const long = formatHumanDate(dob);
  const dobIso = `${dob.year}-${String(dob.month).padStart(2, "0")}-${String(dob.day).padStart(2, "0")}`;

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
            BirthdayLab · Day of the Week
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              fontSize: 36,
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
              fontSize: 96,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: -2,
            }}
          >
            You were born on a {weekday}.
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
            Tuesday is the busiest U.S. birth day (~12,800/day);
            weekends average ~34% fewer.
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
            birthdaylab.com/day-of-week-born?dob={dobIso}
          </div>
          <div style={{ display: "flex" }}>
            FiveThirtyEight · CDC · SSA · CC BY 4.0
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
