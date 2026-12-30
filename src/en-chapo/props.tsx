import React from "react";

// Props for the English El Chapo short. All drawn with code, ink outlines, flat colours.
const INK = "#1d1512";

// the prison cell seen from the CCTV camera: bed, toilet, the shower's low half-wall at the back right
export const Cell: React.FC<{ dark?: number }> = ({ dark = 0 }) => (
  <g>
    <rect width={1080} height={1920} fill="#9a9a90" />
    <path d="M 0 1180 L 1080 1180 L 1080 1920 L 0 1920 Z" fill="#7e7c72" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${i * 135} 1180 L ${i * 135 - 200} 1920`} stroke="#6e6c62" strokeWidth={4} />)}
    <rect x={60} y={1020} width={420} height={170} fill="#5a5c60" stroke={INK} strokeWidth={6} />
    <rect x={60} y={980} width={420} height={60} rx={10} fill="#c8c4b8" stroke={INK} strokeWidth={5} />
    <rect x={80} y={950} width={120} height={50} rx={14} fill="#e8e4da" stroke={INK} strokeWidth={4} />
    <rect x={440} y={540} width={160} height={110} fill="#2a3a4a" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${470 + i * 50} 540 V 650`} stroke={INK} strokeWidth={6} />)}
    {/* shower corner */}
    <rect x={720} y={620} width={340} height={560} fill="#b8bcb8" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={720 + (i % 5) * 68} y={620 + Math.floor(i / 5) * 93} width={68} height={93} fill="none" stroke="#9aa09c" strokeWidth={3} />)}
    <path d="M 900 650 V 700 M 880 700 H 940" stroke="#7a7a7a" strokeWidth={10} strokeLinecap="round" />
    <rect x={630} y={980} width={60} height={200} fill="#d8d8d2" stroke={INK} strokeWidth={5} />
    <rect x={720} y={1000} width={340} height={180} fill="#a8aca8" stroke={INK} strokeWidth={6} />
    <rect width={1080} height={1920} fill="#000" opacity={dark} />
  </g>
);

// the CCTV overlay: REC dot, camera label, the timestamp
export const CCTV: React.FC<{ t: number; stamp: string }> = ({ t, stamp }) => (
  <g fontFamily="Oswald" fontWeight={700}>
    <rect width={1080} height={1920} fill="#6a8a6a" opacity={0.16} style={{ mixBlendMode: "multiply" }} />
    {Array.from({ length: 64 }, (_, i) => <rect key={i} x={0} y={i * 30} width={1080} height={2} fill="#000" opacity={0.12} />)}
    <rect x={0} y={((t * 300) % 2100) - 100} width={1080} height={60} fill="#fff" opacity={0.05} />
    <circle cx={110} cy={560} r={18} fill="#e8262a" opacity={Math.floor(t * 2) % 2 ? 1 : 0.2} />
    <text x={142} y={576} fontSize={44} fill="#fff">REC</text>
    <text x={970} y={576} fontSize={40} fill="#fff" textAnchor="end">CAM 03</text>
    <text x={540} y={1470} fontSize={44} fill="#fff" textAnchor="middle">{stamp}</text>
    {[[60, 520], [1020, 520], [60, 1500], [1020, 1500]].map(([x, y], i) => <path key={i} d={`M ${x} ${y + (y < 1000 ? 50 : -50)} V ${y} H ${x + (x < 500 ? 50 : -50)}`} stroke="#fff" strokeWidth={6} fill="none" />)}
  </g>
);

// a bank of monitors in the control room
export const Monitors: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-330 + (i % 3) * 220} y={-300 + Math.floor(i / 3) * 170} width={210} height={160} fill="#1a2a24" stroke={INK} strokeWidth={6} />)}
    {[0, 1, 2, 3, 4, 5].map((i) => i !== 1 && <rect key={`l${i}`} x={-320 + (i % 3) * 220} y={-290 + Math.floor(i / 3) * 170} width={190} height={140} fill="#4a6a5a" opacity={0.5} />)}
    <g transform="translate(-100 -290)">{children}</g>
    <rect x={-360} y={50} width={720} height={60} fill="#3a3a40" stroke={INK} strokeWidth={6} />
  </g>
);

// the tunnel seen straight down its length: timber frames, a string of bulbs, the air pipe, rails
export const TunnelView: React.FC<{ t: number; lit?: number; air?: number; speed?: number }> = ({ t, lit = 1, air = 0, speed = 0.4 }) => {
  const VX = 540, VY = 820;
  const rings = Array.from({ length: 9 }, (_, i) => ((i + (t * speed) % 1) / 9));
  return (
    <g>
      <rect width={1080} height={1920} fill="#2a1e16" />
      {rings.slice().reverse().map((k, i) => {
        const z = Math.pow(k, 2.2), w = 40 + z * 1400, h = 50 + z * 1700;
        return <g key={i}><rect x={VX - w / 2} y={VY - h * 0.45} width={w} height={h} fill="none" stroke="#7a5a3a" strokeWidth={4 + z * 40} opacity={0.4 + z * 0.6} />
          <circle cx={VX} cy={VY - h * 0.45 + 10 + z * 30} r={4 + z * 26} fill="#ffe08a" opacity={lit} />
          {lit > 0 && <circle cx={VX} cy={VY - h * 0.45 + 10 + z * 30} r={10 + z * 90} fill="#ffcc66" opacity={0.12 * lit} />}</g>;
      })}
      <path d={`M ${VX + 16} ${VY - 26} L ${VX + 22} ${VY - 22} L 1080 ${VY - 560} L 1080 ${VY - 700} Z`} fill="#9aa4a8" stroke="#1d1512" strokeWidth={4} opacity={0.9} />
      <path d={`M ${VX + 19} ${VY - 24} L 1080 ${VY - 630}`} stroke="#eaf4f8" strokeWidth={10} strokeDasharray="30 40" strokeDashoffset={-t * 300} opacity={air} />
      <path d={`M ${VX - 14} ${VY + 40} L 260 1920 M ${VX + 14} ${VY + 40} L 820 1920`} stroke="#8a8a90" strokeWidth={18} />
      {Array.from({ length: 10 }, (_, i) => { const z = Math.pow(((i + (t * speed * 1.6) % 1) / 10), 2); const y = VY + 40 + z * 1100; const hw = 14 + z * 300; return <path key={i} d={`M ${VX - hw} ${y} H ${VX + hw}`} stroke="#5a4028" strokeWidth={4 + z * 26} />; })}
      <rect width={1080} height={1920} fill="url(#tunVig)" />
      <defs><radialGradient id="tunVig" cx="0.5" cy="0.43" r="0.7"><stop offset="0.3" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.75" /></radialGradient></defs>
    </g>
  );
};

// the motorcycle on rails (side view), pulling a small cart
export const RailBike: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    {[-120, 120].map((wx) => <g key={wx} transform={`translate(${wx} 0) rotate(${t * 720})`}><circle r={54} fill="#2a2a2e" /><circle r={20} fill="#8a8a90" /><path d="M -50 0 H 50 M 0 -50 V 50" stroke="#5a5a5e" strokeWidth={4} /></g>)}
    <path d="M -150 -40 L -60 -90 L 80 -90 L 150 -40 L 120 -20 L -120 -20 Z" fill="#c8402a" />
    <rect x={-40} y={-120} width={110} height={30} rx={12} fill="#1a1a1e" />
    <path d="M 110 -90 L 140 -150 L 170 -150" fill="none" stroke="#3a3a3e" strokeWidth={10} strokeLinecap="round" />
    <rect x={-330} y={-70} width={170} height={60} fill="#6a5a44" />
    <circle cx={-290} cy={0} r={22} fill="#2a2a2e" /><circle cx={-200} cy={0} r={22} fill="#2a2a2e" />
  </g>
);

// the laundry cart (canvas bin on wheels), with a cap peeking out
export const LaundryCart: React.FC<{ x: number; y: number; s?: number; peek?: number; t?: number }> = ({ x, y, s = 1, peek = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <g transform={`translate(30 ${-260 - peek * 70})`} strokeWidth={5}>
      <path d="M -70 30 C -70 -40 70 -40 70 30 Z" fill="#1a1a1e" />
      <path d="M -70 26 L 120 34 L 70 44 L -70 40 Z" fill="#121216" />
      <ellipse cx={0} cy={56} rx={60} ry={26} fill="#c8946a" />
      <circle cx={-22} cy={54} r={6} fill={INK} stroke="none" /><circle cx={22} cy={54} r={6} fill={INK} stroke="none" />
    </g>
    <path d="M -200 -240 L 200 -240 L 180 -20 L -180 -20 Z" fill="#c8b890" />
    {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={-150 + i * 60} cy={-246} rx={44} ry={26} fill={["#f2f0ea", "#b8c8d8", "#e8e0d0"][i % 3]} />)}
    <path d="M -180 -150 H 180" stroke="#a89870" strokeWidth={4} />
    <path d="M 200 -230 L 260 -260" strokeWidth={10} strokeLinecap="round" />
    {[-140, 140].map((wx) => <circle key={wx} cx={wx} cy={0} r={22} fill="#2a2a2e" transform={`rotate(${t * 500} ${wx} 0)`} />)}
  </g>
);

// a film clapperboard
export const Clapper: React.FC<{ x: number; y: number; s?: number; open?: number; rot?: number; title?: string }> = ({ x, y, s = 1, open = 0, rot = 0, title = "" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <rect x={-260} y={-120} width={520} height={340} fill="#1a1a1e" />
    {[0, 1, 2].map((i) => <path key={i} d={`M -240 ${-40 + i * 80} H 240`} stroke="#f2f0ea" strokeWidth={4} />)}
    <text x={-230} y={-60} fontFamily="Oswald" fontWeight={700} fontSize={50} fill="#f2f0ea" stroke="none">{title}</text>
    <text x={-230} y={30} fontFamily="Oswald" fontWeight={700} fontSize={40} fill="#f2f0ea" stroke="none">SCENE 1</text>
    <text x={-230} y={110} fontFamily="Oswald" fontWeight={700} fontSize={40} fill="#f2f0ea" stroke="none">TAKE 1</text>
    <g transform={`rotate(${-open * 28} -260 -120)`}>
      <rect x={-260} y={-190} width={520} height={70} fill="#1a1a1e" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-240 + i * 90} -190 l 50 0 l -40 70 l -50 0 Z`} fill="#f2f0ea" strokeWidth={3} />)}
    </g>
  </g>
);

// ADX Florence: low concrete blocks, razor-wire fences and the Colorado mountains
export const Supermax: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <path d={`M -40 ${y - 200} L 180 ${y - 520} L 380 ${y - 300} L 600 ${y - 600} L 860 ${y - 330} L 1120 ${y - 560} V ${y} H -40 Z`} fill="#7a8a9a" stroke={INK} strokeWidth={5} />
    <path d={`M 120 ${y - 430} L 180 ${y - 520} L 240 ${y - 440} Z M 540 ${y - 520} L 600 ${y - 600} L 660 ${y - 510} Z`} fill="#f2f4f6" />
    <rect x={-20} y={y - 40} width={1120} height={600} fill="#a8a48e" />
    {[[120, 300], [440, 360], [780, 280]].map(([x, w], i) => <g key={i}><rect x={x} y={y - 260 + i * 10} width={w} height={240 - i * 10} fill="#c8c6be" stroke={INK} strokeWidth={6} />
      {Array.from({ length: Math.floor(w / 46) }, (_, j) => <rect key={j} x={x + 20 + j * 46} y={y - 220 + i * 10} width={8} height={80} fill="#2a2a2e" />)}</g>)}
    {[y + 40, y + 120].map((fy) => <g key={fy}><path d={`M -20 ${fy} H 1100`} stroke="#5a5a5e" strokeWidth={5} />{Array.from({ length: 23 }, (_, j) => <circle key={j} cx={j * 50} cy={fy - 20} r={16} fill="none" stroke="#5a5a5e" strokeWidth={4} />)}</g>)}
  </g>
);

// a light bulb (genius) and a four-leaf clover (luck)
export const Bulb: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6}>
    <circle r={150} fill="#fff4a0" opacity={0.3 * glow} stroke="none" />
    <path d="M -70 30 C -120 -20 -90 -120 0 -120 C 90 -120 120 -20 70 30 C 50 50 44 70 44 90 H -44 C -44 70 -50 50 -70 30 Z" fill="#ffe46a" />
    <rect x={-44} y={90} width={88} height={50} rx={8} fill="#a8a8b0" />
    <path d="M -20 80 L -10 0 L 10 30 L 20 -20" fill="none" stroke="#c88a1a" strokeWidth={5} />
  </g>
);
export const Clover: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M 0 40 Q 20 140 -10 200" fill="none" stroke="#2a6a2a" strokeWidth={14} />
    {[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M 0 0 C -20 -40 -90 -50 -80 -100 C -70 -140 -10 -130 0 -90 C 10 -130 70 -140 80 -100 C 90 -50 20 -40 0 0 Z" fill="#4aaa4a" />)}
  </g>
);
