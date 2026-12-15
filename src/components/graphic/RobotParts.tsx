/**
 * Loose robot components that drift through the hero's 3D space:
 * the "spare parts" the arm is made from. Drawn as technical illustrations.
 */

export type PartKind = "servo" | "chip" | "nut" | "bearing" | "spring" | "cable" | "screw" | "sensor";

const r2 = (n: number) => Math.round(n * 100) / 100;

function Servo() {
  return (
    <>
      <rect x={4} y={54} width={112} height={12} rx={3} className="zb-metal-dark" />
      <rect x={4} y={54} width={112} height={12} rx={3} className="zb-edge" />
      <circle cx={10} cy={60} r={2.5} className="zb-lens" />
      <circle cx={110} cy={60} r={2.5} className="zb-lens" />
      <rect x={16} y={38} width={88} height={50} rx={7} className="zb-metal" />
      <rect x={16} y={38} width={88} height={50} rx={7} className="zb-edge" />
      <rect x={60} y={70} width={34} height={3} rx={1.5} className="zb-accent-f" opacity={0.7} />
      <rect x={60} y={77} width={22} height={2} rx={1} className="zb-metal-hi" />
      <circle cx={38} cy={38} r={13} className="zb-metal-hi" />
      <circle cx={38} cy={38} r={13} className="zb-edge" />
      <path d="M32,32 L84,24 C90,24 92,32 86,35 L40,46 Z" className="zb-metal-hi" />
      <path d="M32,32 L84,24 C90,24 92,32 86,35 L40,46 Z" className="zb-edge" />
      <circle cx={38} cy={38} r={4} className="zb-accent-s" strokeWidth={1.4} />
      <circle cx={70} cy={29} r={1.8} className="zb-lens" />
      <circle cx={80} cy={27.5} r={1.8} className="zb-lens" />
      <path d="M104,80 C118,86 116,102 100,110" className="zb-accent-s" strokeWidth={1.6} />
      <path d="M104,74 C122,82 122,106 106,114" className="zb-line" strokeWidth={1.6} />
    </>
  );
}

function Chip() {
  const pins = Array.from({ length: 7 }, (_, i) => 32 + i * 9.3);
  return (
    <>
      {pins.map((p) => (
        <g key={p} className="zb-line" strokeWidth={2.4} strokeLinecap="round">
          <line x1={p} y1={16} x2={p} y2={26} />
          <line x1={p} y1={94} x2={p} y2={104} />
          <line x1={16} y1={p} x2={26} y2={p} />
          <line x1={94} y1={p} x2={104} y2={p} />
        </g>
      ))}
      <rect x={26} y={26} width={68} height={68} rx={6} className="zb-metal-dark" />
      <rect x={26} y={26} width={68} height={68} rx={6} className="zb-edge" />
      <rect x={42} y={42} width={36} height={36} rx={3} className="zb-metal-hi" />
      <path d="M42,60 L34,60 M78,52 L88,52 L88,40 M60,78 L60,88" className="zb-accent-s" strokeWidth={1.2} />
      <circle cx={34} cy={34} r={2.2} className="zb-accent-f" />
    </>
  );
}

function Nut() {
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    return `${r2(60 + 44 * Math.cos(a))},${r2(60 + 44 * Math.sin(a))}`;
  }).join(" ");
  return (
    <>
      <polygon points={pts} className="zb-metal" />
      <polygon points={pts} className="zb-edge" />
      <circle cx={60} cy={60} r={36} className="zb-line" strokeWidth={1} />
      <circle cx={60} cy={60} r={19} className="zb-lens" />
      <circle cx={60} cy={60} r={19} className="zb-edge" />
      <path d="M46,56 A16,16 0 0 1 64,44" className="zb-accent-s" strokeWidth={1.2} />
    </>
  );
}

function Bearing() {
  return (
    <>
      <circle cx={60} cy={60} r={50} className="zb-metal" />
      <circle cx={60} cy={60} r={50} className="zb-edge" />
      <circle cx={60} cy={60} r={40} className="zb-metal-dark" />
      {Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2;
        return <circle key={i} cx={r2(60 + 32 * Math.cos(a))} cy={r2(60 + 32 * Math.sin(a))} r={6.5} className="zb-metal-hi" />;
      })}
      <circle cx={60} cy={60} r={24} className="zb-metal" />
      <circle cx={60} cy={60} r={24} className="zb-edge" />
      <circle cx={60} cy={60} r={14} className="zb-lens" />
      <path d="M22,40 A44,44 0 0 1 44,18" className="zb-accent-s" strokeWidth={1.4} />
    </>
  );
}

function Spring() {
  return (
    <>
      {Array.from({ length: 9 }, (_, i) => (
        <path key={`b${i}`} d={`M${16 + i * 11},88 C${10 + i * 11},60 ${22 + i * 11},34 ${22 + i * 11},32`} className="zb-line" strokeWidth={3} strokeLinecap="round" />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <path key={`f${i}`} d={`M${22 + i * 11},32 C${32 + i * 11},44 ${30 + i * 11},76 ${27 + i * 11},88`} className="zb-spring" strokeWidth={4} strokeLinecap="round" />
      ))}
      <path d="M14,88 L112,88" className="zb-edge" strokeWidth={1} opacity={0.5} />
    </>
  );
}

function Cable() {
  return (
    <>
      <path d="M8,92 C40,18 70,112 100,36" className="zb-cable-sheath" strokeWidth={9} strokeLinecap="round" />
      <path d="M8,92 C40,18 70,112 100,36" className="zb-accent-s" strokeWidth={1.4} strokeDasharray="2 7" strokeLinecap="round" />
      <g transform="rotate(-24 104 28)">
        <rect x={94} y={18} width={22} height={18} rx={3} className="zb-metal-hi" />
        <rect x={94} y={18} width={22} height={18} rx={3} className="zb-edge" />
        <rect x={116} y={22} width={6} height={10} rx={1} className="zb-metal-dark" />
      </g>
      <rect x={0} y={88} width={14} height={14} rx={3} className="zb-metal-dark" />
    </>
  );
}

function Screw() {
  return (
    <>
      <path d="M50,28 L70,28 L70,92 L60,110 L50,92 Z" className="zb-metal" />
      <path d="M50,28 L70,28 L70,92 L60,110 L50,92 Z" className="zb-edge" />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={50} y1={34 + i * 7} x2={70} y2={30 + i * 7} className="zb-line" strokeWidth={1.6} />
      ))}
      <rect x={36} y={12} width={48} height={18} rx={5} className="zb-metal-hi" />
      <rect x={36} y={12} width={48} height={18} rx={5} className="zb-edge" />
      <line x1={46} y1={21} x2={74} y2={21} className="zb-accent-s" strokeWidth={1.4} />
    </>
  );
}

function Sensor() {
  return (
    <>
      <circle cx={60} cy={60} r={48} className="zb-metal" />
      <circle cx={60} cy={60} r={48} className="zb-edge" />
      <circle cx={60} cy={60} r={36} className="zb-metal-dark" />
      <circle cx={60} cy={60} r={24} className="zb-lens" />
      <circle cx={60} cy={60} r={15} className="zb-accent-s" strokeWidth={1.6} />
      <circle cx={60} cy={60} r={6} className="zb-accent-f" />
      <ellipse cx={51} cy={50} rx={5} ry={3} className="zb-glint" />
      <circle cx={94} cy={30} r={3} className="zb-accent-f" />
    </>
  );
}

const PARTS: Record<PartKind, () => React.JSX.Element> = {
  servo: Servo,
  chip: Chip,
  nut: Nut,
  bearing: Bearing,
  spring: Spring,
  cable: Cable,
  screw: Screw,
  sensor: Sensor,
};

export function RobotPart({ kind, className = "" }: { kind: PartKind; className?: string }) {
  const Part = PARTS[kind];
  return (
    <svg viewBox="0 0 120 120" className={className} style={{ overflow: "visible" }} aria-hidden="true">
      <Part />
    </svg>
  );
}
