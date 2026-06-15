type RoomEntry = { idx: number; mmdd: string; longDate: string };
type Props = {
  entries: RoomEntry[];
  /** indices that collided (same MMDD as someone else in the room) */
  collisionGroupIdx: Map<string, number[]>;
};

const PALETTE = [
  "#ff5a3c",
  "#0e6b78",
  "#e94a2c",
  "#13a3b3",
  "#0b0f1a",
  "#7ecbd2",
];

/**
 * Visualise the "Simulate a room" sample. Each entry is a small rounded
 * card with its assigned MMDD; colliding entries share a coloured outline
 * AND a "match!" pill so the result reads without colour. Aria-described.
 */
export default function RoomSimulationGridSVG({
  entries,
  collisionGroupIdx,
}: Props) {
  const W = 1000;
  const cardW = 110;
  const cardH = 60;
  const gap = 8;
  const cols = Math.max(1, Math.floor((W - 16) / (cardW + gap)));
  const rows = Math.ceil(entries.length / cols);
  const H = 16 + rows * (cardH + gap);

  // Map idx -> { groupKey, groupIndex } (groupIndex picks a palette colour)
  const idxToGroup = new Map<number, { key: string; gi: number }>();
  let gi = 0;
  for (const [key, members] of collisionGroupIdx) {
    if (members.length > 1) {
      for (const m of members) idxToGroup.set(m, { key, gi });
      gi += 1;
    }
  }

  const collisionCount = Array.from(collisionGroupIdx.values()).filter(
    (a) => a.length > 1
  ).length;

  return (
    <figure>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="room-title room-desc"
        className="w-full h-auto"
      >
        <title id="room-title">Simulated room of {entries.length} people</title>
        <desc id="room-desc">
          {entries.length} cards, each labelled with a randomly assigned
          birthday. {collisionCount === 0
            ? "No two people share a birthday in this room."
            : `${collisionCount} group${collisionCount === 1 ? "" : "s"} of people share a birthday in this room, shown with matching outlines and "match!" pills.`}
        </desc>
        {entries.map((e, i) => {
          const col = i % cols;
          const row = Math.floor(i / cols);
          const x = 8 + col * (cardW + gap);
          const y = 8 + row * (cardH + gap);
          const grp = idxToGroup.get(e.idx);
          const matched = !!grp;
          const colour = matched ? PALETTE[grp.gi % PALETTE.length] : "#e6e8ec";
          return (
            <g key={e.idx}>
              <rect
                x={x}
                y={y}
                width={cardW}
                height={cardH}
                rx={8}
                fill="#fff"
                stroke={colour}
                strokeWidth={matched ? 3 : 1.5}
              />
              <text
                x={x + 10}
                y={y + 20}
                fontSize={11}
                fill="#6b7383"
                fontFamily="ui-sans-serif, system-ui"
              >
                #{e.idx + 1}
              </text>
              <text
                x={x + cardW - 10}
                y={y + 20}
                textAnchor="end"
                fontSize={11}
                fontFamily="ui-sans-serif, system-ui"
                fill={matched ? colour : "#9aa1ae"}
                fontWeight={matched ? 700 : 500}
              >
                {matched ? "match!" : ""}
              </text>
              <text
                x={x + cardW / 2}
                y={y + 44}
                textAnchor="middle"
                fontSize={16}
                fontWeight={700}
                fill="#0b0f1a"
                fontFamily="ui-sans-serif, system-ui"
              >
                {e.longDate}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
