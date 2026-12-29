import React from "react";

// Props for the English Escobar video (all drawn in code).
const INK = "#1d1512";

// a bundle of US dollars (green band) and a growing pile of bundles
export const DollarStack: React.FC<{ x: number; y: number; n?: number; s?: number }> = ({ x, y, n = 6, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`translate(${(i % 2) * 6} ${-i * 22})`}>
        <rect x={-120} y={-22} width={240} height={22} fill="#7aa86a" stroke={INK} strokeWidth={3} />
        <rect x={-26} y={-24} width={52} height={26} fill="#f2ecd2" stroke={INK} strokeWidth={2} />
      </g>
    ))}
    <g transform={`translate(0 ${-n * 22 - 6})`}>
      <rect x={-120} y={-70} width={240} height={70} rx={4} fill="#9cc48a" stroke={INK} strokeWidth={3} />
      <ellipse cx={0} cy={-35} rx={26} ry={28} fill="#c8e0b8" stroke="#3a6a3a" strokeWidth={3} />
      <text x={-80} y={-22} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={30} fill="#2a5a2a">100</text>
      <text x={80} y={-22} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={30} fill="#2a5a2a">100</text>
      <rect x={-26} y={-72} width={52} height={74} fill="#f2ecd2" stroke={INK} strokeWidth={2} opacity={0.9} />
      <text x={0} y={-24} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={34} fill="#2a5a2a">$</text>
    </g>
  </g>
);
export const MoneyPile: React.FC<{ x: number; y: number; k?: number; s?: number }> = ({ x, y, k = 1, s = 1 }) => {
  const rows = [[-300, 0], [-100, 0], [100, 0], [300, 0], [-200, -1], [0, -1], [200, -1], [-100, -2], [100, -2], [0, -3]];
  const shown = Math.round(rows.length * Math.min(1, Math.max(0, k)));
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{rows.slice(0, shown).map(([dx, r], i) => <DollarStack key={i} x={dx} y={r * 150} n={4} s={0.8} />)}</g>;
};

// a white brick of cocaine wrapped in tape
export const Brick: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-60} y={-36} width={120} height={72} rx={10} fill="#f2f0ea" stroke={INK} strokeWidth={4} />
    <path d="M -60 -6 H 60 M -20 -36 V 36" stroke="#c8b070" strokeWidth={10} opacity={0.8} />
  </g>
);

// a small propeller plane (the smuggling flights)
export const SmallPlane: React.FC<{ x: number; y: number; s?: number; t?: number; flip?: boolean }> = ({ x, y, s = 1, t = 0, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M -150 -6 L -190 -70 L -160 -70 L -110 -10 Z" fill="#e8e4d8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -160 -8 Q -160 -30 -120 -32 L 110 -32 Q 160 -28 170 0 Q 160 22 110 22 L -120 22 Q -160 18 -160 -8 Z" fill="#f4f2ec" stroke={INK} strokeWidth={5} />
    <path d="M -150 4 H 160" stroke="#c4242e" strokeWidth={6} />
    {[-40, 0, 40].map((cx) => <rect key={cx} x={cx} y={-24} width={26} height={16} rx={4} fill="#2a3a4a" />)}
    <path d="M 120 -26 Q 140 -26 150 -10 L 120 -10 Z" fill="#2a3a4a" />
    <path d="M -30 -32 L -60 -110 L -10 -110 L 30 -32 Z" fill="#e8e4d8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={170} y={-12} width={10} height={20} fill="#5a5a5a" stroke={INK} strokeWidth={2} />
    <ellipse cx={184} cy={-2} rx={6} ry={44 * Math.abs(Math.sin(t * 40))} fill="#888" opacity={0.6} />
  </g>
);

// a passenger airliner (Boeing 727 shape, generic livery)
export const Airliner: React.FC<{ x: number; y: number; s?: number; fall?: number; t?: number }> = ({ x, y, s = 1, fall = 0, t = 0 }) => (
  <g transform={`translate(${x + fall * 240} ${y + fall * fall * 1100}) rotate(${fall * 50}) scale(${s})`}>
    {fall > 0 && Array.from({ length: 10 }, (_, i) => <circle key={i} cx={-240 - i * 48} cy={-i * 34} r={30 + i * 10} fill="#2e2a2a" opacity={0.6 - i * 0.05} />)}
    {fall > 0.04 && <path d={`M -60 -20 Q -120 ${-60 + Math.sin(t * 20) * 10} -190 -10 Q -120 24 -60 16 Z`} fill="#ff7a2a" />}
    <path d="M -300 -16 L -350 -130 L -290 -130 L -220 -24 Z" fill="#f2f2f4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -360 -130 L -270 -130" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <path d="M -320 -20 Q -320 -56 -270 -56 L 260 -56 Q 350 -50 372 -12 Q 350 24 260 26 L -270 26 Q -320 24 -320 -20 Z" fill="#f6f6f8" stroke={INK} strokeWidth={5} />
    <path d="M -310 2 L 362 2" stroke="#c4242e" strokeWidth={8} />
    {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={-200 + i * 40} cy={-28} rx={10} ry={9} fill="#2a3a4a" />)}
    <path d="M 318 -46 Q 342 -46 360 -24 L 322 -24 Z" fill="#2a3a4a" />
    <path d="M -20 12 L -150 130 L -90 130 L 80 12 Z" fill="#dcdce0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

// Medellín: houses climbing up a hill (the comunas)
export const SlumHill: React.FC<{ y: number; t?: number; dusk?: boolean }> = ({ y, dusk }) => {
  const C = ["#e8a050", "#c8583a", "#e8d070", "#6aa0c0", "#d87a8a", "#a8c070", "#f2ece0"];
  const houses = Array.from({ length: 44 }, (_, i) => {
    const row = Math.floor(i / 11), col = i % 11;
    return { x: -40 + col * 110 + (row % 2) * 50, y: y - 420 + row * 110 + Math.abs(col - 5) * 18, c: C[(i * 5 + row) % C.length], w: 90 + (i % 3) * 10 };
  });
  return (
    <g>
      <path d={`M -100 ${y - 380} Q 300 ${y - 560} 540 ${y - 520} T 1200 ${y - 400} V ${y + 600} H -100 Z`} fill={dusk ? "#4a5a3a" : "#6a8a4a"} stroke={INK} strokeWidth={5} />
      {houses.map((h, i) => (
        <g key={i}>
          <rect x={h.x} y={h.y} width={h.w} height={80} fill={dusk ? "#8a7a6a" : h.c} stroke={INK} strokeWidth={3} />
          <path d={`M ${h.x - 6} ${h.y} L ${h.x + h.w / 2} ${h.y - 26} L ${h.x + h.w + 6} ${h.y} Z`} fill={dusk ? "#5a3a2a" : "#a84a2a"} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <rect x={h.x + 14} y={h.y + 20} width={22} height={24} fill={dusk && i % 3 ? "#ffd27a" : "#2a3a4a"} stroke={INK} strokeWidth={2} />
          <rect x={h.x + h.w - 38} y={h.y + 36} width={20} height={44} fill="#5a3a22" stroke={INK} strokeWidth={2} />
        </g>
      ))}
    </g>
  );
};

// Colombia's Congress (Capitolio Nacional): a long colonnade
export const Capitol: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 900 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-520} width={w} height={520} fill="#e8e0cc" stroke={INK} strokeWidth={6} />
    <rect x={-w / 2 - 20} y={-560} width={w + 40} height={50} fill="#d8ceb4" stroke={INK} strokeWidth={5} />
    <path d={`M ${-w / 2 - 30} -560 L 0 -680 L ${w / 2 + 30} -560 Z`} fill="#d8ceb4" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-w / 2 + 30 + i * ((w - 60) / 9) - 18} y={-500} width={36} height={440} fill="#f4eee0" stroke={INK} strokeWidth={3} />)}
    <rect x={-w / 2 - 40} y={-60} width={w + 80} height={60} fill="#cfc4a8" stroke={INK} strokeWidth={5} />
    <text x={0} y={-590} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={34} fill="#6a5a3a" letterSpacing={6}>CONGRESO</text>
  </g>
);

// a magazine cover listing billionaires (generic, no real logo)
export const Magazine: React.FC<{ x: number; y: number; s?: number; rot?: number; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-250} y={-340} width={500} height={680} fill="#000" opacity={0.3} transform="translate(12 14)" />
    <rect x={-250} y={-340} width={500} height={680} fill="#f4f0e4" stroke={INK} strokeWidth={5} />
    <rect x={-250} y={-340} width={500} height={130} fill="#1a1a1e" />
    <text x={0} y={-252} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={60} fill="#e8c040" letterSpacing={4}>THE RICH LIST</text>
    <svg x={-220} y={-200} width={440} height={420} viewBox="0 0 440 420">{children}</svg>
    <rect x={-250} y={220} width={500} height={120} fill="#c4161c" />
    <text x={0} y={296} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={54} fill="#fff">WORLD'S BILLIONAIRES</text>
  </g>
);

// a small football pitch seen from the side (the fields he built)
export const Pitch: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 700 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M ${-w / 2} 0 L ${w / 2} 0 L ${w / 2 + 80} 160 L ${-w / 2 - 80} 160 Z`} fill="#5aa04a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M 0 0 L 0 160 M ${-w / 2 - 40} 80 H ${w / 2 + 40}`} stroke="#f4f4f0" strokeWidth={4} opacity={0.7} />
    <ellipse cx={0} cy={80} rx={70} ry={26} fill="none" stroke="#f4f4f0" strokeWidth={4} opacity={0.7} />
    {[-1, 1].map((d) => <g key={d}><path d={`M ${d * (w / 2 + 30)} 100 V 20 H ${d * (w / 2 - 50)} V 100`} fill="none" stroke="#f4f4f0" strokeWidth={8} /></g>)}
    <circle cx={80} cy={110} r={14} fill="#fff" stroke={INK} strokeWidth={3} />
  </g>
);

// La Catedral: the prison on the mountain he built for himself (interior props: bar, jacuzzi)
export const Catedral: React.FC<{ x: number; y: number; s?: number; build?: number }> = ({ x, y, s = 1, build = 1 }) => {
  const b = Math.min(1, Math.max(0, build));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -560 0 Q -300 -260 0 -300 Q 300 -260 560 0 Z" fill="#4a6a3a" stroke={INK} strokeWidth={5} />
      <g transform={`translate(0 ${-280}) scale(1 ${b})`}>
        <rect x={-260} y={-200} width={520} height={200} fill="#d8d0bc" stroke={INK} strokeWidth={5} />
        <path d="M -280 -200 L 0 -280 L 280 -200 Z" fill="#a84a2a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-230 + i * 80} y={-150} width={44} height={56} fill="#2a3a4a" stroke={INK} strokeWidth={3} />)}
        <rect x={-30} y={-90} width={60} height={90} fill="#5a3a22" stroke={INK} strokeWidth={3} />
      </g>
      {b > 0.9 && <path d="M -520 -40 L 520 -40" stroke="#5a5a5a" strokeWidth={5} strokeDasharray="10 14" />}
    </g>
  );
};
export const BarCounter: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-300} width={400} height={30} fill="#6a4228" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={-180 + i * 64} y={-360} width={22} height={60} rx={6} fill={["#3a6a3a", "#8a3a2a", "#c8a040"][i % 3]} stroke={INK} strokeWidth={2.5} /><rect x={-174 + i * 64} y={-378} width={10} height={20} fill="#2a2a2a" /></g>)}
    <rect x={-220} y={-160} width={440} height={160} fill="#8a5a34" stroke={INK} strokeWidth={5} />
    <rect x={-230} y={-180} width={460} height={26} fill="#5a3a22" stroke={INK} strokeWidth={4} />
    {[-120, 0, 120].map((cx) => <g key={cx}><path d={`M ${cx} 0 V 60`} stroke="#3a3a3a" strokeWidth={6} /><ellipse cx={cx} cy={-4} rx={34} ry={10} fill="#c4242e" stroke={INK} strokeWidth={3} /></g>)}
  </g>
);
export const Jacuzzi: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={220} ry={70} fill="#e8e4dc" stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={-6} rx={190} ry={54} fill="#6ac0e0" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={-150 + i * 34} cy={-6 + Math.sin(t * 6 + i) * 12} r={6 + (i % 3) * 3} fill="#fff" opacity={0.7} />)}
    <path d="M -220 0 V 60 Q 0 120 220 60 V 0" fill="#d8d4cc" stroke={INK} strokeWidth={5} />
  </g>
);

// tiled rooftops of a Medellín neighbourhood (the final chase)
export const Rooftops: React.FC<{ y: number; night?: boolean }> = ({ y, night }) => (
  <g>
    {[-60, 300, 640, 960].map((x, i) => (
      <g key={i}>
        <rect x={x} y={y + (i % 2) * 40} width={340} height={900} fill={night ? "#5a4a44" : "#c8a882"} stroke={INK} strokeWidth={5} />
        <path d={`M ${x - 20} ${y + (i % 2) * 40} L ${x + 170} ${y - 90 + (i % 2) * 40} L ${x + 360} ${y + (i % 2) * 40} Z`} fill={night ? "#6a3426" : "#b0502e"} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M ${x + k * 60} ${y + (i % 2) * 40} L ${x + 170} ${y - 90 + (i % 2) * 40}`} stroke={night ? "#4a2418" : "#8a3a22"} strokeWidth={3} opacity={0.6} />)}
        {Array.from({ length: 4 }, (_, k) => <rect key={k} x={x + 40 + (k % 2) * 160} y={y + 120 + (i % 2) * 40 + Math.floor(k / 2) * 180} width={80} height={100} fill={night ? (k + i) % 3 ? "#ffd27a" : "#2a2a32" : "#3a4a5a"} stroke={INK} strokeWidth={3} />)}
      </g>
    ))}
  </g>
);

// a 1990s mobile radio-phone
export const BrickPhone: React.FC<{ x: number; y: number; s?: number; rot?: number; glow?: number }> = ({ x, y, s = 1, rot = 0, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow > 0 && [1, 2, 3].map((r) => <path key={r} d={`M ${-30 - r * 30} ${-150 - r * 20} Q 0 ${-190 - r * 34} ${30 + r * 30} ${-150 - r * 20}`} fill="none" stroke="#ffcc33" strokeWidth={8} opacity={glow * (1 - r * 0.22)} />)}
    <path d="M 20 -100 V -170" stroke="#1a1a1e" strokeWidth={12} strokeLinecap="round" />
    <rect x={-36} y={-110} width={72} height={200} rx={12} fill="#2a2a30" stroke={INK} strokeWidth={4} />
    <rect x={-24} y={-90} width={48} height={34} fill="#9ab88a" stroke={INK} strokeWidth={2} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-24 + (i % 3) * 18} y={-40 + Math.floor(i / 3) * 20} width={12} height={12} rx={3} fill="#6a6a72" />)}
  </g>
);

// a pair of handcuffs (extradition)
export const Handcuffs: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill="none" stroke="#b8bcc4" strokeWidth={18}>
    <circle cx={-90} cy={0} r={60} /><circle cx={90} cy={0} r={60} />
    <path d="M -30 0 H 30" strokeWidth={10} strokeDasharray="12 6" />
    <circle cx={-90} cy={0} r={60} stroke={INK} strokeWidth={3} /><circle cx={90} cy={0} r={60} stroke={INK} strokeWidth={3} />
  </g>
);

// a "WANTED" poster with a portrait slot
export const Wanted: React.FC<{ x: number; y: number; s?: number; rot?: number; reward?: string; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, reward, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-230} y={-320} width={460} height={640} fill="#000" opacity={0.3} transform="translate(10 12)" />
    <rect x={-230} y={-320} width={460} height={640} fill="#efe2c0" stroke={INK} strokeWidth={5} />
    <text x={0} y={-232} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={92} fill="#2a1a10" letterSpacing={6}>WANTED</text>
    <svg x={-170} y={-200} width={340} height={340} viewBox="0 0 340 340"><rect width={340} height={340} fill="#c8b890" />{children}</svg>
    <rect x={-170} y={-200} width={340} height={340} fill="none" stroke={INK} strokeWidth={4} />
    {reward && <text x={0} y={240} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={64} fill="#8a1a14">{reward}</text>}
  </g>
);

// a simplified map of the Caribbean: Colombia (south) and the USA (north), the sea between
export const CaribMap: React.FC<{ hiCol?: string; hiUsa?: string }> = ({ hiCol = "#f2e2a8", hiUsa = "#e6d8b4" }) => (
  <g>
    <rect x={-200} y={-200} width={1500} height={2400} fill="#8ec2d4" />
    {/* USA (Florida peninsula + Gulf coast) */}
    <path d="M -100 120 L 1200 120 L 1200 380 L 880 400 Q 840 520 860 640 Q 800 640 760 520 Q 700 420 560 430 Q 400 430 300 470 Q 160 500 -100 460 Z" fill={hiUsa} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {/* Cuba and the islands */}
    <path d="M 640 760 Q 820 720 1000 800 Q 900 820 760 800 Q 680 792 640 760 Z" fill="#e6d8b4" stroke={INK} strokeWidth={4} />
    <path d="M 1060 860 Q 1120 840 1180 870 Q 1120 884 1060 860 Z" fill="#e6d8b4" stroke={INK} strokeWidth={4} />
    {/* Central America and Colombia */}
    <path d="M -100 900 Q 100 980 260 1160 Q 360 1260 460 1300 Q 540 1240 640 1230 Q 780 1220 900 1300 L 1200 1400 L 1200 2100 L -100 2100 Z" fill="#e6d8b4" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 460 1300 Q 540 1240 640 1230 Q 780 1220 900 1300 L 980 1500 Q 920 1700 760 1760 Q 600 1740 520 1600 Q 480 1460 460 1300 Z" fill={hiCol} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  </g>
);
