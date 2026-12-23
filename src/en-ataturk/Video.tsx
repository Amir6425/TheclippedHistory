import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Askar, Greek, Teacher as Hoca, Kemal, Sultan, TRFlag, Turk, Fez } from "./cast";
import { Place, Fireball, INK, WCDefs, Sandbags, Wire, Train, Rails, Smoke } from "../en-hitler/props";
import { Bars } from "../en-ceausescu/props";
import { Assembly, Battleship, BallotBox, Blackboard, Crane, Dolmabahce, Istanbul, LandingBoat, OxCart, PocketWatch, Salonika, Scaffold, Steamer, TurkeyMap, WallClock, geo13 } from "./props";
import { AUDIO_LEN, WORDS } from "./words";

// English Atatürk video (YouTube). Inspired by the Persian V13: same scenes, same order, same rhythm; new clothes for the
// real people, new faces for the minor cast, English text. Narration: Christian (ElevenLabs), public/vo-en-ataturk/.
// Scene code keeps V13's old word numbers: remap() takes them to the Persian YouTube cut (248 words), FA2EN takes those
// to the English word that carries the same beat.
const W = 1080, H = 1920;
const FPS = 30;
const remap = (i: number) => {
  if (i < 14) return Math.min(i, 6);
  if (i < 30) return i - 7;
  if (i < 45) return 23 + (({ 36: 1, 37: 1, 38: 3, 39: 3, 40: 3, 41: 3, 42: 4, 43: 6, 44: 7 } as Record<number, number>)[i] ?? 0);
  if (i < 181) return i - 14;
  if (i < 198) return 167 + ([0, 1, 2, 3, 5, 6, 7][i - 181] ?? 7);
  if (i < 217) return i - 23;
  if (i < 228) return 194 + Math.min(i - 217, 5);
  if (i < 240) return 194 + (({ 228: 6, 236: 8, 237: 13, 238: 14, 239: 15 } as Record<number, number>)[i] ?? 7);
  if (i < 250) return 210;
  return i - 40;
};
const OLD_LINES = [0, 14, 30, 45, 55, 68, 84, 91, 100, 117, 136, 152, 165, 171, 181, 198, 209, 217, 228, 240, 250, 268];
// Persian word (V13 YouTube cut) → English word index
// prettier-ignore
const FA2EN: number[] = [
  0, 4, 1, 2, 3, 10, 11,                                            // A six-hundred-year empire… one soldier brought it to an end. How?
  12, 15, 15, 19, 20, 20, 20, 20, 20, 20, 20, 21, 22, 22, 22, 22,   // His name was Mustafa. He was born in 1881, in Salonika.
  25, 24, 27, 29, 30, 30, 31, 32,                                   // His math teacher gave him a nickname: "Kemal" — meaning "perfection."
  34, 35, 36, 37, 38, 39, 40, 41, 40, 41,                           // In World War One, Britain and France attacked Gallipoli.
  42, 43, 44, 47, 48, 49, 50, 51, 57, 58, 60, 59, 61,               // In battle, a piece of shrapnel hit his chest — but … his pocket watch saved his life.
  62, 63, 67, 64, 65, 65, 68, 70, 70, 71, 79, 79, 73, 73, 77, 78,   // But the Ottomans lost the war. Istanbul was occupied — … carve up the country.
  82, 83, 84, 85, 85, 86, 88,                                       // The Sultan gave in. Mustafa Kemal did NOT.
  89, 92, 96, 95, 93, 97, 100, 101, 98,                             // He went to Anatolia, built a new army, and fought for three years.
  102, 103, 103, 103, 103, 103, 108, 107, 108, 110, 112, 109, 105, 113, 116, 117, 114, // In 1922, he drove the Greek army back to the sea — and took the country back.
  118, 120, 123, 120, 127, 126, 125, 125, 128, 130, 132, 131, 134, 135, 137, 137, 136, 133, 133, // Then he turned on the Sultan. … fled on a British warship.
  138, 139, 139, 139, 139, 139, 143, 145, 142, 141, 141, 146, 146, 147, 149, 150, // In 1923, he declared the Republic of Turkey — and became its first president.
  151, 153, 155, 156, 152, 158, 159, 162, 161, 163, 163, 164, 160,  // He moved the capital from Istanbul to Ankara, and abolished the caliphate for good.
  165, 169, 168, 170, 171, 167,                                     // Then he rebuilt the country from scratch.
  172, 174, 173, 173, 176, 179, 178, 182, 181, 177,                 // He banned the fez, and put European hats on people's heads.
  183, 186, 185, 184, 188, 191, 192, 189,                           // He dropped the Arabic alphabet, and brought in the Latin one.
  194, 196, 197, 198, 195, 199, 200, 201, 201, 203, 202,            // He gave women the vote — earlier than many European countries.
  204, 205, 206, 208, 207, 211, 212, 212,                           // But anyone who stood in his way… was crushed.
  213, 214, 214, 214, 214, 214, 215, 219, 220, 218, 217, 216, 216, 221, 221, 224, // In 1934, parliament gave him the surname "Atatürk" — "Father of the Turks."
  225, 226, 228, 228, 228, 228, 228, 229, 230, 230, 230, 230, 233, 234, 236, 238, 237, 235, // On November 10, 1938, at 9:05 in the morning, Atatürk died in Dolmabahçe Palace.
  239, 240, 241, 244, 245, 245, 245, 245, 243, 242,                 // The palace clocks were stopped at 9:05.
  246, 247, 249, 252, 253, 255, 256, 257, 258, 258,                 // Father of a nation… or a dictator? Tell us what you think. / Subscribe…
];
const wn = (i: number) => WORDS[FA2EN[i]][0];
const ws = (i: number) => wn(remap(i));
const cutE = (j: number) => (j === 0 ? 0 : Math.max(WORDS[j - 1][1] + 0.05, WORDS[j][0] - 0.03));
const cutN = (n: number) => cutE(FA2EN[n]);
const cut = (i: number) => cutN(remap(i));
const cl = (k: number) => cut(OLD_LINES[k]);
// the picture stops 0.03 s before "Subscribe…" (found by its text); the YouTube ending card follows
const SUB = WORDS.findIndex((w) => w[2].startsWith("Subscribe"));
const QSTART = WORDS.findIndex((w, i) => i > 240 && w[2] === "Father");
export const ATA_END = WORDS[SUB][0] - 0.03;
export const ATA_FRAMES = Math.round(ATA_END * FPS);
const fr = (t: number) => Math.min(ATA_FRAMES, Math.round(t * FPS));
const SceneStart = React.createContext(0);
const useT = () => React.useContext(SceneStart) + useCurrentFrame() / FPS;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lerp = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, Math.max(b, a + 0.15)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const lin = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, Math.max(b, a + 0.15)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.8)) });
const fade = (t: number, a: number, b: number) => lin(t, a, b, 0, 1);
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
// eslint-disable-next-line
export const talkAt = (t: number) => (Math.sin(t * 19) + 1) / 2 * (0.6 + 0.4 * Math.sin(t * 7.3));

const Cam: React.FC<{ z: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z, cx = W / 2, cy = H / 2, dx = 0, dy = 0, children }) => (
  <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);
const Stage: React.FC<{ children: React.ReactNode; filter?: string }> = ({ children, filter }) => (
  <AbsoluteFill style={filter ? { filter } : undefined}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}><WCDefs />{children}</svg></AbsoluteFill>
);
const Vignette: React.FC<{ o?: number; inner?: number }> = ({ o = 0.45, inner = 55 }) => {
  const id = `vg${Math.round(o * 100)}_${inner}`;
  return (
    <g pointerEvents="none">
      <defs><radialGradient id={id} cx="50%" cy="45%" r="75%"><stop offset={`${inner}%`} stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={o} /></radialGradient></defs>
      <rect x={0} y={0} width={W} height={H} fill={`url(#${id})`} />
    </g>
  );
};
// film grain + flicker for the old-film eras
export const Film: React.FC<{ t: number; o?: number }> = ({ t, o = 1 }) => {
  const f = Math.floor(t * 24);
  return (
    <g opacity={o} pointerEvents="none">
      {Array.from({ length: 3 }, (_, i) => <path key={i} d={`M ${((f * 137 + i * 389) % W)} 0 V ${H}`} stroke="#fff" strokeWidth={1.5} opacity={((f + i) % 5 === 0) ? 0.25 : 0} />)}
      {Array.from({ length: 14 }, (_, i) => <circle key={`d${i}`} cx={(f * 211 + i * 523) % W} cy={(f * 97 + i * 311) % H} r={1.5 + ((f + i) % 3)} fill="#000" opacity={0.25} />)}
      <rect width={W} height={H} fill="#000" opacity={0.03 + 0.03 * Math.abs(Math.sin(f * 1.7))} />
    </g>
  );
};
const Flash: React.FC<{ t: number; at: number; d?: number; color?: string }> = ({ t, at, d = 0.25, color = "#fff" }) => {
  const o = t >= at && t < at + d ? 1 - (t - at) / d : 0;
  return o > 0 ? <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={color} opacity={o} /> : null;
};
const Txt: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; fill?: string; o?: number; stroke?: string; sw?: number }> = ({ x, y, s, children, fill = INK, o = 1, stroke, sw = 0 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={s * 0.86} letterSpacing={1} fill={fill} opacity={o} stroke={stroke} strokeWidth={sw} paintOrder="stroke">{children}</text>
);
const Latin: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; fill?: string; o?: number; anchor?: "middle" | "start" | "end"; serif?: boolean; ls?: number }> = ({ x, y, s, children, fill = INK, o = 1, anchor = "middle", serif, ls = 0 }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={serif ? "Georgia, 'Times New Roman', serif" : "Arial, Helvetica, sans-serif"} fontWeight={900} fontSize={s} fill={fill} opacity={o} letterSpacing={ls}>{children}</text>
);
const Badge: React.FC<{ x: number; y: number; k: number; text: string; bg?: string; fg?: string; s?: number; rot?: number }> = ({ x, y, k, text, bg = "#c4161c", fg = "#fff", s = 60, rot = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-(text.length * s * 0.3 + 40)} y={-s * 0.85} width={text.length * s * 0.6 + 80} height={s * 1.5} rx={s * 0.4} fill={bg} stroke={INK} strokeWidth={6} />
    <Txt x={0} y={s * 0.3} s={s} fill={fg}>{text}</Txt>
  </g>
) : null;
const At: React.FC<{ x: number; y: number; h: number; flip?: boolean; rot?: number; opacity?: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, h, flip, rot, opacity, children }) => (
  <Place x={x} y={y} h={h} flip={flip} rot={rot} opacity={opacity}>{React.cloneElement(children, { height: h })}</Place>
);
// a 400x800 rig cropped to the whole head and a little of the shoulders, fitted into a w x h box (top-left at x,y)
const Crop: React.FC<{ x: number; y: number; w: number; h: number; vy?: number; vh?: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, w, h, vy = 46, vh = 480, children }) => {
  const vw = (vh * w) / h;
  return <svg x={x} y={y} width={w} height={h} viewBox={`${200 - vw / 2} ${vy} ${vw} ${vh}`}>{React.cloneElement(children, { height: 800 })}</svg>;
};
// a framed photo (centre x,y, photo width w, 2:3) — sepia studio portrait
const Framed: React.FC<{ x: number; y: number; w: number; k?: number; rot?: number; bg?: string; frame?: string; label?: string; sepia?: boolean; full?: boolean; children: React.ReactElement<{ height?: number }> }> = ({ x, y, w, k = 1, rot = 0, bg = "#d8ccb4", frame = "#f4f1ea", label, sepia = true, full, children }) => {
  if (k <= 0) return null;
  const h = w * 1.4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <rect x={-w / 2 - 16} y={-h / 2 - 16} width={w + 32} height={h + 32 + (label ? 70 : 0)} fill="#000" opacity={0.3} transform="translate(10 12)" />
      <rect x={-w / 2 - 16} y={-h / 2 - 16} width={w + 32} height={h + 32 + (label ? 70 : 0)} fill={frame} stroke={INK} strokeWidth={5} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />
      <Crop x={-w / 2} y={-h / 2} w={w} h={h} vy={full ? 56 : 46} vh={full ? 640 : 480}>{children}</Crop>
      {sepia && <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#a07840" opacity={0.18} />}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={INK} strokeWidth={4} />
      {label && <Txt x={0} y={h / 2 + 60} s={Math.min(46, w * 0.17)}>{label}</Txt>}
    </g>
  );
};
const Walker: React.FC<{ t: number; t0: number; t1: number; x0: number; x1?: number; y0: number; y1: number; h0: number; h1: number; seed?: number; flip?: boolean; children: React.ReactElement<{ height?: number }> }> = ({ t, t0, t1, x0, x1, y0, y1, h0, h1, seed = 0, flip, children }) => {
  const k = lin(t, t0, t1, 0, 1);
  const h = h0 + (h1 - h0) * k;
  const bob = Math.abs(Math.sin(t * 7 + seed)) * h * 0.02;
  return <At x={x0 + ((x1 ?? x0) - x0) * k} y={y0 + (y1 - y0) * k - bob} h={h} flip={flip} rot={Math.sin(t * 7 + seed) * 2.5}>{children}</At>;
};
const Sky: React.FC<{ top: string; bot: string; id: string; h?: number }> = ({ top, bot, id, h = H }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs><rect x={-300} y={-300} width={W + 600} height={h + 300} fill={`url(#${id})`} /></g>
);
const Clouds: React.FC<{ t: number; y: number; color?: string; o?: number; speed?: number }> = ({ t, y, color = "#fff", o = 0.8, speed = 20 }) => (
  <g fill={color} opacity={o}>{Array.from({ length: 4 }, (_, i) => {
    const x = ((i * 380 - t * speed) % 1500 + 1500) % 1500 - 260;
    return <g key={i} transform={`translate(${x} ${y + (i % 2) * 120})`}><ellipse rx={130} ry={44} /><ellipse cx={-70} cy={10} rx={80} ry={34} /><ellipse cx={80} cy={8} rx={90} ry={36} /></g>;
  })}</g>
);
// a period counter card (black, gold digits)
const Counter: React.FC<{ x: number; y: number; k: number; value: string; label?: string; s?: number; fg?: string }> = ({ x, y, k, value, label, s = 1, fg = "#ffcc33" }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <rect x={-330} y={-90} width={660} height={label ? 230 : 160} rx={22} fill="#111" stroke={fg} strokeWidth={6} opacity={0.92} />
    <rect x={-330} y={-90} width={660} height={label ? 230 : 160} rx={22} fill="#111" stroke={fg} strokeWidth={6} opacity={0.92} />
    <Txt x={0} y={30} s={100} fill={fg}>{value}</Txt>
    {label && <Txt x={0} y={110} s={48} fill="#fff">{label}</Txt>}
  </g>
) : null;

// ── shared scenery ─────────────────────────────────────────────────────────────────────────────────────────────
const Ground: React.FC<{ y: number; c: string; c2?: string }> = ({ y, c, c2 }) => (
  <g><rect x={-200} y={y} width={W + 400} height={H - y + 300} fill={c} />{c2 && Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={(i * 137) % W} cy={y + 20 + ((i * 71) % (H - y))} rx={30 + (i % 4) * 14} ry={6} fill={c2} opacity={0.5} />)}</g>
);
const Stars: React.FC<{ n?: number; o?: number }> = ({ n = 60, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => <circle key={i} cx={(i * 211) % W} cy={(i * 97) % 1000} r={1.5 + (i % 3)} fill="#fff" opacity={0.35 + (i % 5) * 0.12} />)}</g>
);
export const Minaret: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#3a3040" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}><rect x={-16} y={-300} width={32} height={300} /><rect x={-26} y={-220} width={52} height={14} /><path d="M -18 -300 Q 0 -360 18 -300 Z" /></g>
);
// a skyline silhouette: flat roofs, domes, minarets, an optional mountain (Qasioun) behind
export const Skyline: React.FC<{ y: number; c: string; hill?: string; lit?: number; t?: number }> = ({ y, c, hill, lit = 0 }) => (
  <g>
    {hill && <path d={`M -50 ${y - 160} Q 250 ${y - 420} 560 ${y - 300} Q 820 ${y - 210} 1130 ${y - 330} V ${y} H -50 Z`} fill={hill} />}
    <path d={`M -20 ${y} V ${y - 120} H 80 V ${y - 170} H 170 V ${y - 110} H 260 V ${y - 200} H 330 V ${y - 140} H 470 V ${y - 120} H 640 V ${y - 180} H 760 V ${y - 100} H 860 V ${y - 160} H 960 V ${y - 130} H 1100 V ${y} Z`} fill={c} />
    <path d={`M 470 ${y - 120} C 470 ${y - 260} 640 ${y - 260} 640 ${y - 120} Z`} fill={c} />
    <Minaret x={430} y={y - 100} c={c} /><Minaret x={690} y={y - 120} s={0.9} c={c} /><Minaret x={210} y={y - 100} s={0.7} c={c} />
    {lit > 0 && Array.from({ length: 26 }, (_, i) => <rect key={i} x={(i * 41) % 1080} y={y - 30 - ((i * 37) % 120)} width={12} height={16} fill="#ffd27a" opacity={lit * ((i % 3) ? 0.9 : 0.4)} />)}
  </g>
);
// a name plate (desk sign)
// eslint-disable-next-line
export const NamePlate: React.FC<{ x: number; y: number; k: number; text: string; s?: number; bg?: string; fg?: string; strike?: number; rot?: number }> = ({ x, y, k, text, s = 1, bg = "#1d2b4a", fg = "#f4e6c0", strike = 0, rot = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k * s})`}>
    <path d={`M ${-text.length * 22 - 50} 40 L ${-text.length * 22 - 30} -50 L ${text.length * 22 + 30} -50 L ${text.length * 22 + 50} 40 Z`} fill="#8a6234" stroke={INK} strokeWidth={5} />
    <rect x={-text.length * 22 - 26} y={-44} width={text.length * 44 + 52} height={74} rx={6} fill={bg} stroke="#d8b25a" strokeWidth={4} />
    <Txt x={0} y={8} s={50} fill={fg}>{text}</Txt>
    {strike > 0 && <path d={`M ${-text.length * 22 - 40} -20 L ${-text.length * 22 - 40 + (text.length * 44 + 80) * strike} ${-20 + 50 * strike}`} stroke="#e2372b" strokeWidth={14} strokeLinecap="round" />}
  </g>
) : null;
// a speech bubble with Persian text; tail points down-left (dir=-1) or down-right (dir=1)
export const Bubble: React.FC<{ x: number; y: number; k: number; text: string; s?: number; dir?: 1 | -1; fill?: string; fg?: string }> = ({ x, y, k, text, s = 56, dir = -1, fill = "#fff", fg = INK }) => {
  if (k <= 0) return null;
  const w = text.length * s * 0.55 + 80, h = s * 1.7;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d={`M ${dir * 30} ${h / 2 - 4} L ${dir * 70} ${h / 2 + 60} L ${dir * 90} ${h / 2 - 4} Z`} fill={fill} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} stroke={INK} strokeWidth={5} />
      <path d={`M ${dir * 34} ${h / 2 - 6} L ${dir * 86} ${h / 2 - 6}`} stroke={fill} strokeWidth={8} />
      <Txt x={0} y={s * 0.34} s={s} fill={fg}>{text}</Txt>
    </g>
  );
};
const Stamp: React.FC<{ x: number; y: number; k: number; text: string; color?: string; s?: number; rot?: number }> = ({ x, y, k, text, color = "#c4161c", s = 70, rot = -10 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${1 + (1 - k) * 1.6})`} opacity={k}>
    <rect x={-(text.length * s * 0.3 + 40)} y={-s * 0.9} width={text.length * s * 0.6 + 80} height={s * 1.6} rx={14} fill="none" stroke={color} strokeWidth={10} />
    <Txt x={0} y={s * 0.32} s={s} fill={color}>{text}</Txt>
  </g>
) : null;

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── V10 bits
// a hand-held shake (explosions)
const shake = (t: number, at: number, d = 0.6, a = 18) => (t > at && t < at + d ? Math.sin(t * 70) * a * (1 - (t - at) / d) : 0);
// jet direction: rigs face +x; to fly at angle phi (deg) to the left, flip and rotate by phi-180
export const dirRot = (dx: number, dy: number) => { const p = (Math.atan2(dy, dx) * 180) / Math.PI; return dx < 0 ? { flip: true, rot: p - 180 } : { flip: false, rot: p }; };
// a round icon chip with a glyph and a label underneath
const Chip: React.FC<{ x: number; y: number; k: number; label: string; bg?: string; children: React.ReactNode }> = ({ x, y, k, label, bg = "#f4efe2", children }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle r={100} fill="#000" opacity={0.3} transform="translate(8 10)" />
    <circle r={100} fill={bg} stroke={INK} strokeWidth={7} />
    {children}
    <rect x={-label.length * 17 - 30} y={112} width={label.length * 34 + 60} height={70} rx={20} fill="#1d1512" />
    <Txt x={0} y={162} s={46} fill="#fff">{label}</Txt>
  </g>
) : null;
// a year / title card (cream paper strip with a red rule)
const YearCard: React.FC<{ x: number; y: number; k: number; text: string; s?: number; dark?: boolean }> = ({ x, y, k, text, s = 1, dark }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <rect x={-text.length * 26 - 70} y={-80} width={text.length * 52 + 140} height={140} rx={10} fill={dark ? "#111" : "#f4efe2"} stroke={INK} strokeWidth={6} />
    <rect x={-text.length * 26 - 70} y={44} width={text.length * 52 + 140} height={16} fill="#c4161c" />
    <Txt x={0} y={22} s={92} fill={dark ? "#ffcc33" : INK}>{text}</Txt>
  </g>
) : null;
// Zarqa / Amman style low concrete houses with flat roofs and water tanks
export const Houses: React.FC<{ y: number; c: string; lit?: number; seed?: number }> = ({ y, c, lit = 0, seed = 0 }) => (
  <g>
    {Array.from({ length: 8 }, (_, i) => {
      const w = 130 + ((i * 53 + seed * 31) % 70), h = 160 + ((i * 89 + seed * 17) % 170), x = -40 + i * 150;
      return (
        <g key={i}>
          <rect x={x} y={y - h} width={w} height={h} fill={c} stroke={INK} strokeWidth={4} />
          <rect x={x + 18} y={y - h - 30} width={34} height={30} fill={c} stroke={INK} strokeWidth={3} />
          {Array.from({ length: Math.floor(h / 70) }, (_, r) => <rect key={r} x={x + 20 + (r % 2) * 50} y={y - h + 30 + r * 70} width={34} height={36} fill="#ffd27a" opacity={lit * ((i + r) % 3 ? 0.9 : 0.25)} stroke={INK} strokeWidth={2} />)}
        </g>
      );
    })}
  </g>
);
export const Lamp: React.FC<{ x: number; y: number; on?: number }> = ({ x, y, on = 1 }) => (
  <g>
    <path d={`M ${x} ${y} V ${y - 520} Q ${x} ${y - 560} ${x + 60} ${y - 560}`} stroke="#3a3a40" strokeWidth={14} fill="none" />
    <path d={`M ${x + 40} ${y - 560} H ${x + 100} L ${x + 90} ${y - 540} H ${x + 50} Z`} fill="#2a2a30" />
    <path d={`M ${x + 70} ${y - 540} L ${x - 140} ${y} H ${x + 280} Z`} fill="#ffe7a0" opacity={0.18 * on} />
    <ellipse cx={x + 70} cy={y - 538} rx={22} ry={8} fill="#fff3c0" opacity={on} />
  </g>
);

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
export const PhotoFrame: React.FC<{ x: number; y: number; w: number; h: number; k: number; rot?: number; label?: string; children: React.ReactNode }> = ({ x, y, w, h, k, rot = 0, label, children }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-w / 2 - 18} y={-h / 2 - 18} width={w + 36} height={h + 36 + (label ? 80 : 0)} fill="#000" opacity={0.35} transform="translate(12 14)" />
    <rect x={-w / 2 - 18} y={-h / 2 - 18} width={w + 36} height={h + 36 + (label ? 80 : 0)} fill="#f4f1ea" stroke={INK} strokeWidth={6} />
    <svg x={-w / 2} y={-h / 2} width={w} height={h} viewBox={`0 0 ${w} ${h}`}>{children}</svg>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={INK} strokeWidth={4} />
    {label && <Txt x={0} y={h / 2 + 66} s={46}>{label}</Txt>}
  </g>
) : null;
const Candle: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-120} rx={40} ry={60} fill="#ffcc66" opacity={0.18} />
    <rect x={-14} y={-80} width={28} height={80} rx={4} fill="#f4efe2" stroke={INK} strokeWidth={3} />
    <path d={`M 0 -82 Q ${-10 + Math.sin(t * 9) * 3} -100 0 ${-122 + Math.sin(t * 7) * 4} Q ${10 + Math.sin(t * 9) * 3} -100 0 -82 Z`} fill="#ffb84a" />
    <path d="M 0 -84 Q -4 -94 0 -104 Q 4 -94 0 -84 Z" fill="#fff4c8" />
  </g>
);


// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── V12 bits
const GROUND = 1450; // feet line for characters (the caption band starts at 1490)
// eslint-disable-next-line
export const NightSky: React.FC<{ id: string }> = ({ id }) => <g><Sky top="#04060e" bot="#18203a" id={id} /><Stars n={70} /></g>;
// eslint-disable-next-line
export const DaySky: React.FC<{ id: string }> = ({ id }) => <Sky top="#7ab8e8" bot="#e8f0f0" id={id} />;
// title card with a name and a small line under it
const NameCard: React.FC<{ x: number; y: number; k: number; name: string; sub?: string }> = ({ x, y, k, name, sub }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-name.length * 24 - 60} y={-70} width={name.length * 48 + 120} height={sub ? 170 : 120} rx={18} fill="#111" stroke="#ffcc33" strokeWidth={6} opacity={0.94} />
    <Txt x={0} y={14} s={74} fill="#ffcc33">{name}</Txt>
    {sub && <Txt x={0} y={82} s={42} fill="#f4efe2">{sub}</Txt>}
  </g>
) : null;
// a big red X drawn over something
// eslint-disable-next-line
export const XMark: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#d4161c" strokeWidth={30} strokeLinecap="round">
    <path d={`M -150 -150 L ${-150 + 300 * Math.min(1, k * 2)} ${-150 + 300 * Math.min(1, k * 2)}`} />
    {k > 0.5 && <path d={`M 150 -150 L ${150 - 300 * (k - 0.5) * 2} ${-150 + 300 * (k - 0.5) * 2}`} />}
  </g>
) : null;
// a phone showing a photo (for "the picture went around the world")

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── V13 bits
const Sepia: React.FC<{ o?: number }> = ({ o = 0.16 }) => <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#a07840" opacity={o} pointerEvents="none" />;
// a dusty sun-burst behind a hero (republic scenes)
const Rays: React.FC<{ x: number; y: number; t: number; c?: string; o?: number }> = ({ x, y, t, c = "#ffe2a0", o = 0.35 }) => (
  <g transform={`translate(${x} ${y}) rotate(${t * 6})`} opacity={o}>{Array.from({ length: 16 }, (_, i) => <path key={i} d="M 0 0 L -60 -1100 L 60 -1100 Z" fill={c} transform={`rotate(${i * 22.5})`} />)}</g>
);
// a crack line drawn on the screen (the empire breaking)
const Crack: React.FC<{ k: number }> = ({ k }) => k > 0 ? (
  <g stroke="#1a0c08" strokeWidth={10} fill="none" strokeLinejoin="round" strokeDasharray="2400" strokeDashoffset={2400 * (1 - k)}>
    <path d="M 540 560 L 500 700 L 590 820 L 520 960 L 610 1100 L 540 1240 L 600 1440" />
    <path d="M 590 820 L 760 880 L 900 840 M 520 960 L 360 1010 L 220 980" strokeWidth={6} />
  </g>
) : null;
const MapPin2: React.FC<{ x: number; y: number; k: number; label: string; c?: string; s?: number; side?: 1 | -1 }> = ({ x, y, k, label, c = "#c4161c", s = 1, side = 1 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <path d="M 0 0 C -10 -20 -26 -30 -26 -50 A 26 26 0 1 1 26 -50 C 26 -30 10 -20 0 0 Z" fill={c} stroke={INK} strokeWidth={4} />
    <circle cy={-50} r={10} fill="#fff" />
    <g transform={`translate(${side * 40} -40)`}><rect x={side > 0 ? 0 : -label.length * 26 - 30} y={-36} width={label.length * 26 + 30} height={56} rx={12} fill="#1d1512" opacity={0.85} /><Txt x={side > 0 ? label.length * 13 + 15 : -label.length * 13 - 15} y={6} s={40} fill="#fff">{label}</Txt></g>
  </g>
) : null;
// a curved arrow on a map
const Arrow: React.FC<{ pts: [number, number][]; k: number; c?: string; w?: number }> = ({ pts, k, c = "#c4161c", w = 14 }) => {
  if (k <= 0) return null;
  const d = `M ${pts[0][0]} ${pts[0][1]} Q ${pts[1][0]} ${pts[1][1]} ${pts[2][0]} ${pts[2][1]}`;
  const [x1, y1] = pts[2], [x0, y0] = pts[1];
  const a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
  return (
    <g>
      <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - k} />
      {k > 0.95 && <path d="M 0 0 L -40 -24 L -40 24 Z" fill={c} transform={`translate(${x1} ${y1}) rotate(${a})`} />}
    </g>
  );
};
// a cobbled period street front (Ottoman wooden houses with bay windows)
const OttomanStreet: React.FC<{ y: number; c?: number }> = ({ y }) => (
  <g>
    {Array.from({ length: 6 }, (_, i) => {
      const x = -40 + i * 200, h = 380 + ((i * 53) % 90);
      const col = ["#e8d8b8", "#d89a6a", "#f0e4c8", "#c8a07a", "#e2c8a0", "#d0b088"][i];
      return (
        <g key={i}>
          <rect x={x} y={y - h} width={196} height={h} fill={col} stroke={INK} strokeWidth={4} />
          <rect x={x - 10} y={y - h + 90} width={216} height={150} fill={col} stroke={INK} strokeWidth={4} />
          {[0, 1, 2].map((w) => <rect key={w} x={x + 14 + w * 62} y={y - h + 114} width={44} height={100} fill="#5a4a3a" stroke={INK} strokeWidth={3} />)}
          {[0, 1, 2].map((w) => <path key={w} d={`M ${x + 14 + w * 62} ${y - h + 140} h 44`} stroke="#c8a878" strokeWidth={3} />)}
          <path d={`M ${x - 16} ${y - h} L ${x + 98} ${y - h - 60} L ${x + 212} ${y - h} Z`} fill="#a8492a" stroke={INK} strokeWidth={4} />
          <rect x={x + 70} y={y - 130} width={60} height={130} fill="#5a3a24" stroke={INK} strokeWidth={3} />
        </g>
      );
    })}
    <rect x={-40} y={y} width={1160} height={600} fill="#8a8070" />
    {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={(i * 97) % 1100} cy={y + 20 + ((i * 53) % 80)} rx={30} ry={10} fill="#7a7062" stroke="#5a5248" strokeWidth={2} />)}
  </g>
);

// ── S0 hook «چجوری آتاتورک، امپراتوریِ عثمانی‌ها رو نابود کرد؟» — the Ottoman throne room: the old Sultan on the golden
// throne under the imperial banners, «۶۰۰ سال امپراتوری»; Mustafa Kemal in his kalpak steps in; on «نابود» the hall
// shakes, the picture cracks, the banners fall and the light goes out.
const SHook: React.FC = () => {
  const t = useT();
  const nb = wn(5);
  const crk = lin(t, nb, nb + 0.45, 0, 1);
  const shk = shake(t, nb, 0.7, 16);
  const fall = lin(t, nb + 0.1, nb + 0.7, 0, 1);
  const kx = lerp(t, wn(1) - 0.2, wn(1) + 0.5, -200, 190);
  return (
    <Stage>
      <g transform={`translate(${shk} 0)`}>
        <Cam z={lerp(t, 0, wn(6) + 0.4, 1.0, 1.1)} cy={1100}>
          <rect width={W} height={H} fill="#4a1414" />
          {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-40 + i * 260} 1450 V 760 Q ${90 + i * 260} 560 ${220 + i * 260} 760 V 1450`} fill="#5a1c1a" stroke="#c8a040" strokeWidth={8} />)}
          {Array.from({ length: 24 }, (_, i) => <rect key={i} x={(i % 12) * 90} y={1180 + Math.floor(i / 12) * 90} width={86} height={86} fill={i % 2 ? "#2a5a7a" : "#e8e0cc"} opacity={0.35} />)}
          {[200, 880].map((bx, k) => (
            <g key={bx} transform={`translate(${bx} 620) rotate(${fall * (k ? 24 : -24)} 0 520) translate(0 ${fall * 120})`} opacity={1 - 0.6 * fall}>
              <path d="M 0 -20 V 520" stroke="#c8a040" strokeWidth={8} /><circle cy={-26} r={12} fill="#d8b048" /><g transform="translate(4 0)"><TRFlag w={190} t={t} pole={false} /></g>
            </g>
          ))}
          <g transform={`translate(540 1450) rotate(${fall * -3})`}>
            <path d="M -200 0 V -300 Q -200 -520 0 -560 Q 200 -520 200 -300 V 0 Z" fill="#c8a040" stroke={INK} strokeWidth={6} />
            <path d="M -150 0 V -280 Q -150 -460 0 -490 Q 150 -460 150 -280 V 0 Z" fill="#8a1a20" stroke={INK} strokeWidth={4} />
            <circle cy={-520} r={26} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={8} cy={-520} r={21} fill="#c8a040" />
            <rect x={-230} y={-140} width={460} height={140} rx={12} fill="#b8902a" stroke={INK} strokeWidth={5} />
          </g>
          <At x={540} y={1420} h={600}><Sultan mood={t > nb ? "scared" : "neutral"} blink={blinkAt(t)} /></At>
          <At x={kx} y={1500} h={640}><Kemal variant="kalpak" mood="stern" look={0.6} blink={blinkAt(t, 3)} /></At>
        </Cam>
        <Badge x={540} y={660} k={pop(t, wn(2)) * (1 - fade(t, nb - 0.1, nb + 0.1))} text="600 YEARS OF EMPIRE" s={54} bg="#111" fg="#ffcc33" />
        <Crack k={crk} />
        <rect width={W} height={H} fill="#000" opacity={0.5 * fade(t, nb + 0.2, wn(6) + 0.4)} />
        <Stamp x={540} y={760} k={lin(t, nb + 0.05, nb + 0.3, 0, 1)} text="THE END" s={90} rot={-8} />
        <Vignette o={0.6} />
        <Sepia o={0.1} />
      </g>
      {[[1, 540, 360, 96, "ONE SOLDIER"], [6, 540, 500, 110, "HOW?"]].map(([i, x, y, sz, w]) => (
        <Txt key={i as number} x={x as number} y={y as number} s={sz as number} fill={i === 6 ? "#ffcc33" : "#fff"} stroke="#000" sw={14} o={fade(t, wn(i as number) - 0.05, wn(i as number) + 0.1)}>{w as string}</Txt>
      ))}
    </Stage>
  );
};

// ── S1 «اسمش مصطفی بود؛ سالِ ۱۸۸۱ توی سالونیک به دنیا اومد.» — the harbour of Salonika in the 1880s, the White Tower,
// a sailing caique; little Mustafa in his red fez holds his mother's hand on the quay.
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1);
  return (
    <Stage>
      <Sky top="#8ab8d8" bot="#f0e8d0" id="s13a" />
      <Clouds t={t} y={420} o={0.7} speed={12} />
      <Cam z={lerp(t, a, cl(2), 1.0, 1.06)} cy={1300}>
        <Salonika y={1340} t={t} />
        <At x={700} y={1290} h={420}><Turk kind="mother" blink={blinkAt(t)} /></At>
        <At x={850} y={1290} h={270}><Kemal variant="boy" mood="smile" look={-0.5} blink={blinkAt(t, 2)} /></At>
      </Cam>
      <NameCard x={540} y={700} k={pop(t, ws(15))} name="MUSTAFA" />
      <YearCard x={540} y={900} k={pop(t, ws(18))} text="1881" s={0.8} />
      <MapPin2 x={330} y={1080} k={pop(t, ws(26))} label="SALONIKA" side={1} />
      <Txt x={540} y={1440} s={40} fill="#fff" stroke="#000" sw={8} o={fade(t, ws(27), ws(28))}>(TODAY: THESSALONIKI, GREECE)</Txt>
      <Sepia o={0.14} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S2 «معلمِ ریاضیش، بهش لقبِ «کمال» داد؛ یعنی بی‌نقص.» — a classroom of the military school: the moustached teacher
// in his fez, the young cadet solving geometry at the blackboard; the teacher beams; the name card grows «کمال».
const S2: React.FC = () => {
  const t = useT();
  const n = remap(30);
  const solve = lin(t, cl(2), wn(n + 1) + 0.6, 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#d8c8a4" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 80} 0 V 1450`} stroke="#000" strokeWidth={2} opacity={0.05} />)}
      <rect x={0} y={1150} width={W} height={300} fill="#a88a5e" />
      <rect x={0} y={GROUND} width={W} height={H} fill="#6a4a2e" />
      {/* a window with arched top and a map of the Empire on the wall */}
      <path d="M 840 600 V 980 H 1040 V 600 Q 940 480 840 600 Z" fill="#c8e0f0" stroke="#6a4626" strokeWidth={12} />
      <path d="M 940 520 V 980 M 840 760 H 1040" stroke="#6a4626" strokeWidth={8} />
      <Blackboard x={120} y={640} w={640} h={400} easel={false}>
        <g stroke="#f4f1e8" strokeWidth={5} fill="none" opacity={0.9}>
          <path d={`M 60 330 L 220 90 L 330 330 Z`} strokeDasharray="900" strokeDashoffset={900 * (1 - Math.min(1, solve * 1.5))} />
          <path d="M 220 90 V 330" strokeDasharray="8 10" opacity={solve > 0.5 ? 1 : 0} />
        </g>
        <text x={500} y={120} textAnchor="middle" fontFamily="Georgia, serif" fontSize={56} fill="#f4f1e8" opacity={fade(t, cl(2), wn(n) + 0.2)}>3 + 4 = 7</text>
        <text x={500} y={210} textAnchor="middle" fontFamily="Georgia, serif" fontSize={56} fill="#f4f1e8" opacity={fade(t, wn(n) + 0.3, wn(n + 1))}>5 × 5 = 25</text>
        <text x={500} y={300} textAnchor="middle" fontFamily="Georgia, serif" fontSize={56} fill="#ffe07a" opacity={fade(t, wn(n + 1) + 0.4, wn(n + 1) + 0.6)}>✓</text>
      </Blackboard>
      <At x={280} y={GROUND} h={600}><Kemal variant="cadet" mood="neutral" look={-0.6} blink={blinkAt(t)} wave={lin(t, cl(2), wn(n) + 0.3, 0, 0.85) * (1 - fade(t, wn(n + 2), wn(n + 3)))} /></At>
      <At x={800} y={GROUND} h={660} flip><Hoca mood={t > wn(n + 2) ? "smile" : "neutral"} blink={blinkAt(t, 2)} wave={0.35} /></At>
      <NameCard x={540} y={420} k={pop(t, wn(n + 2))} name={t > wn(n + 4) ? "MUSTAFA KEMAL" : "MUSTAFA"} />
      <Badge x={540} y={560} k={pop(t, wn(n + 6))} text="KEMAL = PERFECTION" s={56} bg="#111" fg="#ffcc33" />
      <Sepia o={0.12} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S3 «جنگِ جهانیِ اول، انگلیس و فرانسه به گالیپولی حمله کردن.» — 1915: British and French battleships steam in, bows
// first, and open fire at the cliffs of Gallipoli; the landing boats row for the beach.
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3);
  const p2 = fade(t, ws(53) - 0.1, ws(53) + 0.2);
  return (
    <Stage>
      <Sky top="#9ab0c0" bot="#e8e0cc" id="s13c" />
      <Clouds t={t} y={460} o={0.5} />
      <g opacity={1 - p2}>
        {/* the cliffs of the peninsula on the right */}
        <path d="M 700 1260 L 760 980 L 860 940 L 940 860 L 1120 840 V 1260 Z" fill="#b89a6a" stroke={INK} strokeWidth={5} />
        <path d="M 760 980 L 860 940 L 940 860" stroke="#8a7a4a" strokeWidth={14} fill="none" />
        <rect x={-40} y={1180} width={1160} height={500} fill="#5a7a9a" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${(i * 130 - t * 30) % 1200 + 60} ${1220 + (i % 4) * 40} h 70`} stroke="#fff" strokeWidth={4} opacity={0.35} />)}
        <Battleship x={lerp(t, ws(48) - 0.6, ws(51), -500, 380)} y={1250} s={0.9} t={t} flag="uk" fire={(t - ws(52)) > 0 && (t - ws(52)) < 0.4 ? (t - ws(52)) / 0.4 : 0} />
        <Battleship x={lerp(t, ws(50) - 0.6, ws(53), -700, 120)} y={1360} s={0.75} t={t + 1} flag="fr" fire={(t - ws(52) - 0.2) > 0 && (t - ws(52) - 0.2) < 0.4 ? (t - ws(52) - 0.2) / 0.4 : 0} />
        <Fireball x={880} y={930} k={lin(t, ws(52) + 0.2, ws(52) + 0.9, 0, 1)} s={0.8} />
        <YearCard x={540} y={640} k={pop(t, a + 0.05) * (1 - fade(t, ws(48) - 0.2, ws(48)))} text="WORLD WAR I" s={0.7} />
        <Chip x={260} y={680} k={pop(t, ws(48))} label="BRITAIN"><g transform="translate(-60 -36)"><rect width={120} height={72} fill="#012169" /><path d="M 0 0 L 120 72 M 120 0 L 0 72" stroke="#fff" strokeWidth={14} /><path d="M 0 0 L 120 72 M 120 0 L 0 72" stroke="#c8102e" strokeWidth={6} /><path d="M 60 0 V 72 M 0 36 H 120" stroke="#fff" strokeWidth={22} /><path d="M 60 0 V 72 M 0 36 H 120" stroke="#c8102e" strokeWidth={12} /></g></Chip>
        <Chip x={820} y={680} k={pop(t, ws(50))} label="FRANCE"><g transform="translate(-60 -36)"><rect width={40} height={72} fill="#0055a4" /><rect x={40} width={40} height={72} fill="#fff" /><rect x={80} width={40} height={72} fill="#ef4135" /></g></Chip>
      </g>
      {p2 > 0 && (
        <g opacity={p2}>
          {/* the beach at dawn: boats row in, bows first */}
          <Sky top="#d8b08a" bot="#f0e0c0" id="s13c2" />
          <path d="M 560 1200 L 640 900 L 760 860 L 840 760 L 1120 740 V 1200 Z" fill="#c8aa7a" stroke={INK} strokeWidth={5} />
          <path d="M 520 1200 Q 760 1150 1120 1160 V 1260 H 520 Z" fill="#e0cc9a" />
          <rect x={-40} y={1200} width={1160} height={500} fill="#5a7a9a" />
          <LandingBoat x={lerp(t, ws(53), ws(54) + 1, 60, 360)} y={1290} s={0.9} t={t} />
          <LandingBoat x={lerp(t, ws(53), ws(54) + 1, -200, 120)} y={1380} s={0.8} t={t + 1} n={4} />
          <Badge x={540} y={660} k={pop(t, ws(53) + 0.1)} text="GALLIPOLI 1915" s={60} />
        </g>
      )}
      <Sepia o={0.14} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S4 «توی جنگ یه ترکش خورد به سینه‌ش، ولی ساعتِ جیبیش جونشو نجات داد.» — in the trench, Kemal with his binoculars; a
// shell bursts, he staggers; close-up: the pocket watch with a shrapnel fragment buried in it.
const S4: React.FC = () => {
  const t = useT();
  const hit = ws(58);
  const p2 = fade(t, ws(63) - 0.15, ws(63) + 0.15);
  const shk = shake(t, hit, 0.7, 22);
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2} transform={`translate(${shk} 0)`}>
          <Sky top="#8a8a80" bot="#c8b898" id="s13d" />
          <Smoke x={300} y={900} t={t} s={1.4} o={0.4} />
          <Smoke x={800} y={850} t={t + 2} s={1.2} o={0.35} />
          <Ground y={1150} c="#8a7450" />
          <Wire x0={-40} x1={1120} y={1150} />
          <g transform={`rotate(${t > hit && t < hit + 0.8 ? -5 : 0} 620 1420)`}><At x={620} y={1420} h={640}><Kemal variant="officer" binoculars mood={t > hit ? "scared" : "stern"} blink={blinkAt(t)} /></At></g>
          <At x={260} y={1420} h={600}><Askar seed={1} rifle mood="stern" blink={blinkAt(t, 3)} /></At>
          <At x={900} y={1420} h={580} flip><Askar seed={2} mood={t > hit ? "scared" : "stern"} blink={blinkAt(t, 5)} /></At>
          <Sandbags x={-20} y={1410} n={13} rows={2} />
          <Fireball x={760} y={1000} k={lin(t, hit - 0.15, hit + 0.6, 0, 1)} s={1.2} />
          <Flash t={t} at={hit} d={0.2} color="#fff4d0" />
          {/* the fragment flying at his chest */}
          {t > hit - 0.1 && t < hit + 0.15 && <circle cx={lerp(t, hit - 0.1, hit + 0.15, 760, 640)} cy={lerp(t, hit - 0.1, hit + 0.15, 1000, 1190)} r={10} fill="#2a2a2a" />}
          <Badge x={540} y={620} k={pop(t, ws(59))} text="SHRAPNEL TO THE CHEST!" s={58} />
          <Badge x={620} y={720} k={pop(t, cl(4) + 0.1) * (1 - fade(t, ws(59) - 0.2, ws(59)))} text="MUSTAFA KEMAL" s={46} bg="#111" fg="#ffcc33" />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <rect width={W} height={H} fill="#3a2a1e" />
          <circle cx={540} cy={1000} r={480} fill="#5a4030" opacity={0.6} />
          <PocketWatch x={540} y={1040} s={1.9} dent={fade(t, ws(64), ws(65))} h={5} m={42} rot={-8} />
          <Badge x={540} y={560} k={pop(t, ws(66))} text="THE WATCH SAVED HIM" s={54} bg="#111" fg="#ffcc33" />
        </g>
      )}
      <Sepia o={0.16} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S5 «ولی آخرِ جنگ عثمانی شکست خورد؛ استانبول اشغال شد، و کشور رو بینِ خودشون تقسیم کردن.» — 1918: Istanbul at dusk,
// the Allied fleet sails into the Bosphorus; then the map of Anatolia is carved into zones, one by one.
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5);
  const p2 = fade(t, ws(78) - 0.15, ws(78) + 0.15);
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <Sky top="#3a3048" bot="#c88a6a" id="s13e" />
          <circle cx={860} cy={900} r={90} fill="#f0b07a" opacity={0.8} />
          <Istanbul y={1200} c="#4a3e54" dusk />
          <rect x={-40} y={1200} width={1160} height={500} fill="#2a3a4e" />
          {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${(i * 130 - t * 30) % 1200 + 60} ${1240 + (i % 4) * 44} h 70`} stroke="#fff" strokeWidth={3} opacity={0.25} />)}
          <Battleship x={lerp(t, ws(74) - 0.6, ws(78), -500, 420)} y={1300} s={0.8} t={t} flag="uk" dark />
          <Battleship x={lerp(t, ws(75) - 0.6, ws(78), -800, 60)} y={1410} s={0.7} t={t + 1} flag="fr" dark />
          <YearCard x={540} y={620} k={pop(t, a + 0.1) * (1 - fade(t, ws(74) - 0.2, ws(74)))} text="1918" s={0.8} dark />
          <Badge x={540} y={780} k={pop(t, ws(72)) * (1 - fade(t, ws(74) - 0.25, ws(74)))} text="DEFEATED" s={56} />
          <Badge x={540} y={620} k={pop(t, ws(75))} text="ISTANBUL OCCUPIED" s={56} />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <rect width={W} height={H} fill="#7aa8c0" />
          <TurkeyMap oy={860} zones={lin(t, ws(80), ws(83) + 0.3, 0, 1)} id="s13e" />
          <Txt x={540} y={620} s={58} fill="#fff" stroke="#000" sw={10}>CARVING UP THE EMPIRE</Txt>
          <Txt x={540} y={700} s={40} fill="#fff" stroke="#000" sw={8} o={fade(t, ws(82), ws(83))}>(TREATY OF SÈVRES, 1920)</Txt>
          {/* a knife's cut across the map */}
          <path d="M 60 760 L 1040 1260" stroke="#fff" strokeWidth={6} strokeDasharray="20 14" opacity={fade(t, ws(79), ws(80)) * (1 - fade(t, ws(82), ws(83)))} />
        </g>
      )}
      <Sepia o={0.12} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S6 «سلطان تسلیم شد؛ ولی مصطفی کمال نه.» — split frame: the Sultan bows his head over a white flag; Mustafa Kemal
// in his kalpak stands straight and shakes his head; the stamp «نه!».
const S6: React.FC = () => {
  const t = useT();
  const k2 = fade(t, ws(87) - 0.2, ws(87) + 0.15);
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a2024" />
      <path d={`M 0 0 H ${lerp(t, ws(87) - 0.2, ws(87) + 0.3, 1080, 560)} L ${lerp(t, ws(87) - 0.2, ws(87) + 0.3, 1080, 480)} 1920 H 0 Z`} fill="#4a3a3e" />
      <g opacity={1 - 0.45 * k2}>
        {/* the white flag */}
        <g transform={`translate(${lerp(t, ws(87) - 0.2, ws(87) + 0.3, 700, 420)} 720)`}><path d="M 0 0 V 640" stroke="#6a5a44" strokeWidth={8} /><path d={`M 0 0 Q 80 ${20 + Math.sin(t * 4) * 10} 160 0 V 110 Q 80 ${130 + Math.sin(t * 4) * 10} 0 110 Z`} fill="#f4f1ea" stroke={INK} strokeWidth={4} /></g>
        <At x={lerp(t, ws(87) - 0.2, ws(87) + 0.3, 540, 260)} y={GROUND} h={720}><Sultan bow={lin(t, ws(85), ws(86) + 0.2, 0, 1)} mood="scared" blink={blinkAt(t)} /></At>
      </g>
      <Badge x={lerp(t, ws(87) - 0.2, ws(87) + 0.3, 540, 260)} y={580} k={pop(t, ws(85)) * (1 - 0.3 * k2)} text="SURRENDER" s={56} bg="#f4f1ea" fg={INK} />
      {k2 > 0 && (
        <g opacity={k2}>
          <Rays x={800} y={1100} t={t} o={0.18} />
          <At x={800} y={GROUND} h={760}><Kemal variant="kalpak" mood="stern" look={-0.4 + Math.sin(t * 14) * 0.6 * (t > ws(90) - 0.1 && t < ws(90) + 0.5 ? 1 : 0)} blink={blinkAt(t, 3)} /></At>
          <Stamp x={800} y={600} k={lin(t, ws(90), ws(90) + 0.25, 0, 1)} text="NO!" s={110} rot={-8} />
        </g>
      )}
      <Sepia o={0.14} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S7 «رفت آناتولی، ارتشِ تازه ساخت، و سه سال جنگید.» — May 1919: the little steamer «Bandırma» crosses the Black Sea to
// Samsun, bow first; then the steppe: soldiers in kabalaks march, women lead the ox carts loaded with shells; «۳ سال».
const S7: React.FC = () => {
  const t = useT();
  const a = cl(7);
  const p2 = fade(t, ws(93) - 0.15, ws(93) + 0.2);
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <Sky top="#7a9ab8" bot="#e0dccc" id="s13g" />
          <Clouds t={t} y={520} o={0.6} />
          <path d="M 760 1160 Q 900 1080 1120 1100 V 1200 H 760 Z" fill="#7a8a5a" />
          <rect x={-40} y={1180} width={1160} height={500} fill="#3a5a7a" />
          {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${(i * 130 - t * 40) % 1200 + 60} ${1220 + (i % 4) * 44} h 70`} stroke="#fff" strokeWidth={4} opacity={0.35} />)}
          <Steamer x={lerp(t, a, ws(93), 80, 560)} y={1270} s={0.9} t={t} />
          <YearCard x={540} y={660} k={pop(t, a + 0.05)} text="19 MAY 1919" s={0.7} />
          <MapPin2 x={960} y={1120} k={pop(t, ws(92))} label="SAMSUN" side={-1} s={0.9} />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <Sky top="#d8b88a" bot="#f0e4c8" id="s13g2" />
          <path d="M -40 1100 Q 240 980 520 1060 Q 800 960 1120 1080 V 1300 H -40 Z" fill="#b8a070" />
          <Ground y={1300} c="#a88a5a" c2="#8a7048" />
          {[0, 1, 2, 3].map((i) => <Walker key={i} t={t} t0={ws(93) - 0.2} t1={ws(99) + 0.6} x0={-80 + i * 150} x1={360 + i * 150} y0={1300} y1={1300} h0={380} h1={380} seed={i}><Askar seed={i} /></Walker>)}
          <OxCart x={lerp(t, ws(94), ws(99) + 0.6, 380, 760)} y={1450} s={0.9} t={t} />
          <Walker t={t} t0={ws(94)} t1={ws(99) + 0.6} x0={500} x1={880} y0={GROUND} y1={GROUND} h0={480} h1={480} seed={3}><Turk kind="woman" seed={0} /></Walker>
          <Counter x={540} y={640} k={pop(t, ws(97))} value="3 YEARS" label="WAR OF INDEPENDENCE" s={0.8} />
        </g>
      )}
      <Sepia o={0.14} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S8 «سالِ ۱۹۲۲، ارتشِ یونان رو تا دریا عقب روند، و کشورو پس گرفت.» — the map: the red arrow sweeps west to Izmir;
// then the quay of Izmir: Greek soldiers fall back to the ships, the Turkish troops arrive, the flag goes up.
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8);
  const p2 = fade(t, ws(110) - 0.15, ws(110) + 0.2);
  const [ax, ay] = geo13(32.9, 39.9, 860), [ix, iy] = geo13(27.14, 38.42, 860);
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <rect width={W} height={H} fill="#7aa8c0" />
          <TurkeyMap oy={860} id="s13h" />
          {/* the Greek-held west shrinking */}
          <path d={`M ${geo13(26.3, 37.6, 860).join(" ")} L ${geo13(lerp(t, ws(106), ws(110), 31.5, 27.6), 38.0, 860).join(" ")} L ${geo13(lerp(t, ws(106), ws(110), 31.0, 27.4), 40.4, 860).join(" ")} L ${geo13(26.6, 40.2, 860).join(" ")} Z`} fill="#3a6ab8" opacity={0.6} />
          <Arrow pts={[[ax, ay], [(ax + ix) / 2, ay - 120], [ix + 30, iy]]} k={lin(t, ws(106), ws(110), 0, 1)} />
          <MapPin2 x={ax} y={ay} k={pop(t, a + 0.2)} label="ANKARA" side={1} s={0.8} />
          <MapPin2 x={ix} y={iy} k={pop(t, ws(110) - 0.3)} label="SMYRNA (İZMİR)" side={1} s={0.8} c="#3a6ab8" />
          <YearCard x={540} y={640} k={pop(t, a + 0.05)} text="1922" s={0.8} />
          <Badge x={540} y={1480 - 140} k={pop(t, ws(107))} text="GREEK ARMY" s={52} bg="#3a6ab8" />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <Sky top="#e8a870" bot="#f8e0b0" id="s13h2" />
          <rect x={-40} y={1060} width={1160} height={200} fill="#4a7a9a" />
          <Battleship x={lerp(t, ws(110), ws(116) + 0.5, 300, 700)} y={1110} s={0.32} t={t} flag="none" />
          {/* the quay with its old buildings */}
          <OttomanStreet y={1270} />
          {[0, 1, 2].map((i) => <Walker key={i} t={t} t0={ws(110)} t1={ws(116) + 0.5} x0={500 + i * 120} x1={-200 + i * 120} y0={GROUND} y1={GROUND} h0={460} h1={420} seed={i} flip><Greek seed={i} /></Walker>)}
          {[0, 1, 2].map((i) => <Walker key={`a${i}`} t={t} t0={ws(112)} t1={ws(116) + 0.5} x0={1200 + i * 130} x1={640 + i * 130} y0={GROUND} y1={GROUND} h0={480} h1={500} seed={i + 3} flip><Askar seed={i} /></Walker>)}
          <g transform={`translate(540 1270)`}><path d="M 0 0 V -560" stroke="#5a4a34" strokeWidth={9} /><g transform={`translate(0 ${-150 - 400 * lin(t, ws(114), ws(116), 0, 1)})`}><TRFlag w={180} t={t} pole={false} /></g></g>
          <Badge x={540} y={560} k={pop(t, ws(115))} text="THE COUNTRY TAKEN BACK" s={54} />
        </g>
      )}
      <Sepia o={0.12} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S9 «بعد سراغِ سلطان رفت؛ سلطنت رو منحل کرد، و آخرین سلطانِ عثمانی با یه کشتیِ جنگیِ انگلیسی فرار کرد.» — the empty
// throne gets the stamp «منحل»; then dawn on the Bosphorus: HMS Malaya steams away past Dolmabahçe with the last Sultan.
const S9: React.FC = () => {
  const t = useT();
  const p2 = fade(t, ws(125) - 0.15, ws(125) + 0.2);
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <rect width={W} height={H} fill="#3a1414" />
          {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-40 + i * 260} 1450 V 760 Q ${90 + i * 260} 560 ${220 + i * 260} 760 V 1450`} fill="#4a1a18" stroke="#a88030" strokeWidth={6} />)}
          <g transform="translate(540 1450)">
            <path d="M -200 0 V -300 Q -200 -520 0 -560 Q 200 -520 200 -300 V 0 Z" fill="#a88030" stroke={INK} strokeWidth={6} />
            <path d="M -150 0 V -280 Q -150 -460 0 -490 Q 150 -460 150 -280 V 0 Z" fill="#6a1418" stroke={INK} strokeWidth={4} />
            <rect x={-230} y={-140} width={460} height={140} rx={12} fill="#98782a" stroke={INK} strokeWidth={5} />
          </g>
          <At x={lerp(t, ws(118), ws(121), 540, 1300)} y={1420} h={600} flip><Sultan mood="scared" blink={blinkAt(t)} /></At>
          <Stamp x={540} y={1050} k={lin(t, ws(123), ws(123) + 0.25, 0, 1)} text="SULTANATE ABOLISHED" s={70} rot={-10} />
          <YearCard x={540} y={640} k={pop(t, ws(121))} text="NOVEMBER 1922" s={0.7} dark />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <Sky top="#8a9ab8" bot="#f0d8b8" id="s13i" />
          <Dolmabahce x={540} y={1150} s={0.9} t={t} />
          <rect x={-40} y={1150} width={1160} height={500} fill="#3a5a7a" />
          {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${(i * 130 - t * 40) % 1200 + 60} ${1190 + (i % 4) * 44} h 70`} stroke="#fff" strokeWidth={4} opacity={0.35} />)}
          <Battleship x={lerp(t, ws(125), ws(135) + 0.6, 200, 720)} y={1330} s={0.85} t={t} flag="uk" />
          <Latin x={lerp(t, ws(125), ws(135) + 0.6, 260, 760)} y={1420} s={36} fill="#fff" serif ls={3} o={fade(t, ws(131), ws(132))}>HMS MALAYA</Latin>
          <Badge x={540} y={480} k={pop(t, ws(126))} text="THE LAST OTTOMAN SULTAN" s={54} bg="#111" fg="#ffcc33" />
          <Badge x={760} y={1190} k={pop(t, ws(134))} text="FLED!" s={60} />
        </g>
      )}
      <Sepia o={0.14} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S10 «سالِ ۱۹۲۳، جمهوریِ ترکیه رو اعلام کرد، و خودش شد اولین رئیس‌جمهورش.» — Ankara, 29 October 1923: the stone
// Assembly building with the flag, the crowd cheering with hats in the air; Kemal steps forward in a dark suit.
const S10: React.FC = () => {
  const t = useT();
  const a = cl(10);
  return (
    <Stage>
      <Sky top="#7ab0d8" bot="#f0e8d0" id="s13j" />
      <Clouds t={t} y={460} o={0.6} />
      <Cam z={lerp(t, a, cl(11), 1.0, 1.05)} cy={1200}>
        <Assembly x={540} y={1200} s={1.05} t={t} />
        <Ground y={1200} c="#b8a888" />
        {Array.from({ length: 7 }, (_, i) => (
          <At key={i} x={60 + i * 160} y={1460 + (i % 2) * 20} h={420} rot={Math.sin(t * 6 + i) * 3}>
            <Turk kind={i % 3 === 1 ? "woman" : "man"} seed={i} hat={i % 2 ? "fez" : "cap"} wave={t > ws(142) ? 0.7 + 0.2 * Math.sin(t * 8 + i) : 0} mood="smile" blink={blinkAt(t, i)} />
          </At>
        ))}
        {t > ws(148) - 0.2 && <At x={540} y={lerp(t, ws(148) - 0.2, ws(149), 1700, 1440)} h={660}><Kemal variant="suit" mood="smile" blink={blinkAt(t, 4)} wave={lin(t, ws(150), ws(151), 0, 0.8)} /></At>}
      </Cam>
      <YearCard x={540} y={620} k={pop(t, a + 0.05)} text="29 OCTOBER 1923" s={0.7} />
      <Badge x={540} y={780} k={pop(t, ws(142))} text="REPUBLIC OF TURKEY" s={60} />
      <Badge x={540} y={780} k={pop(t, ws(150))} text="FIRST PRESIDENT" s={58} bg="#111" fg="#ffcc33" />
      <Sepia o={0.1} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S11 «پایتخت رو از استانبول برد آنکارا، و خلافت رو هم برای همیشه برچید.» — the map: the capital's star leaves Istanbul
// and lands on Ankara in the middle of Anatolia; then the Caliph's banner is folded away — «برچیده شد ۱۹۲۴».
const S11: React.FC = () => {
  const t = useT();
  const [sx, sy] = geo13(28.98, 41.01, 860), [ax, ay] = geo13(32.85, 39.93, 860);
  const k = lerp(t, ws(156), ws(157) + 0.2, 0, 1);
  const p2 = fade(t, ws(159) - 0.15, ws(159) + 0.2);
  const star = (x: number, y: number, s: number) => <polygon points={Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 18 * s : 44 * s, an = -Math.PI / 2 + i * Math.PI / 5; return `${x + Math.cos(an) * r},${y + Math.sin(an) * r}`; }).join(" ")} fill="#ffcc33" stroke={INK} strokeWidth={4} />;
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <rect width={W} height={H} fill="#7aa8c0" />
          <TurkeyMap oy={860} id="s13k" />
          <MapPin2 x={sx} y={sy} k={pop(t, ws(155))} label="ISTANBUL" side={1} s={0.8} c="#8a8a8a" />
          <MapPin2 x={ax} y={ay} k={pop(t, ws(157))} label="ANKARA" side={1} s={0.8} />
          <path d={`M ${sx} ${sy - 40} Q ${(sx + ax) / 2} ${sy - 260} ${ax} ${ay - 70}`} stroke="#ffcc33" strokeWidth={6} fill="none" strokeDasharray="14 12" opacity={fade(t, ws(155), ws(156))} />
          {star(sx + (ax - sx) * k, sy - 70 + (ay - sy) * k - Math.sin(k * Math.PI) * 220, 1.2)}
          <Txt x={540} y={640} s={60} fill="#fff" stroke="#000" sw={10}>NEW CAPITAL</Txt>
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <rect width={W} height={H} fill="#1a2a22" />
          {/* the green caliphal banner on its staff, rolled up and taken away */}
          <g transform={`translate(540 ${1300}) translate(0 ${lin(t, ws(163), ws(164) + 0.6, 0, -1400)})`}>
            <path d="M -200 0 V -760" stroke="#a88030" strokeWidth={12} />
            <circle cx={-200} cy={-770} r={18} fill="#d8b048" />
            <path d={`M -194 -740 H ${-194 + 420 * (1 - lin(t, ws(162), ws(163) + 0.2, 0, 0.85))} V -420 H -194 Z`} fill="#1e6a3a" stroke={INK} strokeWidth={5} />
            <g opacity={1 - fade(t, ws(162), ws(162) + 0.2)}><circle cx={20} cy={-580} r={70} fill="#f4f1ea" /><circle cx={40} cy={-580} r={58} fill="#1e6a3a" /></g>
          </g>
          <Badge x={540} y={620} k={pop(t, ws(159))} text="THE CALIPHATE" s={64} bg="#1e6a3a" />
          <Stamp x={540} y={1100} k={lin(t, ws(164), ws(164) + 0.25, 0, 1)} text="ABOLISHED — 1924" s={58} rot={-8} />
        </g>
      )}
      <Sepia o={0.1} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S12 «بعد کشور رو از نو ساخت.» — the new Ankara rising: cranes swing, scaffolds climb, a steam train rolls in,
// chimney first.
const S12: React.FC = () => {
  const t = useT();
  const a = cl(12);
  return (
    <Stage>
      <Sky top="#8ab8e0" bot="#f4ecd8" id="s13l" />
      <Clouds t={t} y={500} o={0.6} />
      <path d="M -40 1000 Q 300 880 600 960 Q 860 900 1120 980 V 1250 H -40 Z" fill="#c8b088" />
      <Scaffold x={80} y={1250} w={300} h={520} k={lerp(t, a, cl(13), 0.3, 1)} />
      <Scaffold x={640} y={1250} w={360} h={440} k={lerp(t, a + 0.2, cl(13), 0.2, 1)} />
      <Crane x={470} y={1250} s={0.9} t={t} />
      <Ground y={1250} c="#a89070" />
      <Rails y={1440} t={t} />
      <Train x={lerp(t, a, cl(13) + 0.4, -200, 820)} y={1440} s={0.55} t={t} wagons={3} />
      <Badge x={540} y={640} k={pop(t, ws(168))} text="BUILDING A NEW COUNTRY" s={56} bg="#111" fg="#ffcc33" />
      <Sepia o={0.1} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S13 «فینه رو ممنوع کرد، و کلاهِ اروپایی سرِ مردم گذاشت.» — 1925: a row of men in red fezzes; «ممنوع»; the fezzes fly
// off and brimmed hats drop onto every head; Kemal in his white Panama hat in the middle.
const S13: React.FC = () => {
  const t = useT();
  const sw = ws(176);
  return (
    <Stage>
      <Sky top="#9ac0d8" bot="#f0e8d8" id="s13m" />
      <OttomanStreet y={1250} />
      {[0, 1, 3, 4].map((i, n) => {
        const x = 110 + i * 215;
        const off = lin(t, sw - 0.1 + n * 0.08, sw + 0.35 + n * 0.08, 0, 1);
        const on = lin(t, sw + 0.3 + n * 0.08, sw + 0.65 + n * 0.08, 0, 1);
        return (
          <g key={i}>
            <At x={x} y={GROUND} h={520}><Turk seed={i} hat={on > 0.99 ? "fedora" : "none"} mood={on > 0.99 ? "smile" : "neutral"} blink={blinkAt(t, i)} /></At>
            {off < 1 && <g transform={`translate(${x + (off * (i < 2 ? -260 : 260))} ${GROUND - 520 * 0.78 - off * 500}) rotate(${off * 300 * (i < 2 ? -1 : 1)})`}><svg x={-70} y={-60} width={140} height={120} viewBox="110 70 180 120" overflow="visible"><Fez y={168} /></svg></g>}
            {on > 0 && on < 1 && <g transform={`translate(${x} ${GROUND - 520 * 0.78 - (1 - on) * 600})`}><ellipse rx={78} ry={14} fill="#3a3632" stroke={INK} strokeWidth={3} /><path d="M -46 0 C -46 -50 46 -50 46 0 Z" fill="#3a3632" stroke={INK} strokeWidth={3} /></g>}
          </g>
        );
      })}
      <At x={540} y={GROUND + 10} h={640}><Kemal variant="suit" hat="panama" mood="smile" wave={lin(t, sw, sw + 0.3, 0, 0.8)} blink={blinkAt(t, 9)} /></At>
      <g transform="translate(540 640)">
        {pop(t, ws(171)) > 0 && <g transform={`scale(${pop(t, ws(171))})`}><circle r={110} fill="#f4efe2" stroke={INK} strokeWidth={7} /><svg x={-80} y={-80} width={160} height={150} viewBox="110 70 180 120"><Fez y={168} /></svg><path d="M -78 -78 L 78 78" stroke="#c4161c" strokeWidth={18} strokeLinecap="round" /><circle r={110} fill="none" stroke="#c4161c" strokeWidth={14} /></g>}
      </g>
      <Badge x={540} y={820} k={pop(t, ws(173))} text="FEZ BANNED!" s={56} />
      <YearCard x={540} y={460} k={pop(t, ws(178))} text="1925" s={0.6} />
      <Sepia o={0.1} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S14 «الفبای عربی رو برداشت، و الفبای لاتین آورد.» — 1928, the blackboard: «ترکیه» in the old Arabic script is
// wiped out, «TÜRKİYE» and «A B C Ç D E» are written in its place.
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14);
  const wipe = lin(t, ws(184), ws(184) + 0.5, 0, 1);
  const write = lin(t, ws(186), ws(187) + 0.3, 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#d8c8a4" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 80} 0 V 1450`} stroke="#000" strokeWidth={2} opacity={0.05} />)}
      <rect x={0} y={GROUND} width={W} height={H} fill="#7a5a3a" />
      <Blackboard x={110} y={700} w={860} h={560} easel={false}>
        <text x={430} y={240} textAnchor="middle" fontFamily="'Noto Naskh Arabic', serif" fontSize={150} fill="#f4f1e8" opacity={1 - wipe}>تركيه</text>
        {wipe > 0 && wipe < 1 && <rect x={860 * (1 - wipe) - 100} y={80} width={160} height={220} rx={20} fill="#3a4a40" />}
        <text x={430} y={250} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={140} fill="#ffe07a" opacity={write > 0 ? 1 : 0} style={{ clipPath: `inset(0 ${100 - write * 100}% 0 0)` }}>TÜRKİYE</text>
        <text x={430} y={450} textAnchor="middle" fontFamily="Georgia, serif" fontSize={96} fill="#f4f1e8" style={{ clipPath: `inset(0 ${100 - lin(t, ws(187), ws(187) + 0.6, 0, 100)}% 0 0)` }}>A B C Ç D E</text>
      </Blackboard>
      <YearCard x={540} y={440} k={pop(t, a + 0.05)} text="1928" s={0.6} />
      <Badge x={300} y={580} k={pop(t, ws(182)) * (1 - fade(t, ws(185), ws(186)))} text="ARABIC SCRIPT" s={50} bg="#6a4a2a" />
      <Badge x={780} y={580} k={pop(t, ws(186))} text="LATIN ALPHABET" s={50} />
      <Sepia o={0.1} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S15 «به زنا حقِ رأی داد؛ زودتر از خیلی از کشورای اروپایی.» — 1934: women in coats and cloche hats queue at the
// ballot box and drop their votes; then a row of dates: Turkey 1934 vs France 1944, Italy 1946, Switzerland 1971.
const S15: React.FC = () => {
  const t = useT();
  const p2 = fade(t, ws(203) - 0.15, ws(203) + 0.2);
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <rect width={W} height={H} fill="#d8ccb4" />
          {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 80} 0 V 1450`} stroke="#000" strokeWidth={2} opacity={0.05} />)}
          <g transform="translate(540 600)"><path d="M 0 0 V -60" stroke={INK} strokeWidth={4} /><TRFlag w={180} t={t} pole={false} /></g>
          <rect x={0} y={GROUND} width={W} height={H} fill="#8a6a44" />
          <rect x={620} y={1280} width={360} height={170} fill="#6a4a2a" stroke={INK} strokeWidth={5} />
          <BallotBox x={800} y={1280} s={0.9} />
          {[0, 1, 2].map((i) => <Walker key={i} t={t} t0={ws(198) - 0.3} t1={ws(202) + 0.3} x0={-150 + i * 170} x1={170 + i * 170} y0={GROUND} y1={GROUND} h0={540} h1={540} seed={i}><Turk kind="woman" modern={i !== 1} seed={i} mood="smile" wave={i === 2 ? lin(t, ws(201), ws(202), 0, 0.5) : 0} /></Walker>)}
          {/* the ballot slipping into the box */}
          {t > ws(201) && t < ws(202) + 0.4 && <rect x={826} y={lerp(t, ws(201), ws(202) + 0.4, 1000, 1080)} width={50} height={70} fill="#f4f1ea" stroke={INK} strokeWidth={3} />}
          <YearCard x={540} y={820} k={pop(t, ws(199))} text="1934" s={0.7} />
          <Badge x={540} y={980} k={pop(t, ws(201))} text="WOMEN CAN VOTE" s={56} />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <rect width={W} height={H} fill="#1e1a22" />
          {[["TURKEY", "1934", "#e30a17"], ["FRANCE", "1944", "#3a5aa8"], ["ITALY", "1945", "#3a9a5a"], ["SWITZERLAND", "1971", "#c4161c"]].map(([n, y, c], i) => {
            const k = pop(t, ws(203) + 0.1 + i * 0.3);
            return k > 0 ? (
              <g key={i} transform={`translate(540 ${640 + i * 190}) scale(${k})`}>
                <rect x={-400} y={-70} width={800} height={140} rx={24} fill={i === 0 ? "#ffcc33" : "#f4efe2"} stroke={INK} strokeWidth={6} />
                <rect x={-400} y={-70} width={28} height={140} rx={10} fill={c} />
                <Txt x={150} y={22} s={64} fill={INK}>{n}</Txt>
                <Txt x={-200} y={24} s={72} fill={i === 0 ? "#c4161c" : INK}>{y}</Txt>
              </g>
            ) : null;
          })}
          <Txt x={540} y={480} s={50} fill="#fff" o={fade(t, ws(204), ws(205))}>WOMEN'S RIGHT TO VOTE</Txt>
        </g>
      )}
      <Sepia o={0.1} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S16 «ولی هر کی جلوش وایستاد، سخت سرکوب شد.» — darkness: the silhouette of a protester faces a line of gendarmes with
// rifles; the bars slam down; «سرکوب».
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16);
  const bars = lin(t, ws(214), ws(215) + 0.15, 0, 1);
  return (
    <Stage filter="saturate(0.35) contrast(1.1)">
      <Sky top="#14121a" bot="#3a3038" id="s13p" />
      <Ground y={1300} c="#2a2428" />
      {[0, 1, 2].map((i) => <At key={i} x={620 + i * 170} y={GROUND} h={560} flip><Askar seed={i} mood="stern" blink={blinkAt(t, i)} /></At>)}
      <At x={lerp(t, a, ws(213), 160, 300)} y={GROUND} h={540}><Turk seed={2} hat="cap" mood={t > ws(214) ? "scared" : "stern"} blink={blinkAt(t, 5)} /></At>
      <path d={`M 900 300 L 200 1500 L 600 1500 Z`} fill="#fff8d8" opacity={0.08} />
      <g transform={`translate(0 ${(1 - bars) * -1700})`}><Bars x={0} y={260} w={W} h={1240} n={9} /></g>
      <Stamp x={540} y={700} k={lin(t, ws(215), ws(215) + 0.25, 0, 1)} text="CRUSHED" s={90} rot={-8} />
      <Vignette o={0.7} />
    </Stage>
  );
};

// ── S18 «سالِ ۱۹۳۴، مجلس فامیلیِ «آتاتورک» رو براش انتخاب کرد؛ یعنی پدرِ ترک‌ها.» — the Assembly hall, deputies on
// their benches; Kemal stands; «۱۹۳۴»; the golden plate «ATATÜRK» lands; ATA = پدر, TÜRK = ترک.
const S18: React.FC = () => {
  const t = useT();
  const k = pop(t, ws(236), 0.5);
  return (
    <Stage>
      <rect width={W} height={H} fill="#5a3a2a" />
      {Array.from({ length: 4 }, (_, r) => <rect key={r} x={-40} y={1060 + r * 110} width={1160} height={40} fill="#3a2418" />)}
      {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${40 + (i % 6) * 200} ${1040 + Math.floor(i / 6) * 120})`}><circle cy={-40} r={26} fill="#d8a882" stroke={INK} strokeWidth={3} /><path d="M -34 0 Q 0 -30 34 0 Z" fill="#2a2830" /><path d="M -26 -52 C -26 -80 26 -80 26 -52 Z" fill={i % 3 ? "#2a2830" : "#3a3632"} /></g>)}
      <At x={540} y={GROUND} h={640}><Kemal variant="suit" mood={t > ws(236) ? "smile" : "neutral"} blink={blinkAt(t)} /></At>
      <rect x={0} y={GROUND} width={W} height={H} fill="#2a1a12" />
      {k > 0 && (
        <g transform={`translate(540 640) scale(${k})`}>
          <rect x={-420} y={-100} width={840} height={200} rx={16} fill="#c8a040" stroke={INK} strokeWidth={8} />
          <rect x={-400} y={-80} width={800} height={160} rx={10} fill="none" stroke="#f4e0a0" strokeWidth={4} />
          <Latin x={0} y={42} s={120} fill="#3a2410" serif ls={10}>ATATÜRK</Latin>
        </g>
      )}
      <g opacity={fade(t, ws(237), ws(238))}>
        <path d="M 260 760 L 260 820 M 700 760 L 700 820" stroke="#fff" strokeWidth={5} />
        <Badge x={300} y={880} k={pop(t, ws(238))} text="ATA = FATHER" s={48} bg="#111" fg="#ffcc33" />
        <Badge x={760} y={880} k={pop(t, ws(239))} text="TÜRK = TURK" s={48} bg="#111" fg="#ffcc33" />
      </g>
      <YearCard x={540} y={640} k={pop(t, cl(17) + 0.05) * (1 - fade(t, ws(236) - 0.25, ws(236)))} text="1934" s={0.8} />
      <Badge x={540} y={1000} k={pop(t, ws(239))} text="FATHER OF THE TURKS" s={60} />
      <Sepia o={0.12} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S20 «دهم نوامبرِ ۱۹۳۸، ساعتِ نُه و پنج دقیقه‌ی صبح، آتاتورک توی کاخِ دلمه‌باغچه مُرد.» — a grey November morning on the
// Bosphorus; Dolmabahçe; the clock card 9:05; on «مُرد» the flag slides to half-mast and the light goes out of the scene.
const S20: React.FC = () => {
  const t = useT();
  const a = cl(20);
  const die = fade(t, ws(267), ws(267) + 0.6);
  return (
    <Stage>
      <Sky top="#8a929e" bot="#d8d4cc" id="s13t" />
      <Clouds t={t} y={480} color="#c8ccd4" o={0.8} speed={8} />
      <Dolmabahce x={540} y={1180} s={0.95} t={t} flag={1 - 0.45 * die} dim={0.35 * die} />
      <rect x={-40} y={1180} width={1160} height={500} fill="#4a5a6a" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${(i * 130 - t * 20) % 1200 + 60} ${1220 + (i % 4) * 44} h 70`} stroke="#fff" strokeWidth={3} opacity={0.3} />)}
      <YearCard x={540} y={520} k={pop(t, a + 0.05) * (1 - fade(t, ws(257) - 0.2, ws(257)))} text="10 NOVEMBER 1938" s={0.7} dark />
      <g transform={`translate(540 540) scale(${pop(t, ws(257))})`}>
        <rect x={-200} y={-90} width={400} height={180} rx={20} fill="#111" stroke="#ffcc33" strokeWidth={6} />
        <Latin x={0} y={44} s={120} fill="#ffcc33" ls={4}>09:05</Latin>
      </g>
      <Txt x={540} y={1420} s={46} fill="#fff" stroke="#000" sw={8} o={fade(t, ws(265), ws(266))}>DOLMABAHÇE PALACE</Txt>
      <rect width={W} height={H} fill="#000" opacity={0.3 * die} />
      <Sepia o={0.12} />
      <Vignette o={0.45 + 0.2 * die} />
    </Stage>
  );
};

// ── S21 «ساعتای کاخ رو روی نُه و پنج دقیقه نگه داشتن.» — inside the palace: the carved wall clock beside his portrait;
// the pendulum swings, slows, and stops; the hands stay at 9:05.
const S21: React.FC = () => {
  const t = useT();
  const a = cl(21);
  const stop = 1 - lin(t, a, ws(272), 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a2a22" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 140} y={0} width={70} height={1450} fill="#4a3428" opacity={0.5} />)}
      <rect x={0} y={GROUND} width={W} height={H} fill="#2a1a12" />
      <WallClock x={330} y={960} s={1.1} h={9} m={5} pend={stop} t={t} />
      <Framed x={790} y={860} w={300} sepia bg="#c8bca0" frame="#c8a040"><Kemal variant="suit" mood="neutral" /></Framed>
      <g transform="translate(790 1160)"><path d="M -150 20 Q 0 -10 150 20" stroke="#1a1a1a" strokeWidth={14} fill="none" /></g>
      <Badge x={540} y={620} k={pop(t, ws(272))} text="9:05" s={72} bg="#111" fg="#ffcc33" />
      <Candle x={760} y={1400} t={t} s={1.1} />
      <Sepia o={0.14} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── SQ «Father of a nation… or a dictator? Tell us what you think.» — the end question, spoken only (no text card):
// the frame splits; on the warm left the President under the flag and the sun-burst, on the cold right the man in the
// kalpak behind the shadow of bars; the split line sways between them while the viewer is asked.
const SQ: React.FC = () => {
  const t = useT();
  const a = cutE(QSTART);
  const q2 = WORDS[QSTART + 4][0]; // "or"
  const mid = 540 + Math.sin((t - a) * 1.6) * 40 * fade(t, q2, q2 + 0.4);
  const inL = lerp(t, a, a + 0.5, -300, 0), inR = lerp(t, q2 - 0.1, q2 + 0.4, 300, 0);
  return (
    <Stage>
      <defs>
        <clipPath id="sqL"><path d={`M -10 -10 H ${mid + 80} L ${mid - 80} ${H + 10} H -10 Z`} /></clipPath>
        <clipPath id="sqR"><path d={`M ${mid + 80} -10 H ${W + 10} V ${H + 10} H ${mid - 80} Z`} /></clipPath>
      </defs>
      <g clipPath="url(#sqL)">
        <Sky top="#f0c070" bot="#f8ead0" id="sqA" />
        <Rays x={300} y={1000} t={t} o={0.3} />
        <g transform="translate(150 560)"><TRFlag w={240} t={t} /></g>
        <g transform={`translate(${inL} 0)`}><At x={330} y={GROUND} h={760}><Kemal variant="suit" mood="smile" blink={blinkAt(t)} wave={lin(t, a + 0.3, a + 0.8, 0, 0.7)} /></At></g>
        <rect x={0} y={GROUND} width={W} height={H} fill="#b89a70" />
      </g>
      <g clipPath="url(#sqR)">
        <Sky top="#0e0c14" bot="#2e2a36" id="sqB" />
        <g transform={`translate(${inR} 0)`}><At x={790} y={GROUND} h={760} flip><Kemal variant="kalpak" mood="stern" blink={blinkAt(t, 4)} /></At></g>
        <g opacity={0.55 * fade(t, q2, q2 + 0.5)}><Bars x={560} y={300} w={560} h={1150} n={5} /></g>
        <rect x={0} y={GROUND} width={W} height={H} fill="#1a1620" />
      </g>
      <path d={`M ${mid + 80} -10 L ${mid - 80} ${H + 10}`} stroke="#ffcc33" strokeWidth={10} />
      <Sepia o={0.08} />
      <Vignette o={0.45} />
    </Stage>
  );
};

const SCENE_LIST: [number, React.FC][] = [
  [0, SHook], [14, S1], [30, S2], [45, S3], [55, S4], [68, S5], [84, S6], [91, S7], [100, S8], [117, S9], [136, S10],
  [152, S11], [165, S12], [171, S13], [181, S14], [198, S15], [209, S16], [217, S18], [250, S20], [268, S21],
];
const STARTS = [...SCENE_LIST.map(([i]) => cut(i)), cutE(QSTART), ATA_END];
const SCENES: [number, number, React.FC][] = [...SCENE_LIST.map(([, C]) => C), SQ].map((C, k) => [STARTS[k], STARTS[k + 1], C]);

// ── captions (our English style): up to 3 words; the word the narrator is saying right now is yellow #ffcc33
//    (karaoke), the rest white; Oswald with a black outline, paddingBottom 300; a chunk always ends at an em-dash
type Chunk = { a: number; b: number; words: string[]; starts: number[] };
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  let cur: [number, number, string][] = [];
  const flush = () => {
    if (!cur.length) return;
    out.push({ a: cur[0][0], b: cur[cur.length - 1][1], words: cur.map((w) => w[2]), starts: cur.map((w) => w[0]) });
    cur = [];
  };
  for (const w of WORDS) {
    if (w[0] >= ATA_END - 0.01) break;
    cur.push(w);
    if (/[,.:;?!…—"]$/.test(w[2]) || cur.length >= 3 || w[1] - cur[0][0] > 1.1) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, a: Math.max(0, c.a - 0.05), b: i + 1 < out.length ? Math.min(out[i + 1].a - 0.05, c.b + 1.2) : Math.min(ATA_END, c.b + 0.6) }));
})();
const show = (w: string) => w.replace(/[—…"]/g, "");
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = CHUNKS.find((k) => t >= k.a && t < k.b);
  if (!c) return null;
  const pop2 = interpolate(t - c.a, [0, 0.12], [0.86, 1], { extrapolateRight: "clamp" });
  const now = c.starts.reduce((k, st, i) => (t >= st - 0.03 ? i : k), 0);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: 70, lineHeight: 1.2, textAlign: "center", padding: "0 90px", whiteSpace: "nowrap", transform: `scale(${pop2})`,
        WebkitTextStroke: "9px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => <span key={i} style={{ color: i === now ? "#ffcc33" : "#ffffff" }}>{show(w)}{i < c.words.length - 1 ? " " : ""}</span>)}
      </div>
    </AbsoluteFill>
  );
};

export const AtaturkEN: React.FC<{ withAudio: boolean; noCaptions?: boolean }> = ({ withAudio, noCaptions }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    {!noCaptions && <Captions />}
    {withAudio && <Audio src={staticFile("vo-en-ataturk/ataturk-en-narration.mp3")} />}
  </AbsoluteFill>
);
export const ATA_AUDIO_LEN = AUDIO_LEN;
