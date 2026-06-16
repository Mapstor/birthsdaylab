"use client";

import { useEffect, useState } from "react";
import { SITE_URL } from "@/lib/constants";
import {
  formatProb,
  pAtLeastTwoShare,
  pSomeoneSharesYours,
} from "@/lib/paradox";
import SlideCountUp from "@/components/anim/SlideCountUp";
import ParadoxResultBlock from "./ParadoxResultBlock";

type Props = {
  /** Initial n from the URL (or default 23). Always defined; the page is
   *  designed so the slider always reflects a real number. */
  initialN: number;
};

export default function ParadoxTool({ initialN }: Props) {
  const [n, setN] = useState<number>(initialN);

  // Update URL (no history pollution) when n changes — keeps the deep-link
  // current with the slider.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const qs = new URLSearchParams({ n: String(n) });
    const newUrl = `${window.location.pathname}?${qs.toString()}`;
    window.history.replaceState({}, "", newUrl);
  }, [n]);

  const clamp = (v: number) => Math.max(1, Math.min(100, Math.floor(v)));
  const p = pAtLeastTwoShare(n);
  const pYours = pSomeoneSharesYours(n - 1);
  const shareUrl = `${SITE_URL}/birthday-paradox?n=${n}`;

  return (
    <section
      aria-labelledby="paradox-tool-h"
      className="container-page mt-10 sm:mt-14"
    >
      <div className="mx-auto max-w-3xl">
        <div className="card p-6 sm:p-8 shadow-toolPanel ring-1 ring-ink-100">
          <h2
            id="paradox-tool-h"
            className="text-xl sm:text-2xl font-semibold tracking-tight text-ink-950"
          >
            Pick a group size
          </h2>
          <p className="mt-1 text-sm text-ink-500">
            The probability updates live as you move the slider. The URL
            updates too, so any value you settle on is shareable.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <label htmlFor="n-range" className="field-label">
                People in the room
              </label>
              <input
                id="n-range"
                type="range"
                min={1}
                max={100}
                value={n}
                onChange={(e) => setN(clamp(Number(e.target.value)))}
                className="w-full accent-accent"
                aria-describedby="n-range-help"
              />
              <p id="n-range-help" className="mt-1 text-xs text-ink-500">
                Range: 1 to 100. Default 23.
              </p>
            </div>
            <div>
              <label htmlFor="n-number" className="field-label">
                or type n
              </label>
              <input
                id="n-number"
                type="number"
                min={1}
                max={100}
                value={n}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  if (Number.isFinite(v)) setN(clamp(v));
                }}
                className="select-field w-24 text-center tabular-nums"
              />
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-accent-300/60 bg-accent-100/30 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">
                P(at least two share)
              </p>
              <p className="mt-1 text-3xl font-semibold tabular-nums text-ink-950">
                {/* SlideCountUp: chases the live target so the slider
                    drag reads as smooth follow, not a chain of resets. */}
                <SlideCountUp to={p} format={(v) => formatProb(v)} />
              </p>
              <p className="mt-1 text-sm text-ink-700">
                In a room of {n}, that's the chance some pair matches.
              </p>
            </div>
            <div className="rounded-xl border border-ink-200 bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                P(someone matches you)
              </p>
              <p className="mt-1 text-3xl font-semibold tabular-nums text-ink-950">
                <SlideCountUp to={pYours} format={(v) => formatProb(v)} />
              </p>
              <p className="mt-1 text-sm text-ink-700">
                A fundamentally different — and much smaller — number among
                the {n - 1} others.
              </p>
            </div>
          </div>
        </div>

        {/* Result region — live, so always rendered. The slider drives n,
            and the result re-renders. */}
        <div aria-live="polite" aria-atomic="true">
          <ParadoxResultBlock n={n} shareUrl={shareUrl} />
        </div>
      </div>
    </section>
  );
}
