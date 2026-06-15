import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import {
  formatLongDate,
  getMostCommon,
  lookupByMMDD,
  parseMMDD,
} from "@/lib/rarity";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const d = req.nextUrl.searchParams.get("d") ?? "";
  const parsed = parseMMDD(d);

  if (!parsed) {
    return new Response("Missing or invalid d=MM-DD", { status: 400 });
  }
  const mmdd = `${String(parsed.month).padStart(2, "0")}-${String(parsed.day).padStart(2, "0")}`;
  const entry = lookupByMMDD(mmdd);
  if (!entry) {
    return new Response("Date not found", { status: 404 });
  }

  const long = formatLongDate(parsed.month, parsed.day);

  const headline = entry.isLeap
    ? "The rarest birthday in the US"
    : `#${entry.rank} of 365 most common`;

  // Build a clean second-clause for non-leap cards. Avoids "Top 100%" at the
  // rarest end of the distribution.
  let positionPhrase: string;
  if (entry.isLeap) {
    positionPhrase = "";
  } else if (entry.rank === 1) {
    positionPhrase = "The peak of the calendar.";
  } else if (entry.rank === 365) {
    positionPhrase = "The least common day to be born on (excluding Feb 29).";
  } else if (entry.rank! <= 30) {
    positionPhrase = `Among the 30 most common U.S. birthdays.`;
  } else if (entry.rank! >= 336) {
    positionPhrase = `Among the 30 least common dates to be born on.`;
  } else {
    positionPhrase = `Rank ${entry.rank} of the 365 dates that occur every year.`;
  }

  const subline = entry.isLeap
    ? `Lands only once every four years — about a quarter as common as any typical date. Only ~${(entry.share * 100).toFixed(2)}% of Americans have it.`
    : `~${entry.avgPerYear.toLocaleString()} Americans born on this date each year. ${positionPhrase}`;

  const footer = `birthdaylab.com/?d=${mmdd}`;
  const brand = "BirthdayLab · How rare is your birthday?";
  const attrib = "U.S. births, 1994–2014 · FiveThirtyEight (CC BY 4.0)";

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
            "linear-gradient(135deg, #f5f6f8 0%, #ffffff 55%, #d9f0f2 100%)",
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
          <div style={{ display: "flex" }}>{brand}</div>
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
          <div style={{ display: "flex" }}>{attrib}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
