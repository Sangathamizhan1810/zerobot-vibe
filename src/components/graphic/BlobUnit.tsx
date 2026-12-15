/**
 * Blob desktop companion — concept illustration drawn as stacked layers so it
 * can be shown as an exploded technical view and then assembled on scroll.
 * [data-layer] groups hold each component plus its callout label.
 */

export const BLOB_EXPLODE: Record<string, { x: number; y: number }> = {
  antenna: { x: -10, y: -150 },
  screen: { x: 0, y: -105 },
  shell: { x: 0, y: 0 },
  pcb: { x: 10, y: 120 },
  battery: { x: 20, y: 190 },
  base: { x: 30, y: 250 },
};

function Label({ x1, y, text }: { x1: number; y: number; text: string }) {
  return (
    <g className="blob-label">
      <path d={`M${x1},${y} L${x1 + 24},${y} L390,${y}`} className="zb-accent-s blob-label-line" strokeWidth={1} />
      <circle cx={x1} cy={y} r={3} className="zb-accent-f" />
      <text x={398} y={y + 4} className="zb-callout-text">
        {text}
      </text>
    </g>
  );
}

export function BlobUnit({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 500" className={className} style={{ overflow: "visible" }} role="img" aria-label="Blob desktop companion robot, concept view">
      <g className="blob-stack">
        {/* DRIVE BASE */}
        <g data-layer="base">
          <path d="M96,408 C96,392 140,384 200,384 C260,384 304,392 304,408 L304,420 C304,432 260,440 200,440 C140,440 96,432 96,420 Z" className="zb-metal-dark" />
          <path d="M96,408 C96,392 140,384 200,384 C260,384 304,392 304,408 L304,420 C304,432 260,440 200,440 C140,440 96,432 96,420 Z" className="zb-edge" />
          <path d="M100,410 C120,420 280,420 300,410" className="zb-line" strokeWidth={1} />
          <rect x={168} y={424} width={64} height={3} rx={1.5} className="zb-accent-f blob-led" />
          <Label x1={306} y={412} text="DRIVE BASE" />
        </g>

        {/* POWER CELL */}
        <g data-layer="battery">
          <rect x={150} y={330} width={100} height={40} rx={10} className="zb-metal-hi" />
          <rect x={150} y={330} width={100} height={40} rx={10} className="zb-edge" />
          <rect x={250} y={343} width={7} height={14} rx={2} className="zb-metal-dark" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={162 + i * 20} y={342} width={14} height={16} rx={3} className="zb-accent-f" opacity={0.25 + i * 0.2} />
          ))}
          <Label x1={258} y={350} text="POWER CELL" />
        </g>

        {/* CONTROL BOARD */}
        <g data-layer="pcb">
          <rect x={125} y={250} width={150} height={62} rx={6} className="zb-metal-dark" />
          <rect x={125} y={250} width={150} height={62} rx={6} className="zb-edge" />
          <rect x={180} y={262} width={40} height={38} rx={3} className="zb-metal-hi" />
          <path d="M135,262 L170,262 L180,272 M135,300 L170,300 L180,290 M220,280 L265,280 M240,260 L240,280" className="zb-accent-s" strokeWidth={1.2} />
          <circle cx={262} cy={300} r={3} className="zb-accent-f blob-led" />
          <Label x1={277} y={281} text="CONTROL BOARD" />
        </g>

        {/* SOFT SHELL */}
        <g data-layer="shell">
          <circle cx={66} cy={262} r={15} className="zb-metal-hi" />
          <circle cx={66} cy={262} r={15} className="zb-edge" />
          <circle cx={334} cy={262} r={15} className="zb-metal-hi" />
          <circle cx={334} cy={262} r={15} className="zb-edge" />
          <path d="M200,118 C292,118 334,186 334,268 C334,350 284,396 200,396 C116,396 66,350 66,268 C66,186 108,118 200,118 Z" className="zb-metal" />
          <path d="M200,118 C292,118 334,186 334,268 C334,350 284,396 200,396 C116,396 66,350 66,268 C66,186 108,118 200,118 Z" className="zb-edge" />
          <path d="M104,206 C118,164 150,140 186,134" fill="none" stroke="#fff" strokeOpacity={0.18} strokeWidth={6} strokeLinecap="round" />
          <Label x1={336} y={230} text="SOFT SHELL" />
        </g>

        {/* EXPRESSIVE DISPLAY + FACE */}
        <g data-layer="screen">
          <rect x={106} y={186} width={188} height={122} rx={54} className="zb-lens" />
          <rect x={106} y={186} width={188} height={122} rx={54} className="zb-edge" />
          <rect x={106} y={186} width={188} height={122} rx={54} className="zb-accent-f blob-screen-glow" />
          <g className="blob-face">
            <g className="blob-eye-look">
              <g className="blob-eye-open">
              <g className="blob-eye-blink">
                <ellipse cx={162} cy={242} rx={15} ry={21} className="zb-accent-f" />
                <ellipse cx={238} cy={242} rx={15} ry={21} className="zb-accent-f" />
                <ellipse cx={157} cy={234} rx={4} ry={5} className="zb-glint" />
                <ellipse cx={233} cy={234} rx={4} ry={5} className="zb-glint" />
              </g>
              </g>
              <path d="M186,280 Q200,290 214,280" className="zb-accent-s blob-smile" strokeWidth={3} strokeLinecap="round" />
            </g>
          </g>
          <Label x1={296} y={198} text="EXPRESSIVE DISPLAY" />
        </g>

        {/* SENSOR ANTENNA */}
        <g data-layer="antenna">
          <path d="M212,122 C218,104 226,88 236,76" className="zb-spring" strokeWidth={5} strokeLinecap="round" />
          <circle cx={238} cy={72} r={9} className="zb-accent-f blob-antenna" />
          <Label x1={249} y={72} text="SENSOR ANTENNA" />
        </g>
      </g>
    </svg>
  );
}
