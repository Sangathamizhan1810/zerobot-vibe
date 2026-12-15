/**
 * Articulated companion arm, drawn as a real kinematic chain.
 *
 * Every segment lives in two kinds of groups:
 *  - [data-asm="…"]  : assembly offset (parts fly in from scattered positions)
 *  - [data-pose="…"] : joint rotation (shoulder → elbow → wrist → fingers)
 * Pose groups are never inside assembly groups, so the two never fight.
 * All coordinates are authored in the same absolute viewBox space, so each
 * joint rotates around its real pivot (see JOINTS).
 */

export const JOINTS = {
  shoulder: [330, 520],
  elbow: [448, 318],
  wrist: [258, 214],
  fingerTop: [205, 226],
  fingerBot: [226, 234],
} as const;

const r2 = (n: number) => Math.round(n * 100) / 100;

/** Tangent hull of two circles: a tapered, rounded link between two joints. */
function hull(x1: number, y1: number, ra: number, x2: number, y2: number, rb: number) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const d = Math.hypot(dx, dy);
  const a = Math.atan2(dy, dx);
  const t = Math.acos((ra - rb) / d);
  const p = (cx: number, cy: number, r: number, ang: number) =>
    `${r2(cx + r * Math.cos(ang))},${r2(cy + r * Math.sin(ang))}`;
  const largeB = 2 * t > Math.PI ? 1 : 0;
  const largeA = 2 * Math.PI - 2 * t > Math.PI ? 1 : 0;
  return [
    `M${p(x1, y1, ra, a + t)}`,
    `L${p(x2, y2, rb, a + t)}`,
    `A${rb} ${rb} 0 ${largeB} 0 ${p(x2, y2, rb, a - t)}`,
    `L${p(x1, y1, ra, a - t)}`,
    `A${ra} ${ra} 0 ${largeA} 0 ${p(x1, y1, ra, a + t)}`,
    "Z",
  ].join(" ");
}

function Bolts({ cx, cy, r, n, size = 3.2, offset = 0 }: { cx: number; cy: number; r: number; n: number; size?: number; offset?: number }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const ang = offset + (i / n) * Math.PI * 2;
        const x = r2(cx + r * Math.cos(ang));
        const y = r2(cy + r * Math.sin(ang));
        return (
          <g key={i} className="asm-bolt">
            <circle cx={x} cy={y} r={size} className="zb-metal-hi" />
            <line x1={x - size * 0.6} y1={y} x2={x + size * 0.6} y2={y} className="zb-line" strokeWidth={1} />
          </g>
        );
      })}
    </>
  );
}

function JointCap({ cx, cy, r, bolts, hub }: { cx: number; cy: number; r: number; bolts: number; hub: number }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={r} className="zb-metal" />
      <circle cx={cx} cy={cy} r={r} className="zb-edge" />
      <circle cx={cx} cy={cy} r={r * 0.7} className="zb-metal-dark" />
      <circle cx={cx} cy={cy} r={r * 0.7} className="zb-line" strokeWidth={1} />
      <circle cx={cx} cy={cy} r={hub} className="zb-metal-hi" />
      <circle cx={cx} cy={cy} r={hub * 0.55} className="zb-accent-s arm-hub" strokeWidth={1.5} />
      <Bolts cx={cx} cy={cy} r={r * 0.85} n={bolts} offset={0.4} />
    </>
  );
}

export function RobotArm({ className = "" }: { className?: string }) {
  const [sx, sy] = JOINTS.shoulder;
  const [ex, ey] = JOINTS.elbow;
  const [wx, wy] = JOINTS.wrist;

  return (
    <svg
      viewBox="0 0 700 720"
      className={className}
      style={{ overflow: "visible" }}
      role="img"
      aria-label="ZeroBots robotic arm assembling"
    >
      {/* ── BASE ───────────────────────────── */}
      <g data-asm="base">
        <rect x={190} y={688} width={280} height={16} rx={8} className="zb-metal-dark" />
        <path d="M206,692 C206,662 238,646 330,646 C422,646 454,662 454,692 Z" className="zb-metal" />
        <path d="M206,692 C206,662 238,646 330,646 C422,646 454,662 454,692 Z" className="zb-edge" />
        <ellipse cx={330} cy={650} rx={94} ry={13} className="zb-line" strokeWidth={1.2} />
        <path d={hull(330, 640, 70, sx, sy, 44)} className="zb-metal" />
        <path d={hull(330, 640, 70, sx, sy, 44)} className="zb-edge" />
        <path d={hull(330, 630, 52, sx, sy, 30)} className="zb-line" strokeWidth={1} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={300} y={598 + i * 9} width={26} height={3} rx={1.5} className="zb-metal-dark" />
        ))}
        <circle cx={352} cy={604} r={4} className="zb-accent-f arm-led" />
      </g>

      {/* ── SHOULDER (J2) ───────────────────── */}
      <g data-pose="j2">
        <g data-asm="upper">
          <path d={hull(sx, sy, 38, ex, ey, 28)} className="zb-metal" />
          <path d={hull(sx, sy, 38, ex, ey, 28)} className="zb-edge" />
          <path d={hull(sx + 4, sy - 8, 22, ex - 2, ey + 4, 14)} className="zb-line" strokeWidth={1} />
          {[0, 1, 2, 3].map((i) => {
            const t = 0.32 + i * 0.07;
            const x = sx + (ex - sx) * t;
            const y = sy + (ey - sy) * t;
            return <line key={i} x1={x - 12} y1={y - 7} x2={x + 12} y2={y + 7} className="zb-line" strokeWidth={2} strokeLinecap="round" />;
          })}
          <path d="M362,540 C404,470 430,410 470,338" className="arm-cable" fill="none" strokeWidth={3} strokeLinecap="round" />
          <circle cx={409} cy={448} r={3.5} className="zb-accent-f arm-led" />
        </g>

        <g data-asm="shoulder-cap">
          <JointCap cx={sx} cy={sy} r={50} bolts={6} hub={14} />
        </g>

        {/* ── ELBOW (J3) ───────────────────── */}
        <g data-pose="j3">
          <g data-asm="fore">
            <path d={hull(ex, ey, 26, wx, wy, 17)} className="zb-metal" />
            <path d={hull(ex, ey, 26, wx, wy, 17)} className="zb-edge" />
            <path d={hull(ex - 6, ey - 2, 14, wx + 8, wy + 2, 8)} className="zb-line" strokeWidth={1} />
            <path d="M440,290 C392,250 322,222 272,194" className="arm-cable" fill="none" strokeWidth={2.5} strokeLinecap="round" />
          </g>

          <g data-asm="elbow-cap">
            <JointCap cx={ex} cy={ey} r={36} bolts={5} hub={10} />
          </g>

          {/* ── WRIST (J4) + HEAD + GRIPPER ── */}
          <g data-pose="j4">
            <g data-asm="head">
              <path d={hull(246, 212, 24, 190, 198, 34)} className="zb-metal" />
              <path d={hull(246, 212, 24, 190, 198, 34)} className="zb-edge" />
              <line x1={222} y1={182} x2={232} y2={158} className="zb-edge" strokeWidth={2} />
              <circle cx={233} cy={155} r={4.5} className="zb-accent-f arm-led" />
              <circle cx={180} cy={196} r={26} className="zb-accent-f arm-lens-glow" />
              <circle cx={180} cy={196} r={17} className="zb-lens" />
              <circle cx={180} cy={196} r={11} className="zb-accent-s" strokeWidth={1.5} />
              <circle cx={180} cy={196} r={5} className="zb-accent-f arm-lens-core" />
              <ellipse cx={174} cy={189} rx={3} ry={2} className="zb-glint" />
            </g>

            <g data-asm="finger-top">
              <g data-pose="finger-top">
                <path d="M205,222 C190,232 176,246 170,262 C168,268 174,271 178,265 C185,250 197,240 213,232 Z" className="zb-metal-hi" />
                <path d="M205,222 C190,232 176,246 170,262 C168,268 174,271 178,265 C185,250 197,240 213,232 Z" className="zb-edge" />
              </g>
            </g>
            <g data-asm="finger-bot">
              <g data-pose="finger-bot">
                <path d="M222,232 C222,250 216,266 206,278 C202,283 208,287 212,282 C224,268 232,252 232,236 Z" className="zb-metal-hi" />
                <path d="M222,232 C222,250 216,266 206,278 C202,283 208,287 212,282 C224,268 232,252 232,236 Z" className="zb-edge" />
              </g>
            </g>

            <g data-asm="wrist-cap">
              <JointCap cx={wx} cy={wy} r={22} bolts={4} hub={7} />
            </g>
          </g>
        </g>
      </g>

      {/* ── JOINT SNAP FLASHES ──────────────── */}
      <circle cx={sx} cy={sy} r={62} className="zb-accent-s snap-ring" data-joint="shoulder" strokeWidth={2} />
      <circle cx={ex} cy={ey} r={46} className="zb-accent-s snap-ring" data-joint="elbow" strokeWidth={2} />
      <circle cx={wx} cy={wy} r={32} className="zb-accent-s snap-ring" data-joint="wrist" strokeWidth={2} />

      {/* ── BLUEPRINT CALLOUTS ──────────────── */}
      <g className="arm-callouts">
        {[
          { d: "M410,676 L520,700 L660,700", x: 524, y: 690, t: "J1 · BASE YAW · 360°" },
          { d: "M374,544 L520,600 L660,600", x: 524, y: 590, t: "J2 · SHOULDER · 270°" },
          { d: "M478,298 L560,240 L690,240", x: 564, y: 230, t: "J3 · ELBOW · 180°" },
          { d: "M168,176 L122,96 L10,96", x: 10, y: 86, t: "VISION · DEPTH SENSOR" },
        ].map((c) => (
          <g key={c.t} className="arm-callout">
            <path d={c.d} className="zb-accent-s" strokeWidth={1} />
            <text x={c.x} y={c.y} className="zb-callout-text">
              {c.t}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
