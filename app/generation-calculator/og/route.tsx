import { ImageResponse } from "next/og";
import {
  cuspFor,
  labelForSource,
  lookupGenerations,
  MAX_YEAR,
  parseGenYearParam,
} from "@/lib/generations";

export const runtime = "edge";

const size = { width: 1200, height: 630 };

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const y = parseGenYearParam(searchParams.get("year"));

  if (y === null) {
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
            What generation am I?
          </div>
        </div>
      ),
      size
    );
  }

  const matches = lookupGenerations(y);
  const cusp = cuspFor(y);

  let headline: string;
  let sub: string;
  if (matches.length === 0) {
    headline = `Born in ${y}? No named generation defined.`;
    sub = `No labeled generation past Gen Beta (ends ${MAX_YEAR}) on this page. Pew has not named Gen Z's successors; McCrindle's most recent label is Generation Beta.`;
  } else if (matches.length === 1) {
    const m = matches[0];
    headline = `Born in ${y}? You're ${m.headlineForm}.`;
    sub = `${m.name}, ${m.startYear}–${m.endYear} (${labelForSource(m.source)}).`;
    if (cusp) {
      sub += ` Some call this the ${cusp.name} cusp (${cusp.betweenLabel}) — informal, not official.`;
    }
  } else {
    headline = `Born in ${y}? Gen Z (Pew) and/or Gen Alpha (McCrindle).`;
    sub = `Two frameworks overlap from 2010–2012: Pew Gen Z (1997–2012) and McCrindle Gen Alpha (2010–2024).`;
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
            BirthdayLab · Generation Calculator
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
            {y}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.06,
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
            birthdaylab.com/generation-calculator?year={y}
          </div>
          <div style={{ display: "flex" }}>Pew · McCrindle</div>
        </div>
      </div>
    ),
    size
  );
}

