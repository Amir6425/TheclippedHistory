import React from "react";
import { INK } from "../en-hitler/props";

// Props for the English Prigozhin video (all new, same ink-outline flat style as the other videos).

// a main battle tank, side view, facing right; t drives the tracks; z = the Z-less plain olive of Wagner's column
export const Tank: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string; flag?: boolean; flip?: boolean }> = ({ x, y, s = 1, t = 0, c = "#5e6440", flag, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {/* tracks */}
    <rect x={-230} y={-80} width={460} height={80} rx={40} fill="#2a2a26" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${-180 + i * 72} -40) rotate(${t * 300})`}><circle r={30} fill="#4a4a40" stroke={INK} strokeWidth={4} /><path d="M -22 0 H 22 M 0 -22 V 22" stroke="#2a2a26" strokeWidth={5} /></g>)}
    {Array.from({ length: 24 }, (_, i) => <rect key={i} x={-226 + ((i * 20 + t * 200) % 452)} y={-84} width={8} height={8} fill="#1a1a16" />)}
    {/* hull and turret */}
    <path d="M -250 -80 L -220 -150 L 230 -150 L 262 -96 L 250 -80 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -120 -150 L -100 -226 C -40 -250 70 -250 130 -226 L 150 -150 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 140 -200 L 420 -196 L 420 -184 L 140 -180 Z" fill="#4a5034" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={406} y={-202} width={30} height={24} rx={4} fill="#3a3e28" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-200 + i * 86} y={-142} width={70} height={30} fill="#4e5434" stroke={INK} strokeWidth={2.5} />)}
    <circle cx={-40} cy={-250} r={16} fill="#3a3e28" stroke={INK} strokeWidth={3} />
    <path d="M -60 -246 L -60 -320" stroke="#2a2a26" strokeWidth={4} />
    {flag && <g transform="translate(-60 -320)"><path d="M 0 0 L 90 6 L 90 56 L 0 50 Z" fill="#141414" stroke={INK} strokeWidth={3} /><circle cx={45} cy={28} r={14} fill="none" stroke="#f2f0ea" strokeWidth={3} /><circle cx={45} cy={28} r={5} fill="#f2f0ea" /></g>}
  </g>
);
// an open military truck with a canvas cover
export const Truck: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string }> = ({ x, y, s = 1, t = 0, c = "#5e6440" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -260 -60 L -260 -230 Q -260 -250 -240 -250 L 80 -250 Q 100 -250 100 -230 L 100 -60 Z" fill="#6e6c50" stroke={INK} strokeWidth={5} />
    {[-180, -100, -20].map((x0) => <path key={x0} d={`M ${x0} -250 V -60`} stroke="#5a5840" strokeWidth={4} />)}
    <path d="M 100 -60 L 100 -190 L 200 -190 L 250 -120 L 250 -60 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 120 -176 L 190 -176 L 230 -124 L 120 -124 Z" fill="#9ab8c8" stroke={INK} strokeWidth={3} />
    <rect x={-270} y={-70} width={530} height={26} fill="#3a3a2c" stroke={INK} strokeWidth={4} />
    {[-190, -100, 170].map((wx) => <g key={wx} transform={`translate(${wx} -30) rotate(${t * 300})`}><circle r={40} fill="#1e1e1a" stroke={INK} strokeWidth={4} /><circle r={16} fill="#6a6a58" /><path d="M -14 0 H 14" stroke="#1e1e1a" strokeWidth={4} /></g>)}
  </g>
);
// an attack helicopter (Ka-52 style, coaxial rotors), facing left; fall = 0..1 (tumbles down, trailing smoke)
export const Helicopter: React.FC<{ x: number; y: number; s?: number; t?: number; fall?: number }> = ({ x, y, s = 1, t = 0, fall = 0 }) => (
  <g transform={`translate(${x} ${y + fall * fall * 900}) rotate(${fall * 70}) scale(${s})`}>
    {fall > 0 && Array.from({ length: 7 }, (_, i) => <circle key={i} cx={90 + i * 30} cy={-20 - i * 34} r={30 + i * 10} fill="#3a3634" opacity={0.55 - i * 0.06} />)}
    {fall > 0.05 && <path d="M 40 -10 Q 60 -60 90 -10 Q 70 -40 40 -10 Z" fill="#ff7a2a" />}
    <path d="M -170 -10 Q -170 -60 -110 -66 L 60 -60 L 260 -40 L 270 -20 L 60 0 Q -60 30 -150 20 Q -170 14 -170 -10 Z" fill="#4a5444" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -156 -26 Q -150 -54 -112 -58 L -80 -58 L -84 -20 Z" fill="#9ab8c8" stroke={INK} strokeWidth={3} />
    <path d="M 240 -40 L 270 -90 L 286 -88 L 270 -24 Z" fill="#4a5444" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -40 10 L -60 40 M 40 6 L 60 40 M -90 40 H 100" stroke="#2a2a26" strokeWidth={6} strokeLinecap="round" />
    <path d="M -10 -66 V -100" stroke="#2a2a26" strokeWidth={8} />
    {[0, 1].map((k) => <ellipse key={k} cx={-10} cy={-100 - k * 22} rx={260 * Math.abs(Math.cos(t * 30 + k))} ry={5} fill="#2a2a26" opacity={0.85} />)}
    <rect x={-60} y={-10} width={80} height={16} rx={6} fill="#3a4234" stroke={INK} strokeWidth={3} />
    <path d="M 200 -60 L 220 -60 M 160 -14 L 140 -14" stroke="#d52b1e" strokeWidth={4} />
  </g>
);
// a private business jet (Embraer Legacy shape), facing right; fall = 0..1 nose-dives with smoke
export const BizJet: React.FC<{ x: number; y: number; s?: number; fall?: number; t?: number }> = ({ x, y, s = 1, fall = 0, t = 0 }) => (
  <g transform={`translate(${x + fall * 200} ${y + fall * fall * 1000}) rotate(${fall * 64}) scale(${s})`}>
    {fall > 0 && Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-200 - i * 44} cy={-i * 30} r={26 + i * 9} fill="#2e2a2a" opacity={0.6 - i * 0.05} />)}
    {fall > 0.05 && <path d={`M -150 -10 Q -200 ${-40 + Math.sin(t * 20) * 8} -250 0 Q -200 20 -150 10 Z`} fill="#ff7a2a" />}
    <path d="M -260 -10 L -300 -110 L -250 -110 L -190 -20 Z" fill="#e8eaee" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -320 -110 L -220 -110" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <path d="M -280 -20 Q -280 -50 -230 -50 L 200 -50 Q 290 -46 310 -10 Q 290 20 200 22 L -230 22 Q -280 20 -280 -20 Z" fill="#f4f4f6" stroke={INK} strokeWidth={5} />
    <path d="M -270 0 L 300 0" stroke="#2a4a8a" strokeWidth={6} />
    {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={-120 + i * 42} cy={-24} rx={11} ry={9} fill="#2a3a4a" />)}
    <path d="M 258 -40 Q 280 -40 296 -20 L 262 -20 Z" fill="#2a3a4a" />
    <ellipse cx={-200} cy={-48} rx={60} ry={20} fill="#d8dade" stroke={INK} strokeWidth={4} />
    <path d="M -40 10 L -140 110 L -90 110 L 60 10 Z" fill="#d8dade" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
);
// a street hot-dog cart with an umbrella (Leningrad / St Petersburg, 1990)
export const HotDogCart: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -420 V -230" stroke="#6a6a6a" strokeWidth={8} />
    <path d="M -200 -380 Q 0 -500 200 -380 Z" fill="#c4242e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-120, -40, 40, 120].map((x0, i) => <path key={x0} d={`M ${x0} ${-380 - (i === 1 || i === 2 ? 30 : 12)} L ${x0 + 40} -380`} stroke="#f4f2ea" strokeWidth={0} />)}
    <path d="M -200 -380 Q -100 -420 -40 -440 L 0 -380 Z M 40 -440 Q 100 -420 200 -380 L 0 -380 Z" fill="#f4f2ea" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-190} y={-240} width={380} height={190} rx={14} fill="#e8e4da" stroke={INK} strokeWidth={5} />
    <rect x={-190} y={-240} width={380} height={30} fill="#c8c4ba" stroke={INK} strokeWidth={4} />
    <text x={0} y={-130} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={52} fill="#c4242e">ХОТ-ДОГ</text>
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-110 + i * 70} -256)`}><ellipse rx={28} ry={11} fill="#d8a058" stroke={INK} strokeWidth={2.5} /><ellipse rx={22} ry={6} fill="#a8402a" /></g>)}
    <path d={`M 140 -256 q 6 ${-20 - Math.sin(t * 3) * 6} 0 -40 q -6 -20 0 -40`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.5} />
    {[-130, 130].map((wx) => <circle key={wx} cx={wx} cy={-30} r={30} fill="#2a2a2a" stroke={INK} strokeWidth={4} />)}
  </g>
);
// St Petersburg skyline: the gilded spire of the Peter and Paul Cathedral, the Admiralty, the Neva
export const PetersburgSkyline: React.FC<{ y: number; dusk?: boolean }> = ({ y, dusk }) => (
  <g>
    <g fill={dusk ? "#3a3448" : "#c8c0b0"} stroke={INK} strokeWidth={4}>
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-40 + i * 170} y={y - 180 - (i % 3) * 30} width={180} height={180 + (i % 3) * 30} />)}
    </g>
    {Array.from({ length: 7 }, (_, i) => Array.from({ length: 6 }, (_, k) => <rect key={`${i}${k}`} x={-20 + i * 170 + k * 28} y={y - 150 - (i % 3) * 30} width={14} height={22} fill={dusk ? "#ffd27a" : "#6a7080"} opacity={dusk && (i + k) % 3 ? 0.3 : 0.9} />))}
    {/* Peter and Paul Cathedral bell tower with its needle spire */}
    <g transform={`translate(760 ${y - 180})`}>
      <rect x={-50} y={-160} width={100} height={160} fill={dusk ? "#4a4258" : "#e8d8b4"} stroke={INK} strokeWidth={4} />
      <rect x={-36} y={-260} width={72} height={100} fill={dusk ? "#4a4258" : "#e8d8b4"} stroke={INK} strokeWidth={4} />
      <path d="M -36 -260 Q 0 -300 36 -260 Z" fill="#d8b040" stroke={INK} strokeWidth={3} />
      <path d="M -10 -284 L 0 -560 L 10 -284 Z" fill="#e8c050" stroke={INK} strokeWidth={3} />
      <path d="M 0 -560 L 0 -600 M -12 -588 L 12 -588" stroke="#e8c050" strokeWidth={4} />
    </g>
    <rect x={-100} y={y} width={1300} height={2000} fill={dusk ? "#1e2438" : "#5a7a98"} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-40 + (i * 137) % 1100} ${y + 40 + i * 40} h 90`} stroke={dusk ? "#ffd27a" : "#8aaac4"} strokeWidth={4} opacity={0.5} />)}
  </g>
);
// the collapsing Soviet flag: a red flag with the hammer and sickle; drop = 0..1 lowers and greys it
export const SovietFlag: React.FC<{ x: number; y: number; w: number; t?: number; drop?: number }> = ({ x, y, w, t = 0, drop = 0 }) => {
  const h = w / 2;
  const wv = (xx: number) => Math.sin(t * 3 + xx / 50) * (xx / w) * 10 * (1 - drop * 0.6);
  const band = `M 0 0 C ${w * 0.33} ${wv(w * 0.33)} ${w * 0.66} ${wv(w * 0.66)} ${w} ${wv(w)} L ${w} ${h + wv(w)} C ${w * 0.66} ${h + wv(w * 0.66)} ${w * 0.33} ${h + wv(w * 0.33)} 0 ${h} Z`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M -10 -20 V ${h * 4}`} stroke="#6a6a6a" strokeWidth={10} strokeLinecap="round" />
      <g transform={`translate(0 ${drop * h * 2.6})`}>
        <path d={band} fill={drop > 0.5 ? "#8a3a3a" : "#c8202e"} stroke={INK} strokeWidth={4} />
        <g transform={`translate(${w * 0.18} ${h * 0.3}) scale(${h / 200})`} fill="#f2c840">
          <path d="M -18 -40 l 6 -14 l 6 14 l 14 2 l -11 9 l 4 14 l -13 -8 l -13 8 l 4 -14 l -11 -9 Z" />
          <path d="M -30 40 Q -40 0 -6 -20 Q -30 0 -18 34 Z M -36 30 L 10 -10 L 18 -2 L -28 38 Z" />
        </g>
      </g>
    </g>
  );
};
// a restaurant table with a white cloth, candles, plates and wine
export const DinnerTable: React.FC<{ x: number; y: number; w: number; t?: number }> = ({ x, y, w, t = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M ${-w / 2} -170 H ${w / 2} L ${w / 2 + 20} -60 H ${-w / 2 - 20} Z`} fill="#f6f4ee" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M ${-w / 2 - 20} -60 Q 0 -40 ${w / 2 + 20} -60 V 0 H ${-w / 2 - 20} Z`} fill="#ece8de" stroke={INK} strokeWidth={4} />
    {Array.from({ length: Math.floor(w / 160) }, (_, i) => {
      const px = -w / 2 + 80 + i * 160;
      return <g key={i}><ellipse cx={px} cy={-120} rx={44} ry={14} fill="#fff" stroke={INK} strokeWidth={3} /><path d={`M ${px + 50} -160 q 10 30 0 40 v 20 M ${px + 40} -100 h 20`} stroke={INK} strokeWidth={3} fill="#a8202a" /></g>;
    })}
    {[-w / 4, w / 4].map((cx) => <g key={cx}><rect x={cx - 7} y={-240} width={14} height={70} fill="#f4ecd4" stroke={INK} strokeWidth={2.5} /><path d={`M ${cx} -244 q ${-8 + Math.sin(t * 9 + cx) * 2} -14 0 -30 q 8 16 0 30 Z`} fill="#ffcc33" /></g>)}
  </g>
);
// an old CRT television set; children is what is on the screen (clipped)
export const TVSet: React.FC<{ x: number; y: number; w: number; id: string; children?: React.ReactNode }> = ({ x, y, w, id, children }) => {
  const h = w * 0.72;
  return (
    <g transform={`translate(${x - w / 2} ${y - h / 2})`}>
      <rect x={-40} y={-40} width={w + 80} height={h + 80} rx={30} fill="#3a3430" stroke={INK} strokeWidth={6} />
      <defs><clipPath id={id}><rect width={w} height={h} rx={20} /></clipPath></defs>
      <rect width={w} height={h} rx={20} fill="#1a2030" />
      <g clipPath={`url(#${id})`}>{children}{Array.from({ length: Math.floor(h / 8) }, (_, i) => <path key={i} d={`M 0 ${i * 8} H ${w}`} stroke="#000" strokeWidth={2} opacity={0.12} />)}</g>
      <rect width={w} height={h} rx={20} fill="none" stroke={INK} strokeWidth={5} />
      <path d={`M ${w * 0.3} ${h + 40} L ${w * 0.2} ${h + 120} M ${w * 0.7} ${h + 40} L ${w * 0.8} ${h + 120}`} stroke="#2a2420" strokeWidth={14} strokeLinecap="round" />
    </g>
  );
};
// the Kremlin: red wall with swallowtail merlons and the Spasskaya tower with its red star
export const Kremlin: React.FC<{ y: number; night?: boolean }> = ({ y, night }) => (
  <g>
    <rect x={-100} y={y - 200} width={1300} height={200} fill={night ? "#5a1e1e" : "#a8322a"} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${-90 + i * 44} ${y - 200} v -34 l 10 12 l 10 -12 v 34 Z`} fill={night ? "#5a1e1e" : "#a8322a"} stroke={INK} strokeWidth={3} />)}
    {Array.from({ length: 6 }, (_, r) => <path key={r} d={`M -100 ${y - 170 + r * 30} H 1200`} stroke="#000" strokeWidth={2} opacity={0.12} />)}
    <g transform={`translate(540 ${y - 200})`}>
      <rect x={-90} y={-300} width={180} height={300} fill={night ? "#5a1e1e" : "#a8322a"} stroke={INK} strokeWidth={5} />
      <rect x={-70} y={-430} width={140} height={130} fill={night ? "#5a1e1e" : "#b03a30"} stroke={INK} strokeWidth={5} />
      <circle cx={0} cy={-366} r={44} fill="#f4f0e4" stroke={INK} strokeWidth={4} />
      <path d="M 0 -366 L 0 -398 M 0 -366 L 22 -356" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <path d="M -60 -430 L 0 -620 L 60 -430 Z" fill="#3a6a4a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 0 -690 l 10 22 l 24 2 l -18 16 l 6 24 l -22 -12 l -22 12 l 6 -24 l -18 -16 l 24 -2 Z" fill="#d81e1e" stroke="#e8c050" strokeWidth={3} />
      <path d="M -40 0 V -110 Q 0 -150 40 -110 V 0 Z" fill="#2a1a16" stroke={INK} strokeWidth={4} />
    </g>
  </g>
);
// a stack of 5000-ruble banknotes
export const Rubles: React.FC<{ x: number; y: number; n?: number; s?: number }> = ({ x, y, n = 6, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`translate(${(i % 2) * 6} ${-i * 22})`}>
        <rect x={-120} y={-22} width={240} height={22} fill="#c86a4a" stroke={INK} strokeWidth={3} />
        <rect x={-30} y={-24} width={60} height={26} fill="#f4ecd4" stroke={INK} strokeWidth={2} />
      </g>
    ))}
    <g transform={`translate(0 ${-n * 22 - 6})`}>
      <rect x={-120} y={-70} width={240} height={70} rx={4} fill="#d88a6a" stroke={INK} strokeWidth={3} />
      <text x={-60} y={-24} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={34} fill="#6a2a1a">5000</text>
      <circle cx={70} cy={-35} r={22} fill="none" stroke="#6a2a1a" strokeWidth={3} />
      <rect x={-30} y={-72} width={60} height={74} fill="#f4ecd4" stroke={INK} strokeWidth={2} />
      <text x={0} y={-24} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={30} fill="#6a2a1a">₽</text>
    </g>
  </g>
);
// a canteen tray (school / army meal)
export const Tray: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-130} y={-50} width={260} height={100} rx={14} fill="#a8b4bc" stroke={INK} strokeWidth={4} />
    <ellipse cx={-60} cy={0} rx={46} ry={30} fill="#fff" stroke={INK} strokeWidth={3} /><ellipse cx={-60} cy={0} rx={30} ry={18} fill="#e8b860" />
    <ellipse cx={50} cy={-6} rx={40} ry={26} fill="#fff" stroke={INK} strokeWidth={3} /><ellipse cx={50} cy={-6} rx={26} ry={14} fill="#c8402a" />
    <rect x={96} y={-30} width={22} height={50} rx={4} fill="#e8d8b4" stroke={INK} strokeWidth={2} />
  </g>
);
// a government contract with a seal
export const Contract: React.FC<{ x: number; y: number; s?: number; rot?: number; stamp?: number }> = ({ x, y, s = 1, rot = 0, stamp = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-200} width={300} height={400} fill="#000" opacity={0.25} transform="translate(10 12)" />
    <rect x={-150} y={-200} width={300} height={400} fill="#f8f6ee" stroke={INK} strokeWidth={4} />
    <text x={0} y={-150} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={30} fill={INK}>КОНТРАКТ</text>
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M -120 ${-110 + i * 26} H ${100 - (i % 3) * 30}`} stroke="#8a8a8a" strokeWidth={5} />)}
    <path d="M 20 150 q 20 -30 40 0 t 40 0" stroke="#1a2a6a" strokeWidth={4} fill="none" />
    {stamp > 0 && <g transform={`translate(-70 130) scale(${1 + (1 - Math.min(1, stamp)) * 1.5})`} opacity={Math.min(1, stamp * 1.5)}><circle r={46} fill="none" stroke="#2a4ac4" strokeWidth={6} /><circle r={30} fill="none" stroke="#2a4ac4" strokeWidth={3} /><path d="M -14 -6 l 14 -14 l 14 14 l -14 14 Z" fill="#2a4ac4" /></g>}
  </g>
);
// a body under a sheet, lying on the ground (shown, not dwelt on)
export const Covered: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={12} rx={150} ry={14} fill="#000" opacity={0.25} />
    <path d="M -150 6 Q -150 -40 -110 -44 Q -60 -30 0 -34 Q 60 -44 120 -36 Q 152 -30 150 6 Z" fill="#6a6e5a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -120 -40 Q -100 -60 -80 -42" fill="#6a6e5a" stroke={INK} strokeWidth={3} />
  </g>
);
// a Soviet-era apartment block, damaged (Bakhmut)
export const Block: React.FC<{ x: number; y: number; w: number; h: number; dmg?: number; dark?: boolean }> = ({ x, y, w, h, dmg = 0, dark }) => (
  <g>
    <path d={`M ${x} ${y} V ${y - h} H ${x + w * 0.6} L ${x + w * 0.7} ${y - h + h * 0.18 * dmg} L ${x + w * 0.8} ${y - h + h * 0.1 * dmg} L ${x + w} ${y - h + h * 0.3 * dmg} V ${y} Z`} fill={dark ? "#4a4644" : "#a8a49a"} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {Array.from({ length: Math.floor(w / 60) * Math.floor(h / 70) }, (_, i) => {
      const cols = Math.floor(w / 60), cx = x + 18 + (i % cols) * 60, cy = y - h + 30 + Math.floor(i / cols) * 70;
      if (cy < y - h + h * 0.3 * dmg && cx > x + w * 0.6) return null;
      return <rect key={i} x={cx} y={cy} width={28} height={36} fill={(i * 7) % 5 < 2 * dmg ? "#141210" : dark ? "#2a2a2e" : "#5a6470"} stroke={INK} strokeWidth={2} />;
    })}
  </g>
);
// a road sign "MOSCOW — N km"
export const RoadSign: React.FC<{ x: number; y: number; km: string; s?: number }> = ({ x, y, km, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -60 0 V -260 M 60 0 V -260" stroke="#6a6a6a" strokeWidth={10} />
    <rect x={-160} y={-400} width={320} height={160} rx={10} fill="#1f5ab8" stroke="#f4f4f4" strokeWidth={8} />
    <rect x={-160} y={-400} width={320} height={160} rx={10} fill="none" stroke={INK} strokeWidth={3} />
    <text x={0} y={-334} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={56} fill="#fff">МОСКВА</text>
    <text x={0} y={-266} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={52} fill="#fff">{km}</text>
  </g>
);
