import React from "react";
import { INK } from "../en-hitler/props";

// Props for the English Napoleon video (all new, same ink-outline flat style as the other videos).

// field gun (an 1790s Gribeauval 8-pounder), facing right; fire = 0..1 muzzle flash, recoil pushes it back
export const Cannon: React.FC<{ x: number; y: number; s?: number; fire?: number; flip?: boolean }> = ({ x, y, s = 1, fire = 0, flip }) => {
  const rc = fire > 0 && fire < 1 ? Math.sin(fire * Math.PI) * 26 : 0;
  return (
    <g transform={`translate(${x - rc * (flip ? -1 : 1)} ${y}) scale(${flip ? -s : s} ${s})`}>
      {fire > 0 && fire < 1 && (
        <g opacity={1 - fire}>
          <circle cx={300} cy={-150} r={60 + fire * 140} fill="#d8d2c8" opacity={0.7} />
          <path d={`M 250 -150 L ${330 + fire * 120} -200 L ${310 + fire * 140} -150 L ${330 + fire * 120} -100 Z`} fill="#ffcf4a" stroke="#ff8a2a" strokeWidth={6} />
          <circle cx={262} cy={-150} r={30} fill="#fff4c8" />
        </g>
      )}
      {/* trail and carriage */}
      <path d="M -190 -10 L -40 -110 L 60 -110 L 80 -80 L -150 10 Z" fill="#5a6a3a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {/* barrel */}
      <path d="M -60 -170 C -60 -196 -40 -204 -20 -200 L 250 -166 L 250 -134 L -20 -110 C -40 -106 -60 -114 -60 -140 Z" fill="#8a6a2a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 40 -188 L 40 -122 M 150 -174 L 150 -130 M 236 -168 L 236 -132" stroke="#5a4418" strokeWidth={6} />
      <circle cx={-66} cy={-155} r={12} fill="#8a6a2a" stroke={INK} strokeWidth={4} />
      {/* wheel */}
      <g transform="translate(40 -70)">
        <circle r={78} fill="none" stroke="#3a2a1a" strokeWidth={14} />
        <circle r={78} fill="none" stroke={INK} strokeWidth={3} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M 0 0 L ${Math.cos((i * Math.PI) / 6) * 72} ${Math.sin((i * Math.PI) / 6) * 72}`} stroke="#5a6a3a" strokeWidth={6} />)}
        <circle r={16} fill="#3a2a1a" stroke={INK} strokeWidth={3} />
      </g>
    </g>
  );
};
export const CannonSmoke: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k > 0 && k < 1 ? (
  <g opacity={1 - k}>{Array.from({ length: 7 }, (_, i) => <circle key={i} cx={x + (i - 3) * 50 * s + k * 120 * s} cy={y - k * 120 * s - (i % 2) * 30} r={(60 + k * 120) * s} fill="#e6e2da" />)}</g>
) : null;

// a three-masted man-of-war seen side-on, facing right; burning = 0..1
export const SailShip: React.FC<{ x: number; y: number; s?: number; t?: number; burning?: number; flag?: "uk" | "fr" | "none"; masts?: number }> = ({ x, y, s = 1, t = 0, burning = 0, flag = "uk", masts = 3 }) => {
  const rock = Math.sin(t * 1.6) * 1.5;
  const mx = masts === 3 ? [-140, 10, 150] : [-60, 90];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rock}) scale(${s})`}>
      {mx.map((m, i) => (
        <g key={i}>
          <path d={`M ${m} -40 V ${-470 + (i === 0 ? 60 : 0)}`} stroke="#4a3220" strokeWidth={12} />
          {[0, 1, 2].map((r) => {
            const top = -440 + (i === 0 ? 60 : 0) + r * 130, w = 90 + r * 20;
            return <path key={r} d={`M ${m - w} ${top} Q ${m} ${top - 16} ${m + w} ${top} Q ${m + w + 10 * Math.sin(t + r)} ${top + 60} ${m + w - 6} ${top + 110} H ${m - w + 6} Q ${m - w - 6} ${top + 60} ${m - w} ${top} Z`} fill={burning > 0.5 && r === 0 ? "#3a2a22" : "#f2ead6"} stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
          })}
        </g>
      ))}
      <path d={`M ${mx[mx.length - 1]} -400 L 300 -90`} stroke="#4a3220" strokeWidth={4} />
      <path d="M 250 -40 L 330 -110" stroke="#4a3220" strokeWidth={10} />
      {/* hull with two gun decks */}
      <path d="M -280 -70 L 260 -70 Q 300 -70 300 -40 L 250 40 Q 0 70 -230 40 L -290 -30 Q -300 -70 -280 -70 Z" fill="#3a2a1e" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -270 -36 L 278 -36 M -250 6 L 262 6" stroke="#d8b04a" strokeWidth={10} />
      {Array.from({ length: 11 }, (_, i) => <g key={i}><rect x={-230 + i * 46} y={-44} width={18} height={16} fill="#111" /><rect x={-214 + i * 44} y={-2} width={18} height={16} fill="#111" /></g>)}
      <path d="M -290 -70 L -300 -140 L -230 -140 L -220 -70 Z" fill="#4a3424" stroke={INK} strokeWidth={4} />
      {flag === "uk" && <g transform="translate(-300 -230)"><rect width={80} height={50} fill="#1f3a8a" stroke={INK} strokeWidth={2} /><path d="M 0 0 L 80 50 M 80 0 L 0 50" stroke="#fff" strokeWidth={10} /><path d="M 40 0 V 50 M 0 25 H 80" stroke="#fff" strokeWidth={14} /><path d="M 40 0 V 50 M 0 25 H 80" stroke="#c8202e" strokeWidth={7} /><path d="M 0 -10 V 140" stroke="#4a3220" strokeWidth={4} /></g>}
      {flag === "fr" && <g transform="translate(-300 -230)"><rect width={27} height={50} fill="#1f3a8a" /><rect x={27} width={27} height={50} fill="#f4f2ea" /><rect x={54} width={26} height={50} fill="#c8202e" /><rect width={80} height={50} fill="none" stroke={INK} strokeWidth={2} /><path d="M 0 -10 V 140" stroke="#4a3220" strokeWidth={4} /></g>}
      {burning > 0 && (
        <g opacity={Math.min(1, burning * 2)}>
          {Array.from({ length: 6 }, (_, i) => {
            const fx = -220 + i * 90, fh = (80 + ((i * 37) % 60)) * burning * (1 + 0.15 * Math.sin(t * 10 + i));
            return <g key={i}><path d={`M ${fx - 40} -60 Q ${fx - 20} ${-60 - fh * 0.6} ${fx + Math.sin(t * 8 + i) * 12} ${-60 - fh} Q ${fx + 26} ${-60 - fh * 0.6} ${fx + 40} -60 Z`} fill="#ff6a1a" /><path d={`M ${fx - 20} -60 Q ${fx - 8} ${-60 - fh * 0.4} ${fx} ${-60 - fh * 0.65} Q ${fx + 12} ${-60 - fh * 0.4} ${fx + 20} -60 Z`} fill="#ffd25a" /></g>;
          })}
        </g>
      )}
    </g>
  );
};
export const Sea: React.FC<{ y: number; t: number; c?: string; c2?: string; night?: boolean }> = ({ y, t, c = "#2e6a8a", c2 = "#4a8aa8", night }) => (
  <g>
    <rect x={-100} y={y} width={1300} height={2000} fill={night ? "#0e1a2c" : c} />
    {Array.from({ length: 14 }, (_, i) => {
      const yy = y + 30 + i * 70, off = ((t * (30 + i * 4)) % 160);
      return <path key={i} d={`M ${-160 + off} ${yy} ${Array.from({ length: 10 }, () => "q 40 -16 80 0 t 80 0").join(" ")}`} stroke={night ? "#2a4a6a" : c2} strokeWidth={5} fill="none" opacity={0.7} />;
    })}
  </g>
);

// the Alpine road (Laffrey): the lake, mountains behind, a pale road narrowing into the distance
export const AlpRoad: React.FC<{ y: number; dusk?: number }> = ({ y, dusk = 0 }) => (
  <g>
    <path d={`M -100 ${y} L 1200 ${y} L 1200 1960 L -100 1960 Z`} fill={dusk ? "#5a6a48" : "#7a9a5a"} />
    <path d={`M 460 ${y} L 620 ${y} L 1100 1960 L -40 1960 Z`} fill="#d8c8a0" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={260 + ((i * 397) % 600)} cy={y + 120 + i * 90} rx={18 + i * 3} ry={6 + i} fill="#b8a880" />)}
    <ellipse cx={130} cy={y + 30} rx={260} ry={40} fill="#6a9ab8" stroke={INK} strokeWidth={3} opacity={0.9} />
  </g>
);

// a gothic cathedral interior (Notre-Dame, 2 December 1804): pointed arches, rose window, red carpet
export const Cathedral: React.FC<{ t?: number; glow?: number }> = ({ t = 0, glow = 0 }) => (
  <g>
    <rect x={-100} y={-100} width={1300} height={2100} fill="#4a4250" />
    <circle cx={540} cy={420} r={170} fill="#2a2440" stroke="#c8a858" strokeWidth={10} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M 540 420 L ${540 + Math.cos((i * Math.PI) / 6) * 160} ${420 + Math.sin((i * Math.PI) / 6) * 160}`} stroke="#c8a858" strokeWidth={5} />)}
    {Array.from({ length: 12 }, (_, i) => <circle key={`g${i}`} cx={540 + Math.cos((i * Math.PI) / 6 + 0.26) * 110} cy={420 + Math.sin((i * Math.PI) / 6 + 0.26) * 110} r={30} fill={["#3a5ab8", "#c8303a", "#e8b840"][i % 3]} opacity={0.75 + 0.2 * Math.sin(t * 2 + i)} />)}
    <circle cx={540} cy={420} r={40} fill="#e8b840" />
    {[-1, 1].map((d) => [0, 1].map((k) => {
      const x = 540 + d * (300 + k * 230);
      return <g key={`${d}${k}`}><rect x={x - 40} y={300 + k * 60} width={80} height={1200} fill="#6a6272" stroke={INK} strokeWidth={5} /><path d={`M ${x - 40} ${300 + k * 60} Q ${x - d * 160} ${80 + k * 60} ${x - d * 300} ${300 + k * 60}`} stroke="#6a6272" strokeWidth={50} fill="none" /><path d={`M ${x - 40} ${300 + k * 60} Q ${x - d * 160} ${80 + k * 60} ${x - d * 300} ${300 + k * 60}`} stroke={INK} strokeWidth={4} fill="none" /></g>;
    }))}
    {/* banners with the imperial N */}
    {[220, 860].map((x) => <g key={x}><path d={`M ${x - 60} 700 H ${x + 60} V 980 L ${x} 940 L ${x - 60} 980 Z`} fill="#1f3a8a" stroke={INK} strokeWidth={4} /><text x={x} y={860} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={110} fill="#e8c050">N</text></g>)}
    <rect x={-100} y={1460} width={1300} height={600} fill="#8a7a6a" />
    <path d="M 380 1460 L 700 1460 L 900 1960 L 180 1960 Z" fill="#a8202a" stroke={INK} strokeWidth={4} />
    {/* light shafts */}
    <g opacity={0.12 + glow * 0.2}>{[0, 1, 2].map((i) => <path key={i} d={`M ${430 + i * 90} 300 L ${300 + i * 180} 1600 L ${400 + i * 180} 1600 L ${470 + i * 90} 300 Z`} fill="#fff4c8" />)}</g>
  </g>
);
// the imperial crown (closed arches, cross on top)
export const Crown: React.FC<{ x: number; y: number; s?: number; rot?: number; glint?: number }> = ({ x, y, s = 1, rot = 0, glint = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glint > 0 && <circle r={120} fill="#fff4b0" opacity={glint * 0.5} />}
    <path d="M -80 40 L -90 -30 Q -40 -80 0 -90 Q 40 -80 90 -30 L 80 40 Z" fill="#e0b440" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -86 -20 Q 0 -100 86 -20 M 0 -90 V 40" stroke="#b8902a" strokeWidth={6} fill="none" />
    <rect x={-90} y={20} width={180} height={34} rx={6} fill="#e8c050" stroke={INK} strokeWidth={5} />
    {[-60, -20, 20, 60].map((cx, i) => <circle key={cx} cx={cx} cy={37} r={9} fill={["#c8202e", "#2a6ad8", "#2a9a4a", "#c8202e"][i]} stroke={INK} strokeWidth={2} />)}
    <circle cx={0} cy={-100} r={14} fill="#e8c050" stroke={INK} strokeWidth={4} />
    <path d="M 0 -114 V -150 M -14 -136 H 14" stroke="#e8c050" strokeWidth={8} strokeLinecap="round" />
    <path d="M 0 -114 V -150 M -14 -136 H 14" stroke={INK} strokeWidth={2} strokeLinecap="round" opacity={0.5} />
  </g>
);
// the Civil Code: a thick leather volume
export const CodeBook: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-170} y={-240} width={340} height={480} rx={10} fill="#000" opacity={0.3} transform="translate(14 16)" />
    <rect x={-170} y={-240} width={340} height={480} rx={10} fill="#5a1a1e" stroke={INK} strokeWidth={6} />
    <rect x={-170} y={-240} width={40} height={480} fill="#3e1014" stroke={INK} strokeWidth={4} />
    <rect x={-120} y={-200} width={262} height={400} fill="none" stroke="#d8b04a" strokeWidth={5} />
    <text x={12} y={-90} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={54} fill="#e8c050">CODE</text>
    <text x={12} y={-26} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={54} fill="#e8c050">CIVIL</text>
    <path d="M -60 10 H 84" stroke="#d8b04a" strokeWidth={4} />
    <text x={12} y={70} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={30} fill="#e8c050">DES FRANÇAIS</text>
    <text x={12} y={150} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={36} fill="#e8c050">1804</text>
  </g>
);
// heavy iron shackles on a chain; close = 0..1 (open → locked)
export const Shackles: React.FC<{ x: number; y: number; s?: number; close?: number }> = ({ x, y, s = 1, close = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={-210 + i * 70} cy={0} rx={38} ry={22} fill="none" stroke="#8a8a96" strokeWidth={14} transform={i % 2 ? `rotate(90 ${-210 + i * 70} 0)` : undefined} />)}
    {[-280, 280].map((cx, i) => (
      <g key={cx} transform={`translate(${cx} 0)`}>
        <path d="M -60 0 A 60 60 0 0 1 60 0" fill="none" stroke="#7a7a86" strokeWidth={26} transform={`rotate(${(1 - close) * (i ? 60 : -60)} ${i ? -60 : 60} 0)`} />
        <path d="M -60 0 A 60 60 0 0 0 60 0" fill="none" stroke="#7a7a86" strokeWidth={26} />
        <rect x={-24} y={44} width={48} height={40} rx={6} fill="#2a2a30" stroke={INK} strokeWidth={4} />
      </g>
    ))}
  </g>
);
// a sailing brig (the Inconstant, Napoleon's escape ship), night
export const Brig: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => <SailShip x={x} y={y} s={s} t={t} flag="fr" masts={2} />;

// Saint Helena: a steep dark volcanic rock in the open ocean, with Longwood House on its plateau
export const RockIsland: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -420 0 L -360 -140 L -300 -180 L -240 -320 L -150 -360 L -60 -330 L 20 -400 L 120 -380 L 200 -300 L 290 -260 L 360 -150 L 430 0 Z" fill="#4a3e3a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -300 -180 L -260 -60 M -60 -330 L -80 -120 M 200 -300 L 160 -100 M 290 -260 L 330 -80" stroke="#2e2622" strokeWidth={5} />
    <path d="M -200 -330 L -150 -360 L -60 -330 L 20 -400 L 120 -380 L 160 -340 Q 0 -320 -200 -330 Z" fill="#5a6a3a" />
    <g transform="translate(-20 -376)"><rect x={-40} y={-34} width={80} height={34} fill="#e8e0c8" stroke={INK} strokeWidth={3} /><path d="M -48 -34 L 0 -60 L 48 -34 Z" fill="#8a4a36" stroke={INK} strokeWidth={3} /></g>
    <path d="M -440 6 Q 0 -14 450 6" stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} />
  </g>
);
// a height chart on a wall (cm)
export const HeightChart: React.FC<{ x: number; y: number; h: number; from: number; to: number }> = ({ x, y, h, from, to }) => (
  <g>
    <rect x={x - 20} y={y - h - 60} width={720} height={h + 60} fill="#ece4d0" stroke={INK} strokeWidth={5} />
    {Array.from({ length: to - from + 1 }, (_, i) => {
      const v = from + i, yy = y - (i / (to - from)) * h;
      return <g key={v}><path d={`M ${x - 20} ${yy} H ${x + (v % 10 === 0 ? 700 : v % 5 === 0 ? 60 : 30)}`} stroke={v % 10 === 0 ? INK : "#8a7a60"} strokeWidth={v % 10 === 0 ? 3 : 2} opacity={v % 10 === 0 ? 0.6 : 1} />{v % 10 === 0 && <text x={x + 70} y={yy - 8} fontFamily="Oswald" fontWeight={700} fontSize={36} fill={INK}>{v}</text>}</g>;
    })}
  </g>
);
// a big rubber stamp
export const Stamp: React.FC<{ x: number; y: number; k: number; text: string; s?: number; rot?: number; color?: string }> = ({ x, y, k, text, s = 90, rot = -12, color = "#c4161c" }) => {
  if (k <= 0) return null;
  const sc = 1 + (1 - Math.min(1, k)) * 1.5, w = text.length * s * 0.62 + 60;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`} opacity={Math.min(1, k * 1.5)}>
      <rect x={-w / 2} y={-s * 0.75} width={w} height={s * 1.5} rx={14} fill="none" stroke={color} strokeWidth={10} />
      <text x={0} y={s * 0.34} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={s} letterSpacing={4} fill={color}>{text}</text>
    </g>
  );
};
// a simple wooden school desk with an open book
export const Desk: React.FC<{ x: number; y: number; s?: number; books?: number }> = ({ x, y, s = 1, books = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -160 -150 L 160 -150 L 180 -120 L -180 -120 Z" fill="#8a5a32" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-170} y={-120} width={340} height={30} fill="#6a4426" stroke={INK} strokeWidth={4} />
    <path d="M -150 -90 V 0 M 150 -90 V 0" stroke="#5a3a20" strokeWidth={14} />
    {Array.from({ length: books }, (_, i) => <rect key={i} x={-120 + (i % 2) * 14} y={-178 - i * 26} width={200 - (i % 3) * 20} height={26} rx={3} fill={["#7a1a1e", "#1e3a6a", "#3a5a2a", "#6a4a1a"][i % 4]} stroke={INK} strokeWidth={3} />)}
  </g>
);
// an empty throne
export const Throne: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -130 0 V -420 Q -130 -520 0 -540 Q 130 -520 130 -420 V 0" fill="#c8a040" stroke={INK} strokeWidth={6} />
    <path d="M -100 -200 V -410 Q -100 -490 0 -506 Q 100 -490 100 -410 V -200 Z" fill="#1f3a8a" stroke={INK} strokeWidth={4} />
    <text x={0} y={-330} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={120} fill="#e8c050">N</text>
    <rect x={-170} y={-210} width={340} height={70} rx={14} fill="#a8202a" stroke={INK} strokeWidth={5} />
    <path d="M -150 -140 V 0 M 150 -140 V 0" stroke="#c8a040" strokeWidth={24} />
  </g>
);
