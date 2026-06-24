import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import {
  daysAlive,
  exactAge,
  formatHumanDate,
  parseISODate,
  todayUTC,
} from "@/lib/age";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const dobRaw = req.nextUrl.searchParams.get("dob") ?? "";
  const asOfRaw = req.nextUrl.searchParams.get("asOf") ?? "";
  const dob = parseISODate(dobRaw);
  const asOf = parseISODate(asOfRaw) ?? todayUTC();

  if (!dob) {
    return new Response("Missing or invalid dob=YYYY-MM-DD", { status: 400 });
  }
  const dobNum = dob.year * 10000 + dob.month * 100 + dob.day;
  const asOfNum = asOf.year * 10000 + asOf.month * 100 + asOf.day;
  if (dobNum > asOfNum) {
    return new Response("DOB after asOf", { status: 400 });
  }

  const age = exactAge(dob, asOf);
  const days = daysAlive(dob, asOf);
  const headline = `${age.years}y ${age.months}m ${age.days}d`;
  const subline = `Born ${formatHumanDate(dob)} · ~${days.toLocaleString()} days alive`;
  const footer = `birthdaylab.net/age-calculator?dob=${dob.year}-${String(dob.month).padStart(2, "0")}-${String(dob.day).padStart(2, "0")}`;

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
            BirthdayLab · Age Calculator
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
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
            You are
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 128,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: -3,
            }}
          >
            {headline}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 32,
              color: "#4a5366",
              maxWidth: 1000,
              lineHeight: 1.3,
            }}
          >
            {subline}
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
          <div style={{ display: "flex" }}>{footer}</div>
          <div style={{ display: "flex" }}>
            Age math · SSA life-expectancy lookup
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
