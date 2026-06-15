import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import { formatProb, pAtLeastTwoShare, parseN } from "@/lib/paradox";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const raw = req.nextUrl.searchParams.get("n") ?? "";
  const n = parseN(raw);

  if (n === null) {
    return new Response("Missing or invalid n=1..100", { status: 400 });
  }

  const p = pAtLeastTwoShare(n);
  const pStr = formatProb(p);

  const pairs = (n * (n - 1)) / 2;
  const headline = pStr;
  const subline =
    n === 1
      ? "A room of one person can't have a pair."
      : `${n} people · ${pairs.toLocaleString()} possible pairs.`;
  const footer = `birthdaylab.com/birthday-paradox?n=${n}`;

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
            BirthdayLab · The Birthday Paradox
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
            In a room of {n}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 144,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: -4,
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
            chance two share a birthday. {subline}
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
          <div style={{ display: "flex" }}>365 equally likely days</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
