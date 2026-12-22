import React from "react";

// Shared rig parts (legs, arms, suit, eyes, mouth) for the English Ceaușescu cast, from the Persian videos' rigs.
export const INK = "#1d1512";
export const LINE = 6;
export type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
export type Mood = "neutral" | "smile" | "stern" | "scared";
export const cl = (v: number) => Math.min(1, Math.max(0, v));

// shared pieces ------------------------------------------------------------------------------------------------
export const Eyes: React.FC<{ open: number; px: number; iris: string; y?: number; dx?: number; rx?: number; lid?: number; bags?: boolean; mood?: Mood }> = ({ open, px, iris, y = 262, dx = 40, rx = 15, lid = 0, bags, mood = "neutral" }) => (
  <g>
    {[200 - dx, 200 + dx].map((x, i) => {
      const f = i ? 1 : -1;
      const o = mood === "scared" ? open * 1.2 : open;
      return o > 2 ? (
        <g key={x}>
          <ellipse cx={x} cy={y} rx={rx} ry={o * 0.55} fill="#f8f2e8" stroke={INK} strokeWidth={3} />
          <circle cx={x + px} cy={y + 0.5} r={Math.min(6.8, o * 0.55)} fill={iris} />
          <circle cx={x + px} cy={y + 0.5} r={Math.min(3, o * 0.25)} fill="#120c0a" />
          <circle cx={x + px + 2.4} cy={y - 2.6} r={1.9} fill="#fff" />
          {/* upper lid; a heavy lid covers the top of the eye */}
          <path d={`M ${x - rx - 2} ${y} Q ${x} ${y - 2 - o * 0.8} ${x + rx + 2} ${y}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          {lid > 0 && <path d={`M ${x - rx - 1} ${y - 1} Q ${x} ${y - 2 - o * 0.8} ${x + rx + 1} ${y - 1} Q ${x} ${y - o * 0.8 + lid * 6} ${x - rx - 1} ${y - 1} Z`} fill="#000" opacity={0.18} />}
          <path d={`M ${x - rx - 4} ${y - 9 - o * 0.4} Q ${x - f * 2} ${y - 13 - o * 0.6} ${x + rx + 4} ${y - 8 - o * 0.4}`} fill="none" stroke={INK} strokeWidth={2} opacity={0.35} strokeLinecap="round" />
          {bags && <path d={`M ${x - rx + 1} ${y + 9} Q ${x} ${y + 15} ${x + rx - 1} ${y + 9}`} fill="none" stroke={INK} strokeWidth={2.2} opacity={0.45} strokeLinecap="round" />}
        </g>
      ) : (
        <path key={x} d={`M ${x - rx} ${y} Q ${x} ${y + 5} ${x + rx} ${y}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      );
    })}
  </g>
);
export const Brow: React.FC<{ color: string; y: number; dx?: number; w?: number; tilt?: number; len?: number; arch?: number }> = ({ color, y, dx = 40, w = 8, tilt = 0, len = 25, arch = 7 }) => (
  <g stroke={color} strokeWidth={w} strokeLinecap="round" fill="none">
    <path d={`M ${200 - dx - len} ${y + 5} Q ${200 - dx} ${y - arch} ${200 - dx + len - 2} ${y + tilt}`} />
    <path d={`M ${200 + dx + len} ${y + 5} Q ${200 + dx} ${y - arch} ${200 + dx - len + 2} ${y + tilt}`} />
  </g>
);
export const Mouth: React.FC<{ m: number; y: number; w?: number; mood?: Mood; lip?: string }> = ({ m, y, w = 20, mood = "neutral", lip = "#b46a5a" }) => m > 0.05 ? (
  <g>
    <ellipse cx={200} cy={y + m * 4} rx={w * 0.8} ry={3 + m * 11} fill="#4a1914" stroke={INK} strokeWidth={3.5} />
    {m > 0.4 && <path d={`M ${200 - w * 0.5} ${y + m * 4 - 2 - m * 8} h ${w}`} stroke="#fff" strokeWidth={4} opacity={0.9} />}
  </g>
) : mood === "smile" ? (
  <g>
    <path d={`M ${200 - w - 4} ${y - 4} Q 200 ${y + 16} ${200 + w + 4} ${y - 4} Q 200 ${y + 6} ${200 - w - 4} ${y - 4} Z`} fill="#fff" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
  </g>
) : mood === "scared" ? (
  <path d={`M ${200 - w} ${y + 4} Q 200 ${y - 6} ${200 + w} ${y + 4}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
) : (
  <g>
    <path d={`M ${200 - w} ${y} Q 200 ${y + (mood === "stern" ? 1 : 5)} ${200 + w} ${y}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d={`M ${200 - w * 0.6} ${y + 9} Q 200 ${y + 13} ${200 + w * 0.6} ${y + 9}`} stroke={lip} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
  </g>
);
export const Blush: React.FC<{ y?: number; dx?: number; o?: number }> = ({ y = 312, dx = 58, o = 0.22 }) => (
  <g fill="#e07a68" opacity={o}><ellipse cx={200 - dx} cy={y} rx={22} ry={12} /><ellipse cx={200 + dx} cy={y} rx={22} ry={12} /></g>
);
export const Legs: React.FC<{ color: string; shoe?: string; slim?: boolean }> = ({ color, shoe = "#121212", slim }) => (
  <g>
    <path d={`M ${slim ? 178 : 172} 650 L ${slim ? 172 : 166} 760 M ${slim ? 222 : 228} 650 L ${slim ? 228 : 234} 760`} stroke={color} strokeWidth={slim ? 20 : 23} strokeLinecap="round" />
    <path d={`M ${slim ? 178 : 172} 650 L ${slim ? 172 : 166} 760 M ${slim ? 222 : 228} 650 L ${slim ? 228 : 234} 760`} stroke={INK} strokeWidth={2} strokeLinecap="round" opacity={0.25} />
    <g fill={shoe} stroke={INK} strokeWidth={2}><ellipse cx={slim ? 162 : 156} cy={766} rx={24} ry={10} /><ellipse cx={slim ? 240 : 246} cy={766} rx={24} ry={10} /></g>
  </g>
);
export const torsoPath = (slim?: boolean, broad?: boolean) => slim
  ? "M 200 398 C 278 398 296 480 292 566 C 288 640 256 676 200 676 C 144 676 112 640 108 566 C 104 480 122 398 200 398 Z"
  : broad
    ? "M 200 396 C 300 396 320 482 314 566 C 310 640 268 678 200 678 C 132 678 90 640 86 566 C 80 482 100 396 200 396 Z"
    : "M 200 398 C 292 398 312 482 308 566 C 304 640 264 676 200 676 C 136 676 96 640 92 566 C 88 482 108 398 200 398 Z";
export const Arms: React.FC<{ color: string; skin: string; wave: number; vSign?: boolean; slim?: boolean; cuff?: string }> = ({ color, skin, wave, vSign, slim, cuff }) => {
  const L = slim ? 112 : 104, R = slim ? 288 : 296;
  return (
    <g>
      <path d={`M ${R} 470 Q ${R + 24} 540 ${R + 14} 612`} stroke={color} strokeWidth={slim ? 23 : 26} fill="none" strokeLinecap="round" />
      <path d={`M ${R} 470 Q ${R + 24} 540 ${R + 14} 612`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
      {cuff && <path d={`M ${R + 6} 600 L ${R + 24} 602`} stroke={cuff} strokeWidth={6} />}
      <circle cx={R + 14} cy={618} r={13} fill={skin} stroke={INK} strokeWidth={4} />
      <g transform={`rotate(${wave * 150} ${L} 470)`}>
        <path d={`M ${L} 470 Q ${L - 26} 540 ${L - 16} 612`} stroke={color} strokeWidth={slim ? 23 : 26} fill="none" strokeLinecap="round" />
        <path d={`M ${L} 470 Q ${L - 26} 540 ${L - 16} 612`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
        {cuff && <path d={`M ${L - 24} 602 L ${L - 6} 600`} stroke={cuff} strokeWidth={6} />}
        <circle cx={L - 16} cy={618} r={13} fill={skin} stroke={INK} strokeWidth={4} />
        {vSign && wave > 0.5 && <path d={`M ${L - 22} 628 L ${L - 30} 662 M ${L - 10} 628 L ${L} 662`} stroke={skin} strokeWidth={9} strokeLinecap="round" />}
      </g>
    </g>
  );
};
// a suit jacket over a shirt and tie
export const Suit: React.FC<{ jacket: string; lapel: string; tie: string; shirt?: string; slim?: boolean; broad?: boolean; tieless?: boolean; pin?: boolean }> = ({ jacket, lapel, tie, shirt = "#f4f4f0", slim, broad, tieless, pin }) => (
  <g>
    <path d={torsoPath(slim, broad)} fill={jacket} stroke={INK} strokeWidth={LINE} />
    <path d="M 170 402 L 200 500 L 230 402 Z" fill={shirt} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {!tieless ? (
      <g>
        <path d="M 191 412 L 209 412 L 204 426 L 196 426 Z" fill={tie} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M 196 426 L 204 426 L 212 500 L 200 516 L 188 500 Z" fill={tie} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M 194 450 L 206 444 M 192 470 L 208 464 M 191 490 L 209 484" stroke="#000" strokeWidth={2} opacity={0.18} />
      </g>
    ) : (
      <path d="M 186 404 L 200 430 L 214 404" fill="none" stroke={INK} strokeWidth={3} />
    )}
    <path d="M 166 402 L 150 470 L 182 458 L 200 528 Z" fill={lapel} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 234 402 L 250 470 L 218 458 L 200 528 Z" fill={lapel} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 200 528 L 200 670" stroke={INK} strokeWidth={3} opacity={0.5} />
    {[560, 610].map((y) => <circle key={y} cx={208} cy={y} r={5} fill="#111" />)}
    <path d="M 238 488 L 268 486" stroke={INK} strokeWidth={3} opacity={0.6} />
    <path d="M 242 486 L 248 476 L 256 486" fill="#f4f4f0" stroke={INK} strokeWidth={2} />
    {pin && <circle cx={150} cy={480} r={6} fill="#d4af37" stroke={INK} strokeWidth={2} />}
  </g>
);
export const camoBlobs = (cols: string[], seed = 0) => Array.from({ length: 18 }, (_, i) => {
  const x = 110 + ((i * 53 + seed * 31) % 190), y = 420 + ((i * 89 + seed * 17) % 240);
  return <ellipse key={i} cx={x} cy={y} rx={18 + (i % 3) * 8} ry={10 + (i % 4) * 4} transform={`rotate(${(i * 37) % 180} ${x} ${y})`} fill={cols[i % cols.length]} />;
});
export const Rifle: React.FC<{ x?: number; y?: number; rot?: number }> = ({ x = 70, y = 560, rot = -28 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={0} y={-10} width={230} height={22} rx={5} fill="#2a2622" stroke={INK} strokeWidth={4} />
    <rect x={-60} y={-8} width={70} height={30} rx={6} fill="#6b4a2e" stroke={INK} strokeWidth={4} />
    <path d="M 110 12 Q 96 40 104 64 L 126 60 Q 122 36 132 12 Z" fill="#2a2622" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={230} y={-4} width={50} height={10} fill="#2a2622" stroke={INK} strokeWidth={3} />
    <rect x={150} y={-18} width={40} height={10} rx={3} fill="#5a3e26" stroke={INK} strokeWidth={3} />
  </g>
);
// the opposition's flag as a small patch (green-white-black, three red stars)
export const Almond: React.FC<{ x: number; y: number; w: number; h: number; droop?: number; f: 1 | -1; iris: string; px?: number; lid?: number; id: string; open?: number }> = ({ x, y, w, h, droop = 0, f, iris, px = 0, lid = 0, id, open = 1 }) => {
  const ix = x - f * w / 2, ox = x + f * w / 2, hh = h * open;
  if (open < 0.2) return <path d={`M ${ix} ${y} Q ${x} ${y + 4} ${ox} ${y + droop}`} stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />;
  const shape = `M ${ix} ${y} Q ${x - f * w * 0.1} ${y - hh * 1.25} ${ox} ${y + droop} Q ${x} ${y + hh * 0.85} ${ix} ${y} Z`;
  return (
    <g>
      <defs><clipPath id={id}><path d={shape} /></clipPath></defs>
      <path d={shape} fill="#faf5ec" />
      <g clipPath={`url(#${id})`}>
        <circle cx={x + px} cy={y + 0.5} r={h * 0.72} fill={iris} />
        <circle cx={x + px} cy={y + 0.5} r={h * 0.72} fill="none" stroke="#000" strokeWidth={1.5} opacity={0.35} />
        <circle cx={x + px} cy={y + 0.5} r={h * 0.32} fill="#100a08" />
        <circle cx={x + px + 2.5} cy={y - 2.5} r={2} fill="#fff" />
        {lid > 0 && <path d={`M ${ix - 4} ${y - hh * 1.4} L ${ox + 4} ${y - hh * 1.4} L ${ox + 4} ${y + droop - hh * 0.2 + lid * hh * 0.5} Q ${x} ${y - hh * 0.9 + lid * hh * 0.9} ${ix - 4} ${y - hh * 0.2} Z`} fill="#d9a888" />}
      </g>
      <path d={`M ${ix - f * 1} ${y} Q ${x - f * w * 0.1} ${y - hh * 1.25} ${ox + f * 2} ${y + droop}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d={`M ${ix} ${y} Q ${x} ${y + hh * 0.85} ${ox} ${y + droop}`} stroke={INK} strokeWidth={1.8} fill="none" opacity={0.55} />
    </g>
  );
};

