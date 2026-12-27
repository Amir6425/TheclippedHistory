import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Classmate, KingLouis, Napoleon, Pope, Prussian, Redcoat, Royalist, RoyalFlag, Soldier, Tricolore } from "./cast";
import { AlpRoad, Brig, Cannon, CannonSmoke, Cathedral, CodeBook, Crown, Desk, HeightChart, RockIsland, SailShip, Sea, Shackles, Stamp, Throne } from "./props";
import { CITY, euXY } from "../en-hitler/europe";
import { Cross, EuropeMap, Fireball, INK, MapArrow, MapPin, Place, Smoke, Snow, WCDefs } from "../en-hitler/props";
import { Mountains } from "../en-hashashin/props";
import { Blackboard } from "../en-ataturk/props";
import { AUDIO_LEN, WORDS } from "./words";

// English Napoleon video (YouTube). A new video (no Persian version): hook on the road at Laffrey (7 March 1815), then
// his life from Corsica to Saint Helena, and back to Laffrey for the pay-off. Narration: Christian (ElevenLabs),
// public/vo-en-napoleon/. Word j starts at WORDS[j][0]; LINES[k] = first word of scene k.
const W = 1080, H = 1920;
const FPS = 30;
const E = (j: number) => WORDS[j][0];
const cutE = (j: number) => (j === 0 ? 0 : Math.max(WORDS[j - 1][1] + 0.05, WORDS[j][0] - 0.03));
const LINES = [0, 42, 52, 72, 88, 101, 118, 129, 149, 166, 177, 192, 212, 222, 243, 255, 269, 290];
const cl = (k: number) => cutE(LINES[k]);
// the picture stops 0.03 s before "Subscribe…" (found by its text); the YouTube ending card follows
const SUB = WORDS.findIndex((w) => w[2].startsWith("Subscribe"));
const QSTART = WORDS.findIndex((w) => w[2].startsWith("Genius"));
export const NAP_END = WORDS[SUB][0] - 0.03;
export const NAP_FRAMES = Math.round(NAP_END * FPS);
const fr = (t: number) => Math.min(NAP_FRAMES, Math.round(t * FPS));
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
const talkAt = (t: number) => (Math.sin(t * 19) + 1) / 2 * (0.6 + 0.4 * Math.sin(t * 7.3));
const shake = (t: number, at: number, d = 0.5, a = 16) => (t >= at && t < at + d ? Math.sin(t * 90) * a * (1 - (t - at) / d) : 0);
const GROUND = 1450; // feet line (the caption band starts below ~1500)

const Cam: React.FC<{ z: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z, cx = W / 2, cy = H / 2, dx = 0, dy = 0, children }) => (
  <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);
const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}><WCDefs />{children}</svg></AbsoluteFill>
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
// old-print texture: paper warmth + a little grain, for the 18th/19th-century look
const Paper: React.FC<{ t: number; o?: number }> = ({ t, o = 1 }) => {
  const f = Math.floor(t * 12);
  return (
    <g opacity={o} pointerEvents="none">
      <rect width={W} height={H} fill="#c8a060" opacity={0.08} style={{ mixBlendMode: "multiply" }} />
      {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={(f * 211 + i * 523) % W} cy={(f * 97 + i * 311) % H} r={1.5 + ((f + i) % 3)} fill="#3a2a1a" opacity={0.2} />)}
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
const Badge: React.FC<{ x: number; y: number; k: number; text: string; bg?: string; fg?: string; s?: number; rot?: number }> = ({ x, y, k, text, bg = "#c4161c", fg = "#fff", s = 60, rot = 0 }) => {
  if (k <= 0) return null;
  const w = text.length * s * 0.44 + 70, h = s * 1.45;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <path d={`M ${-w / 2 + 14} ${-h / 2} H ${w / 2} L ${w / 2 - 14} ${h / 2} H ${-w / 2} Z`} fill="#000" opacity={0.3} transform="translate(8 10)" />
      <path d={`M ${-w / 2 + 14} ${-h / 2} H ${w / 2} L ${w / 2 - 14} ${h / 2} H ${-w / 2} Z`} fill={bg} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M ${-w / 2 + 14} ${-h / 2} L ${-w / 2} ${h / 2} H ${-w / 2 + 16} L ${-w / 2 + 30} ${-h / 2} Z`} fill="#ffcc33" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <text x={8} y={s * 0.3} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={s * 0.86} letterSpacing={1.5} fill={fg}>{text}</text>
    </g>
  );
};
const Bubble: React.FC<{ x: number; y: number; k: number; text: string; s?: number; dir?: 1 | -1 }> = ({ x, y, k, text, s = 56, dir = -1 }) => {
  if (k <= 0) return null;
  const w = text.length * s * 0.5 + 80, h = s * 1.7;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d={`M ${dir * 30} ${h / 2 - 4} L ${dir * 70} ${h / 2 + 60} L ${dir * 90} ${h / 2 - 4} Z`} fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="#fff" stroke={INK} strokeWidth={5} />
      <path d={`M ${dir * 34} ${h / 2 - 6} L ${dir * 86} ${h / 2 - 6}`} stroke="#fff" strokeWidth={8} />
      <Txt x={0} y={s * 0.34} s={s}>{text}</Txt>
    </g>
  );
};
const YearCard: React.FC<{ x: number; y: number; k: number; text: string; s?: number; dark?: boolean }> = ({ x, y, k, text, s = 1, dark }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <rect x={-text.length * 26 - 70} y={-80} width={text.length * 52 + 140} height={140} rx={10} fill={dark ? "#111" : "#f4efe2"} stroke={INK} strokeWidth={6} />
    <rect x={-text.length * 26 - 70} y={44} width={text.length * 52 + 140} height={16} fill="#1f3a8a" />
    <rect x={-text.length * 26 - 70 + (text.length * 52 + 140) / 3} y={44} width={(text.length * 52 + 140) / 3} height={16} fill="#f4f2ea" />
    <rect x={-text.length * 26 - 70 + ((text.length * 52 + 140) * 2) / 3} y={44} width={(text.length * 52 + 140) / 3} height={16} fill="#c8202e" />
    <Txt x={0} y={22} s={92} fill={dark ? "#ffcc33" : INK}>{text}</Txt>
  </g>
) : null;
const NameCard: React.FC<{ x: number; y: number; k: number; name: string; sub?: string }> = ({ x, y, k, name, sub }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-name.length * 22 - 60} y={-70} width={name.length * 44 + 120} height={sub ? 170 : 120} rx={18} fill="#111" stroke="#ffcc33" strokeWidth={6} opacity={0.94} />
    <Txt x={0} y={14} s={74} fill="#ffcc33">{name}</Txt>
    {sub && <Txt x={0} y={82} s={42} fill="#f4efe2">{sub}</Txt>}
  </g>
) : null;
const Counter: React.FC<{ x: number; y: number; k: number; value: string; label?: string; s?: number; fg?: string }> = ({ x, y, k, value, label, s = 1, fg = "#ffcc33" }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <rect x={-330} y={-90} width={660} height={label ? 230 : 160} rx={22} fill="#111" stroke={fg} strokeWidth={6} opacity={0.92} />
    <Txt x={0} y={30} s={100} fill={fg}>{value}</Txt>
    {label && <Txt x={0} y={110} s={48} fill="#fff">{label}</Txt>}
  </g>
) : null;
const At: React.FC<{ x: number; y: number; h: number; flip?: boolean; rot?: number; opacity?: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, h, flip, rot, opacity, children }) => (
  <Place x={x} y={y} h={h} flip={flip} rot={rot} opacity={opacity}>{React.cloneElement(children, { height: h })}</Place>
);
const Crop: React.FC<{ x: number; y: number; w: number; h: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, w, h, children }) => {
  const vw = (480 * w) / h;
  return <svg x={x} y={y} width={w} height={h} viewBox={`${200 - vw / 2} 46 ${vw} 480`}>{React.cloneElement(children, { height: 800 })}</svg>;
};
const Framed: React.FC<{ x: number; y: number; w: number; k?: number; rot?: number; bg?: string; label?: string; children: React.ReactElement<{ height?: number }> }> = ({ x, y, w, k = 1, rot = 0, bg = "#c8b48a", label, children }) => {
  if (k <= 0) return null;
  const h = w * 1.3;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <rect x={-w / 2 - 30} y={-h / 2 - 30} width={w + 60} height={h + 60} fill="#000" opacity={0.3} transform="translate(10 12)" />
      <rect x={-w / 2 - 30} y={-h / 2 - 30} width={w + 60} height={h + 60} fill="#c8a040" stroke={INK} strokeWidth={5} />
      <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} fill="none" stroke="#8a6a20" strokeWidth={5} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />
      <Crop x={-w / 2} y={-h / 2} w={w} h={h}>{children}</Crop>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#a07840" opacity={0.12} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={INK} strokeWidth={4} />
      {label && <Txt x={0} y={h / 2 + 90} s={Math.min(46, w * 0.15)} fill="#fff" stroke="#000" sw={8}>{label}</Txt>}
    </g>
  );
};
const Walker: React.FC<{ t: number; t0: number; t1: number; x0: number; x1?: number; y0?: number; y1?: number; h: number; seed?: number; flip?: boolean; children: React.ReactElement<{ height?: number }> }> = ({ t, t0, t1, x0, x1, y0 = GROUND, y1, h, seed = 0, flip, children }) => {
  const k = lin(t, t0, t1, 0, 1);
  const moving = k > 0 && k < 1;
  const bob = moving ? Math.abs(Math.sin(t * 7 + seed)) * h * 0.02 : 0;
  return <At x={x0 + ((x1 ?? x0) - x0) * k} y={y0 + ((y1 ?? y0) - y0) * k - bob} h={h} flip={flip} rot={moving ? Math.sin(t * 7 + seed) * 2.5 : 0}>{children}</At>;
};
const Sky: React.FC<{ top: string; bot: string; id: string }> = ({ top, bot, id }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs><rect x={-300} y={-300} width={W + 600} height={H + 600} fill={`url(#${id})`} /></g>
);
const Clouds: React.FC<{ t: number; y: number; color?: string; o?: number; speed?: number }> = ({ t, y, color = "#fff", o = 0.8, speed = 20 }) => (
  <g fill={color} opacity={o}>{Array.from({ length: 4 }, (_, i) => {
    const x = ((i * 380 - t * speed) % 1500 + 1500) % 1500 - 260;
    return <g key={i} transform={`translate(${x} ${y + (i % 2) * 120})`}><ellipse rx={130} ry={44} /><ellipse cx={-70} cy={10} rx={80} ry={34} /><ellipse cx={80} cy={8} rx={90} ry={36} /></g>;
  })}</g>
);
const Stars: React.FC<{ n?: number }> = ({ n = 60 }) => (
  <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={(i * 211) % W} cy={(i * 97) % 1100} r={1.5 + (i % 3)} fill="#fff" opacity={0.35 + (i % 5) * 0.12} />)}</g>
);
// a row of tall 18th-century Paris houses (cream stone, grey mansard roofs, iron balconies)
const ParisRow: React.FC<{ y: number; night?: boolean }> = ({ y, night }) => (
  <g>
    {Array.from({ length: 6 }, (_, i) => {
      const x = -60 + i * 200, hh = 560 + ((i * 83) % 120);
      return (
        <g key={i}>
          <rect x={x} y={y - hh} width={200} height={hh} fill={night ? "#3a3a48" : ["#e8dcc0", "#dccfae", "#efe4cc"][i % 3]} stroke={INK} strokeWidth={5} />
          <path d={`M ${x - 8} ${y - hh} L ${x + 20} ${y - hh - 90} L ${x + 180} ${y - hh - 90} L ${x + 208} ${y - hh} Z`} fill={night ? "#22222c" : "#6a7080"} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <rect x={x + 80} y={y - hh - 70} width={40} height={46} fill={night ? "#ffd27a" : "#3a4250"} stroke={INK} strokeWidth={3} />
          {Array.from({ length: 6 }, (_, k) => <g key={k}><rect x={x + 30 + (k % 2) * 90} y={y - hh + 50 + Math.floor(k / 2) * 150} width={50} height={100} fill={night && (i + k) % 3 === 0 ? "#ffd27a" : night ? "#1a1a24" : "#4a5a6a"} stroke={INK} strokeWidth={3} /><path d={`M ${x + 22 + (k % 2) * 90} ${y - hh + 150 + Math.floor(k / 2) * 150} h 66`} stroke={INK} strokeWidth={4} /></g>)}
          {i % 2 === 0 && <rect x={x + 66} y={y - 150} width={68} height={150} rx={30} fill={night ? "#16161c" : "#5a3a24"} stroke={INK} strokeWidth={4} />}
        </g>
      );
    })}
  </g>
);
const Cobbles: React.FC<{ y: number; dark?: boolean }> = ({ y, dark }) => (
  <g>
    <rect x={-100} y={y} width={W + 200} height={H - y + 100} fill={dark ? "#2a2a2e" : "#a89a86"} />
    {Array.from({ length: 50 }, (_, i) => <ellipse key={i} cx={(i * 97) % W} cy={y + 30 + ((i * 53) % (H - y))} rx={26} ry={10} fill="none" stroke={dark ? "#1e1e22" : "#8a7c6a"} strokeWidth={3} />)}
  </g>
);
// a musket in local coords pointing left (−x); rotate +90° to point straight up. shako = a shako stuck on the bayonet
const Gun: React.FC<{ shako?: boolean }> = ({ shako }) => (
  <g>
    <path d="M 80 -10 L -10 -10 L -10 8 L 80 18 Z" fill="#6a4426" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M -10 -2 L -250 -2" stroke="#7a7e84" strokeWidth={10} strokeLinecap="round" />
    <path d="M -250 -2 L -330 -2" stroke="#c8ccd4" strokeWidth={4} />
    {shako && <g transform="translate(-340 -2) rotate(-90)"><path d="M -34 0 L -28 -64 L 28 -64 L 34 0 Z" fill="#16161a" stroke={INK} strokeWidth={3} /><circle cx={0} cy={-74} r={11} fill="#c4242e" stroke={INK} strokeWidth={2} /></g>}
  </g>
);
// the 5th Line regiment across the road: aim 0 = muskets up, 1 = levelled at him; cheer = shakos up on the bayonets
const SOLD_X = [600, 720, 840, 960, 1080];
const Regiment: React.FC<{ t: number; aim: number; cheer?: number; dx?: number; h?: number }> = ({ t, aim, cheer = 0, dx = 0, h = 560 }) => (
  <g>
    {SOLD_X.map((x0, i) => {
      const x = x0 + dx * (1 - i * 0.08);
      const jump = cheer > 0 ? Math.abs(Math.sin(t * 7 + i * 1.3)) * 22 * cheer : 0;
      const hy = GROUND - h * 0.965 + 470 * (h / 800);
      const ang = 90 * (1 - aim) + (cheer > 0 ? Math.sin(t * 8 + i) * 10 * cheer : 0);
      return (
        <g key={i} transform={`translate(0 ${-jump})`}>
          <At x={x} y={GROUND - (i % 2) * 14} h={h} flip><Soldier seed={i} musket={false} shako={cheer < 0.5} mood={cheer > 0.4 ? "smile" : "stern"} blink={blinkAt(t, i)} talk={cheer > 0.4 ? talkAt(t + i) : 0} /></At>
          <g transform={`translate(${x - 20} ${hy - (i % 2) * 14}) rotate(${ang}) scale(${h / 560})`}><Gun shako={cheer >= 0.5} /></g>
        </g>
      );
    })}
  </g>
);
const Alps: React.FC<{ t: number; dusk?: number }> = ({ t, dusk = 0 }) => (
  <g>
    <Sky top={dusk ? "#5a6a8a" : "#9ab8d8"} bot={dusk ? "#d8b8a0" : "#eef2f0"} id={`alp${dusk}`} />
    <Clouds t={t} y={300} o={0.7} speed={10} />
    <Mountains y={1060} far="#8c9ab0" mid="#6a7a6a" />
    <AlpRoad y={1060} dusk={dusk} />
  </g>
);

// ═══════════════════════════════════════
// S0 hook «March 1815. A road in the French Alps. A regiment blocks the way, muskets loaded — ordered to stop one man.
// He walks toward them alone, opens his coat… "If any of you wants to kill your Emperor… here I am."» — the regiment
// levels its muskets; a lone man in a grey coat walks up the road and stops in front of the barrels.
const S0: React.FC = () => {
  const t = useT();
  const aim = lin(t, E(13), E(14) + 0.3, 0, 1);
  const tint = aim > 0 ? (0.08 + 0.05 * Math.sin(t * 6)) * aim : 0;
  return (
    <Stage>
      <Cam z={lerp(t, 0, E(41), 1, 1.14)} cx={540} cy={1150}>
        <Alps t={t} />
        <Regiment t={t} aim={aim} />
        <Walker t={t} t0={E(20)} t1={E(24)} x0={-180} x1={250} h={640} seed={2}><Napoleon variant="campaign" mood="stern" blink={blinkAt(t)} talk={t > E(30) ? talkAt(t) : 0} wave={lerp(t, E(25), E(27), 0, 0.22)} /></Walker>
      </Cam>
      <rect width={W} height={H} fill="#c4161c" opacity={tint} />
      <g opacity={1 - fade(t, E(8) - 0.2, E(8))}>
        <Txt x={540} y={360} s={140} fill="#ffcc33" stroke="#000" sw={16} o={fade(t, 0, 0.25)}>MARCH 1815</Txt>
        <Txt x={540} y={470} s={66} fill="#fff" stroke="#000" sw={12} o={fade(t, E(2) - 0.1, E(2) + 0.2)}>A ROAD IN THE FRENCH ALPS</Txt>
      </g>
      <Badge x={540} y={420} k={pop(t, E(17)) * (1 - fade(t, E(20) - 0.2, E(20)))} text="STOP ONE MAN" s={64} />
      <Bubble x={420} y={420} k={pop(t, E(30)) * (1 - fade(t, E(39) - 0.1, E(39)))} text="KILL YOUR EMPEROR…" s={58} dir={-1} />
      <Bubble x={420} y={420} k={pop(t, E(39))} text="HERE I AM!" s={76} dir={-1} />
      <Vignette o={0.5} />
      <Paper t={t} />
    </Stage>
  );
};

// S1 «How did an exile end up facing his own army?» — his face on the left, the levelled barrels on the right.
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#1a1414" />
      <g transform={`translate(${lerp(t, a, a + 0.5, -200, 0)} 0)`}>
        <rect x={0} y={500} width={560} height={820} fill="#8a9ab0" />
        <Crop x={0} y={500} w={560} h={820}><Napoleon variant="campaign" mood="stern" blink={blinkAt(t)} look={0.6} /></Crop>
      </g>
      <g transform={`translate(${lerp(t, a + 0.2, a + 0.7, 300, 0)} 0)`}>
        <rect x={560} y={500} width={520} height={820} fill="#3a3a44" />
        {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${1000 + (i % 2) * 60} ${600 + i * 150}) scale(1.4)`}><Gun /></g>)}
      </g>
      <path d="M 560 500 V 1320" stroke="#ffcc33" strokeWidth={10} />
      <Badge x={280} y={420} k={pop(t, E(45))} text="AN EXILE" s={60} bg="#1f3a8a" />
      <Badge x={800} y={1400} k={pop(t, E(49))} text="HIS OWN ARMY" s={56} />
      <Txt x={540} y={350} s={150} fill="#ffcc33" stroke="#000" sw={16} o={fade(t, E(51) - 0.1, E(51) + 0.15)}>?</Txt>
      <Vignette o={0.5} />
    </Stage>
  );
};

// S2 «His name is Napoleon Bonaparte — born in 1769 on Corsica, an island France had taken over just a year earlier.»
// — the portrait and the name; then the map of Europe zooms in on Corsica, France lights up blue.
const S2: React.FC = () => {
  const t = useT();
  const a = cl(2), m = E(57);
  const [cx, cy] = euXY(9.0, 42.1);
  const z = lerp(t, m, m + 1.4, 1, 3.2);
  return (
    <Stage>
      <g opacity={fade(t, m - 0.3, m)}>
        <Cam z={z} cx={cx} cy={cy + 600}>
          <g transform="translate(0 600)">
            <EuropeMap hi={{ france: t > E(64) ? "#8aa8e0" : "#e6d8b4" }} />
            <MapPin x={cx} y={cy} k={pop(t, E(61)) / Math.max(1, z * 0.6)} label="CORSICA" side="right" color="#c4161c" />
          </g>
        </Cam>
        <Badge x={540} y={1300} k={pop(t, E(64))} text="FRENCH SINCE 1768" s={56} bg="#1f3a8a" />
        <YearCard x={540} y={420} k={pop(t, E(59))} text="BORN 1769" s={0.8} dark />
      </g>
      <g opacity={1 - fade(t, m - 0.3, m)}>
        <Sky top="#3a2a20" bot="#6a4a30" id="s2bg" />
        <Framed x={540} y={860} w={420} k={pop(t, a + 0.05, 0.4)}><Napoleon variant="campaign" hat={false} blink={blinkAt(t)} /></Framed>
        <NameCard x={540} y={1330} k={pop(t, E(55))} name="NAPOLEON BONAPARTE" />
      </g>
      <Vignette o={0.35} />
      <Paper t={t} />
    </Stage>
  );
};

// S3 «At military school, the boys mocked his accent. He buried himself in books… and in cannons.» — Brienne: two
// classmates point and laugh at the thin Corsican boy; then they're gone and the books pile up; a cannon is chalked
// on the board with its firing arc.
const S3: React.FC = () => {
  const t = useT();
  const b = E(80);
  const mock = 1 - fade(t, b - 0.2, b + 0.1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#d8c8a4" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 96} 0 V 1450`} stroke="#c8b48e" strokeWidth={8} />)}
      <rect x={0} y={1180} width={W} height={20} fill="#8a6a40" />
      <Blackboard x={170} y={330} w={740} h={420} easel={false}>
        <text x={370} y={80} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={46} fill="#f4f2ea" opacity={0.85}>École de Brienne</text>
        {t > E(86) - 0.2 && <g opacity={fade(t, E(86) - 0.2, E(86) + 0.2)}>
          <g transform="translate(150 360) scale(0.55)"><g opacity={0.9}><Cannon x={0} y={0} s={1} /></g></g>
          <path d={`M 300 270 Q 470 ${80} ${300 + 380 * lin(t, E(86), E(87) + 0.4, 0, 1)} ${270 - 10 * lin(t, E(86), E(87) + 0.4, 0, 1)}`} stroke="#f4f2ea" strokeWidth={5} strokeDasharray="14 10" fill="none" />
        </g>}
      </Blackboard>
      <rect x={0} y={1200} width={W} height={800} fill="#9a7a52" />
      <Desk x={420} y={GROUND - 60} s={1.3} books={Math.round(lin(t, E(81), E(84) + 0.2, 0, 7))} />
      <At x={420} y={GROUND} h={600}><Napoleon variant="cadet" mood={t > b ? "stern" : "neutral"} blink={blinkAt(t)} look={t < b ? 0.7 : 0} /></At>
      <g opacity={mock} transform={`translate(${(1 - mock) * 200} 0)`}>
        <At x={790} y={GROUND} h={560}><Classmate seed={0} mood="smile" wave={0.45} talk={talkAt(t)} blink={blinkAt(t, 1)} look={-0.8} /></At>
        <At x={980} y={GROUND} h={540}><Classmate seed={1} mood="smile" talk={talkAt(t + 0.4)} blink={blinkAt(t, 2)} look={-0.8} /></At>
        <Txt x={840} y={880} s={70} fill="#fff" stroke="#000" sw={10} o={t > E(77) && Math.floor(t * 4) % 2 ? 1 : 0.0}>HA HA!</Txt>
        <Badge x={540} y={230} k={pop(t, E(77))} text="MOCKED FOR HIS ACCENT" s={52} />
      </g>
      <Vignette o={0.35} />
      <Paper t={t} />
    </Stage>
  );
};

// S4 «At twenty-four, he drove the British out of Toulon — and became a general.» — dusk over the harbour; his guns on
// the heights fire, the British ships burn; a general's badge.
const S4: React.FC = () => {
  const t = useT();
  const a = cl(4);
  const fires = [E(91) - 0.1, E(93), E(95)];
  return (
    <Stage>
      <Sky top="#2a2040" bot="#e8885a" id="s4S" />
      <Sea y={1040} t={t} c="#3a3a5a" c2="#6a5a7a" />
      <SailShip x={720} y={1130} s={0.55} t={t} burning={lin(t, E(93), E(96), 0, 1)} />
      <SailShip x={980} y={1080} s={0.42} t={t + 1} burning={lin(t, E(95), E(98), 0, 0.8)} />
      {t > E(94) && <Smoke x={720} y={1000} t={t} s={0.6} />}
      {/* the heights above the harbour */}
      <path d="M -100 1150 Q 200 1080 520 1200 L 560 2000 L -100 2000 Z" fill="#4a3a2a" stroke={INK} strokeWidth={5} />
      <Cannon x={300} y={1220} s={0.7} fire={fires.map((f) => lin(t, f, f + 0.5, 0, 1)).find((k) => k > 0 && k < 1) ?? 0} />
      {fires.map((f, i) => <CannonSmoke key={i} x={500} y={1080} k={lin(t, f, f + 1.2, 0, 1)} s={0.6} />)}
      <At x={150} y={1300} h={600}><Napoleon variant="general" mood="stern" wave={lerp(t, a, a + 0.4, 0, 0.55)} blink={blinkAt(t)} look={0.6} /></At>
      <Badge x={540} y={280} k={pop(t, a + 0.05)} text="TOULON, 1793" s={56} bg="#1f3a8a" />
      <Counter x={540} y={460} k={pop(t, E(89)) * (1 - fade(t, E(98) - 0.2, E(98)))} value="AGE 24" />
      <Counter x={540} y={460} k={pop(t, E(98))} value="★ GENERAL" />
      <Vignette o={0.45} />
      <Paper t={t} />
    </Stage>
  );
};

// S5 «Two years later, a royalist mob marched on Paris. He answered with cannon fire in the streets.» — Paris, 1795:
// royalists with clubs and the white flag march in; his cannon fires down the street and they scatter.
const S5: React.FC = () => {
  const t = useT();
  const boom = E(113);
  const flee = lin(t, boom + 0.2, boom + 1.4, 0, 1);
  const k = shake(t, boom, 0.5, 18);
  return (
    <Stage>
      <g transform={`translate(${k} 0)`}>
        <Sky top="#8aa0b8" bot="#e8e0d0" id="s5S" />
        <ParisRow y={1250} />
        <Cobbles y={1250} />
        {[0, 1, 2, 3].map((i) => (
          <Walker key={i} t={t} t0={E(104)} t1={E(109) + 0.4} x0={1250 + i * 120} x1={640 + i * 120} y0={GROUND - (i % 2) * 20} h={500} seed={i}>
            <Royalist seed={i} mood={flee > 0 ? "scared" : "stern"} club={i % 2 === 0} />
          </Walker>
        ))}
        {flee > 0 && <rect x={0} y={0} width={0} height={0} />}
        <g transform={`translate(${flee * 700} 0)`} opacity={1 - flee * 0.6}>
          <g transform={`translate(${lin(t, E(104), E(109) + 0.4, 1350, 760)} ${GROUND - 330})`}><RoyalFlag w={170} t={t} /></g>
        </g>
        <Cannon x={240} y={GROUND} s={0.75} fire={lin(t, boom, boom + 0.5, 0, 1)} />
        <CannonSmoke x={520} y={GROUND - 120} k={lin(t, boom, boom + 1.4, 0, 1)} s={0.8} />
        <At x={110} y={GROUND} h={560}><Napoleon variant="general" mood="stern" blink={blinkAt(t)} wave={t > E(110) ? 0.5 : 0} look={0.6} /></At>
      </g>
      <Flash t={t} at={boom} d={0.2} color="#fff4c8" />
      <YearCard x={540} y={330} k={pop(t, cl(5) + 0.05) * (1 - fade(t, E(110) - 0.2, E(110)))} text="PARIS, 1795" s={0.8} dark />
      <Badge x={540} y={330} k={pop(t, boom)} text="CANNON IN THE STREETS" s={52} />
      <Vignette o={0.4} />
      <Paper t={t} />
    </Stage>
  );
};

// S6 «In 1799, he seized power in a coup. He was thirty.» — Saint-Cloud: grenadiers clear the hall; COUP stamped;
// "First Consul, age 30".
const S6: React.FC = () => {
  const t = useT();
  const a = cl(6);
  return (
    <Stage>
      <Sky top="#e8dcc0" bot="#c8b48a" id="s6S" />
      {/* a classical colonnade */}
      <rect x={-20} y={420} width={1120} height={80} fill="#e8e0cc" stroke={INK} strokeWidth={5} />
      <path d="M -20 420 L 540 260 L 1100 420 Z" fill="#efe8d6" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 7 }, (_, i) => <g key={i}><rect x={40 + i * 160} y={500} width={60} height={760} fill="#efe8d6" stroke={INK} strokeWidth={4} />{[0, 1, 2].map((k) => <path key={k} d={`M ${52 + i * 160 + k * 18} 510 V 1250`} stroke="#c8c0aa" strokeWidth={3} />)}</g>)}
      <rect x={-20} y={1260} width={1120} height={800} fill="#b8aa8a" />
      {[0, 1, 2, 3].map((i) => (
        <Walker key={i} t={t} t0={a} t1={E(121) + 0.3} x0={i < 2 ? -150 - i * 120 : 1230 + (i - 2) * 120} x1={i < 2 ? 130 + i * 140 : 950 - (i - 2) * 140} h={540} seed={i}>
          <Soldier kind="guard" seed={i + 4} blink={blinkAt(t, i)} />
        </Walker>
      ))}
      <At x={540} y={GROUND} h={640}><Napoleon variant="general" mood="stern" blink={blinkAt(t)} wave={t > E(126) ? 0.3 : 0} /></At>
      <YearCard x={540} y={330} k={pop(t, E(119))} text="1799" dark />
      <Stamp x={540} y={700} k={lin(t, E(125), E(125) + 0.25, 0, 1)} text="COUP" s={150} />
      <Counter x={540} y={1360} k={pop(t, E(128) - 0.1)} value="AGE 30" label="FIRST CONSUL" s={0.8} />
      <Vignette o={0.35} />
      <Paper t={t} />
    </Stage>
  );
};

// S7 «In 1804, the Pope came to crown him… but Napoleon took the crown and put it on his own head.» — Notre-Dame:
// the Pope holds the crown; Napoleon takes it and crowns himself.
const S7: React.FC = () => {
  const t = useT();
  const take = E(139), put = E(143);
  const H7 = 700, nx = 340, px = 780;
  const headY = GROUND - H7 * 0.965 + 110 * (H7 / 800);
  const k1 = lerp(t, take, take + 0.6, 0, 1), k2 = lerp(t, put, E(148), 0, 1);
  const cx = px - 110 + (nx - (px - 110)) * k1, cy = 980 + (headY - 70 - 980) * k1 - Math.sin(k1 * Math.PI) * 160;
  return (
    <Stage>
      <Cam z={lerp(t, cl(7), E(148), 1, 1.08)} cy={1000}>
        <Cathedral t={t} glow={k2} />
        <At x={px} y={GROUND} h={600}><Pope mood={t > take ? "scared" : "neutral"} blink={blinkAt(t, 3)} wave={t < take ? 0.42 : 0} look={-0.6} /></At>
        <At x={nx} y={GROUND} h={H7}><Napoleon variant="emperor" mood="stern" blink={blinkAt(t)} wave={t > take - 0.3 && t < E(148) ? 0.85 - 0.3 * k2 : 0} look={0.4 * (1 - k1)} /></At>
        <Crown x={cx} y={cy + (headY - 70 - cy) * k2 * 0} s={0.85} glint={k2} />
      </Cam>
      <YearCard x={540} y={320} k={pop(t, E(130)) * (1 - fade(t, E(143) - 0.2, E(143)))} text="NOTRE-DAME, 1804" s={0.7} dark />
      <Badge x={540} y={320} k={pop(t, E(146))} text="HE CROWNED HIMSELF" s={58} bg="#1f3a8a" />
      <Vignette o={0.45} />
      <Paper t={t} />
    </Stage>
  );
};

// S8 «He gave France a new code of laws. But he also brought back slavery in its colonies.» — the Civil Code in a burst
// of light; then the frame darkens and shackles snap shut.
const S8: React.FC = () => {
  const t = useT();
  const b = E(157);
  const dark = fade(t, b - 0.2, b + 0.3);
  return (
    <Stage>
      <rect width={W} height={H} fill="#e8dcc0" />
      <g opacity={1 - dark}>
        <g transform={`translate(540 860) rotate(${t * 8})`} opacity={0.35}>{Array.from({ length: 16 }, (_, i) => <path key={i} d="M 0 0 L -50 -900 L 50 -900 Z" fill="#ffcc33" transform={`rotate(${i * 22.5})`} />)}</g>
        <CodeBook x={540} y={860} s={1.2 * pop(t, E(150) - 0.1, 0.45)} rot={-3} />
        <Badge x={540} y={1340} k={pop(t, E(154))} text="THE CIVIL CODE" s={60} bg="#1f3a8a" />
      </g>
      <g opacity={dark}>
        <rect width={W} height={H} fill="#1e1212" />
        <rect width={W} height={H} fill="#6a1010" opacity={0.25} />
        <Shackles x={540} y={880} s={1.2} close={lin(t, E(161), E(162) + 0.2, 0, 1)} />
        <Flash t={t} at={E(162) + 0.15} d={0.15} color="#ff4a3a" />
        <Badge x={540} y={1300} k={pop(t, E(162))} text="SLAVERY RESTORED · 1802" s={54} />
      </g>
      <Vignette o={0.45} />
      <Paper t={t} />
    </Stage>
  );
};

// S9 «His armies swept across Europe — and millions died in his wars.» — the Empire spreads over the map in French
// blue, arrows out of Paris; then grave crosses fill the bottom of the frame.
const EMPIRE: [string, number][] = [["france", 0], ["belgium", 0.1], ["netherlands", 0.2], ["italy", 0.3], ["switzerland", 0.35], ["germany", 0.45], ["spain", 0.55], ["austria", 0.65], ["poland", 0.75], ["croatia", 0.8], ["slovenia", 0.82], ["czech", 0.7], ["portugal", 0.6], ["denmark", 0.5]];
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9), d = E(172);
  const k = lin(t, E(167), E(170) + 0.3, 0, 1);
  const hi: Record<string, string> = {};
  EMPIRE.forEach(([c, at]) => { if (k >= at) hi[c] = c === "france" ? "#5a7ac8" : "#8aa8e0"; });
  const P = CITY.paris;
  const tgt: [number, number][] = [euXY(-3.7, 40.4), euXY(16.4, 48.2), euXY(13.4, 52.5), euXY(12.5, 41.9), euXY(21.0, 52.2)];
  return (
    <Stage>
      <rect width={W} height={H} fill="#9cc0c8" />
      <Cam z={lerp(t, a, E(176), 1.15, 1.25)} cx={420} cy={950}>
        <g transform="translate(0 560)">
          <EuropeMap hi={hi} />
          {tgt.map((p, i) => <MapArrow key={i} pts={[P, p]} k={lin(t, E(168) + i * 0.15, E(170) + i * 0.15, 0, 1)} color="#1f3a8a" w={9} />)}
        </g>
      </Cam>
      <Badge x={540} y={330} k={pop(t, E(167))} text="THE FRENCH EMPIRE" s={60} bg="#1f3a8a" />
      <g opacity={fade(t, d - 0.2, d + 0.2)}>
        <rect x={0} y={1150} width={W} height={800} fill="#2a2420" opacity={0.85} />
        {Array.from({ length: 24 }, (_, i) => <g key={i} opacity={fade(t, d + i * 0.03, d + i * 0.03 + 0.2)}><Cross x={40 + (i % 8) * 140 + (Math.floor(i / 8) % 2) * 70} y={1260 + Math.floor(i / 8) * 90} s={0.7 + Math.floor(i / 8) * 0.15} /></g>)}
        <Counter x={540} y={1000} k={pop(t, d)} value="MILLIONS DEAD" s={0.85} fg="#ff5a3a" />
      </g>
      <Vignette o={0.4} />
      <Paper t={t} />
    </Stage>
  );
};

// S10 «In 1812, he invaded Russia with about six hundred thousand men. Most never came back.» — the arrow to Moscow and
// the count; then the frozen retreat through the snow.
const S10: React.FC = () => {
  const t = useT();
  const b = E(188);
  const p2 = fade(t, b - 0.25, b + 0.15);
  const n = Math.round(lin(t, E(183), E(186) + 0.3, 0, 600000) / 1000) * 1000;
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <rect width={W} height={H} fill="#9cc0c8" />
          <Cam z={1.35} cx={560} cy={900}>
            <g transform="translate(0 560)">
              <EuropeMap hi={{ france: "#5a7ac8", russia: "#d8c0b0" }} cold={lin(t, E(181), b, 0, 0.8)} />
              <MapArrow pts={[CITY.paris, euXY(13.4, 52.5), euXY(23.9, 54.9), CITY.moscow]} k={lin(t, E(180), E(182) + 0.4, 0, 1)} color="#1f3a8a" w={12} />
              <MapPin x={CITY.moscow[0]} y={CITY.moscow[1]} k={pop(t, E(181))} label="MOSCOW" side="up" s={1.1} />
            </g>
          </Cam>
          <YearCard x={540} y={330} k={pop(t, E(178))} text="1812" dark />
          <Counter x={540} y={1320} k={pop(t, E(183))} value={n.toLocaleString("en-US")} label="MEN" />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <Sky top="#6a7280" bot="#c8ccd4" id="s10S" />
          <path d="M -100 1150 Q 300 1080 600 1130 T 1200 1100 V 2000 H -100 Z" fill="#e8ecf0" />
          {[0, 1, 2].map((i) => (
            <Walker key={i} t={t} t0={b} t1={b + 4} x0={1000 - i * 260} x1={760 - i * 260} y0={GROUND - (i === 1 ? 40 : 0)} h={560 - i * 30} seed={i}>
              <Soldier kind="ragged" seed={i + 3} blink={blinkAt(t, i)} />
            </Walker>
          ))}
          {Array.from({ length: 6 }, (_, i) => <g key={i} opacity={fade(t, E(189) + i * 0.08, E(189) + i * 0.08 + 0.3)}><Cross x={120 + i * 170} y={1620 - (i % 2) * 40} s={0.6} color="#d8d8dc" /></g>)}
          <Snow t={t} n={140} wind={1.4} />
          <Badge x={540} y={330} k={pop(t, E(189))} text="MOST NEVER CAME BACK" s={56} />
        </g>
      )}
      <Vignette o={0.45} />
      <Paper t={t} />
    </Stage>
  );
};

// S11 «Two years later, his enemies took Paris. He lost his throne… and was exiled to the tiny island of Elba.» —
// Prussian and British soldiers march past Paris; the empty throne, the crown falls; then a tiny island, a tiny man.
const S11: React.FC = () => {
  const t = useT();
  const a = cl(11), b = E(199), c = E(204);
  const pA = 1 - fade(t, b - 0.2, b), pC = fade(t, c - 0.2, c + 0.1);
  return (
    <Stage>
      {pA > 0 && (
        <g opacity={pA}>
          <Sky top="#7a8aa0" bot="#dcd4c4" id="s11S" />
          <ParisRow y={1250} />
          <Cobbles y={1250} />
          {[0, 1, 2, 3].map((i) => (
            <Walker key={i} t={t} t0={a} t1={b} x0={-200 - i * 170} x1={500 - i * 170 + 400} h={520} seed={i}>
              {i % 2 ? <Redcoat seed={i} /> : <Prussian seed={i} />}
            </Walker>
          ))}
          <YearCard x={540} y={330} k={pop(t, a + 0.05)} text="1814" dark />
          <Badge x={540} y={480} k={pop(t, E(197))} text="PARIS FALLS" s={60} />
        </g>
      )}
      {pA < 1 && pC < 1 && (
        <g opacity={(1 - pA) * (1 - pC)}>
          <rect width={W} height={H} fill="#2a2228" />
          <ellipse cx={540} cy={1460} rx={460} ry={60} fill="#000" opacity={0.3} />
          <Throne x={540} y={1460} s={1.3} />
          <Crown x={540 + lin(t, E(200), E(202), 0, 160)} y={lerp(t, E(200), E(202), 640, 1440)} s={0.9} rot={lin(t, E(200), E(202), 0, 70)} />
          <Badge x={540} y={330} k={pop(t, E(200))} text="THRONE LOST" s={60} />
        </g>
      )}
      {pC > 0 && (
        <g opacity={pC}>
          <Sky top="#9ac0e0" bot="#e8f0f0" id="s11E" />
          <Sea y={1000} t={t} />
          <Cam z={lerp(t, c, E(211) + 0.3, 1.4, 1)} cx={540} cy={1180}>
            <ellipse cx={540} cy={1230} rx={260} ry={70} fill="#d8c48a" stroke={INK} strokeWidth={5} />
            <path d="M 360 1220 Q 450 1130 560 1170 Q 640 1120 720 1210 Z" fill="#6a8a4a" stroke={INK} strokeWidth={4} />
            <At x={560} y={1240} h={190}><Napoleon variant="campaign" hat={false} mood="stern" blink={blinkAt(t)} /></At>
          </Cam>
          <Badge x={540} y={330} k={pop(t, E(209))} text="EXILED: ELBA" s={64} bg="#1f3a8a" />
        </g>
      )}
      <Vignette o={0.4} />
      <Paper t={t} />
    </Stage>
  );
};

// S12 «Ten months later, he escaped — with about a thousand men.» — night: the brig slips away under the moon.
const S12: React.FC = () => {
  const t = useT();
  const a = cl(12);
  return (
    <Stage>
      <Sky top="#04060e" bot="#1e2a44" id="s12S" />
      <Stars n={70} />
      <circle cx={820} cy={420} r={70} fill="#f4efe0" />
      <circle cx={820} cy={420} r={150} fill="#f4efe0" opacity={0.08} />
      <Sea y={1050} t={t} night />
      <path d="M -100 1050 Q 100 990 260 1040 L 260 1060 L -100 1060 Z" fill="#141a24" />
      <Brig x={lerp(t, a, E(221) + 0.5, 260, 760)} y={1160} s={0.75} t={t} />
      <path d={`M 820 1060 L 760 1500 L 880 1500 Z`} fill="#f4efe0" opacity={0.08} />
      <Badge x={540} y={330} k={pop(t, E(216))} text="ESCAPE!" s={80} />
      <Counter x={540} y={1340} k={pop(t, E(219))} value="~1,000 MEN" s={0.85} />
      <Vignette o={0.5} />
      <Paper t={t} />
    </Stage>
  );
};

// S13 «And on that road in the Alps, the soldiers sent to stop him… shouted "Long live the Emperor!" — and joined him.»
// — back on the road at Laffrey: the barrels go up, shakos on bayonets; the tricolour; they run to him.
const S13: React.FC = () => {
  const t = useT();
  const sh = E(235), j = E(240);
  const aim = 1 - lin(t, sh - 0.2, sh + 0.3, 0, 1);
  const cheer = fade(t, sh, sh + 0.4);
  return (
    <Stage>
      <Cam z={lerp(t, cl(13), j + 1, 1.12, 1.0)} cx={540} cy={1150}>
        <Alps t={t} />
        <g opacity={fade(t, E(237), E(238) + 0.3)} transform={`translate(240 ${GROUND - 900})`}><Tricolore w={260} t={t} eagle /></g>
        <Regiment t={t} aim={aim} cheer={cheer} dx={lin(t, j, j + 1.2, 0, -220)} />
        <At x={250} y={GROUND} h={640}><Napoleon variant="campaign" mood={cheer > 0.5 ? "smile" : "stern"} blink={blinkAt(t)} wave={0.22 + cheer * 0.3} /></At>
      </Cam>
      <Bubble x={760} y={420} k={pop(t, E(236))} text="LONG LIVE THE EMPEROR!" s={52} dir={1} />
      <Badge x={540} y={260} k={pop(t, j)} text="THEY JOINED HIM" s={58} bg="#1f3a8a" />
      <Vignette o={0.45} />
      <Paper t={t} />
    </Stage>
  );
};

// S14 «The king fled, and Napoleon marched into Paris without firing a shot.» — Louis XVIII hurries away under the white
// flag; then the tricolour over Paris and soldiers cheering as Napoleon marches in.
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14), b = E(246);
  const p2 = fade(t, b - 0.2, b + 0.1);
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <Sky top="#0a0e1c" bot="#2a3050" id="s14N" />
          <Stars n={40} />
          <ParisRow y={1250} night />
          <Cobbles y={1250} dark />
          <Walker t={t} t0={a} t1={b + 0.3} x0={480} x1={1180} h={560}><KingLouis mood="scared" blink={blinkAt(t)} /></Walker>
          <g transform={`translate(${lin(t, a, b + 0.3, 340, 1040)} ${GROUND - 560}) rotate(-20)`}><RoyalFlag w={150} t={t} /></g>
          <Badge x={540} y={330} k={pop(t, E(244))} text="THE KING FLED" s={60} />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <Sky top="#7ab0e0" bot="#f0ece0" id="s14D" />
          <ParisRow y={1250} />
          <Cobbles y={1250} />
          <g transform={`translate(390 ${GROUND - 1050})`}><Tricolore w={300} t={t} eagle /></g>
          {[0, 1].map((i) => <At key={i} x={i ? 960 : 120} y={GROUND} h={520} flip={i === 1}><Soldier seed={i + 1} mood="smile" wave={0.7 + 0.2 * Math.sin(t * 8 + i)} talk={talkAt(t + i)} musket={false} /></At>)}
          <Walker t={t} t0={b} t1={E(254) + 0.4} x0={540} x1={540} y0={GROUND + 120} y1={GROUND} h={640}><Napoleon variant="campaign" mood="smile" blink={blinkAt(t)} /></Walker>
          <Badge x={540} y={330} k={pop(t, E(251))} text="NOT A SINGLE SHOT" s={60} bg="#1f3a8a" />
        </g>
      )}
      <Vignette o={0.4} />
      <Paper t={t} />
    </Stage>
  );
};

// S15 «It lasted a hundred days. At Waterloo, the British and the Prussians crushed him.» — a day counter to 100; then
// Waterloo: redcoats from the left, Prussians from the right, guns firing; he falls back.
const S15: React.FC = () => {
  const t = useT();
  const a = cl(15), b = E(260), cr = E(267);
  const p2 = fade(t, b - 0.2, b + 0.1);
  const close = lin(t, E(262), cr + 0.3, 0, 1);
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <rect width={W} height={H} fill="#1a1414" />
          <Counter x={540} y={880} k={pop(t, a + 0.05)} value={`DAY ${Math.max(1, Math.round(lin(t, a + 0.1, E(259) + 0.3, 1, 100)))}`} s={1.3} />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2} transform={`translate(${shake(t, cr, 0.6, 18)} 0)`}>
          <Sky top="#6a7080" bot="#d8d0b8" id="s15S" />
          <path d="M -100 1100 Q 300 1040 600 1090 T 1200 1060 V 2000 H -100 Z" fill="#6a8a4a" />
          {t > b && <Smoke x={200} y={1100} t={t} s={0.7} color="#d8d4cc" o={0.6} />}
          {t > b && <Smoke x={860} y={1080} t={t + 2} s={0.7} color="#d8d4cc" o={0.6} />}
          {[0, 1, 2].map((i) => <At key={`r${i}`} x={-120 + i * 110 + close * 230} y={GROUND - i * 26} h={500}><Redcoat seed={i} blink={blinkAt(t, i)} /></At>)}
          {[0, 1, 2].map((i) => <At key={`p${i}`} x={1200 - i * 110 - close * 230} y={GROUND - i * 26} h={500} flip><Prussian seed={i} blink={blinkAt(t, i + 3)} /></At>)}
          <At x={540} y={GROUND + lin(t, cr, cr + 0.6, 0, 60)} h={620} rot={lin(t, cr, cr + 0.5, 0, -8)}><Napoleon variant="campaign" mood={t > cr ? "scared" : "stern"} blink={blinkAt(t)} /></At>
          <Fireball x={330} y={1150} k={lin(t, E(263), E(263) + 0.9, 0, 1)} s={0.8} />
          <Fireball x={760} y={1120} k={lin(t, E(266), E(266) + 0.9, 0, 1)} s={0.8} />
          <Fireball x={540} y={1060} k={lin(t, cr, cr + 0.9, 0, 1)} s={1.1} />
          <Badge x={540} y={330} k={pop(t, E(261))} text="WATERLOO · 1815" s={62} />
        </g>
      )}
      <Flash t={t} at={cr} d={0.2} />
      <Vignette o={0.45} />
      <Paper t={t} />
    </Stage>
  );
};

// S16 «This time, they sent him to Saint Helena — a rock in the middle of the Atlantic. He died there at fifty-one.» —
// the lonely rock in the ocean; then the old man on the cliff at sunset, looking out to sea.
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16), b = E(285);
  const p2 = fade(t, b - 0.25, b + 0.1);
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <Sky top="#7a8aa0" bot="#d8dce0" id="s16S" />
          <Clouds t={t} y={420} o={0.6} speed={8} />
          <Sea y={1100} t={t} c="#2a5a7a" c2="#4a7a98" />
          <Cam z={lerp(t, a, b, 0.7, 1.2)} cx={600} cy={1100}>
            <RockIsland x={600} y={1110} s={1} />
          </Cam>
          <Badge x={540} y={330} k={pop(t, E(275))} text="SAINT HELENA" s={64} bg="#1f3a8a" />
          <Counter x={540} y={1340} k={pop(t, E(281))} value="~1,900 KM" label="FROM AFRICA" s={0.8} />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <Sky top="#3a2a4a" bot="#f0a060" id="s16D" />
          <circle cx={760} cy={1000} r={110} fill="#ffd890" opacity={0.9} />
          <Sea y={1060} t={t} c="#5a4a6a" c2="#8a6a7a" />
          <path d="M -100 1200 L 520 1250 L 600 2000 L -100 2000 Z" fill="#3a2e2a" stroke={INK} strokeWidth={5} />
          <At x={300} y={1260} h={560}><Napoleon variant="exile" mood="neutral" blink={blinkAt(t)} look={0.8} /></At>
          <YearCard x={540} y={330} k={pop(t, E(286))} text="1821" dark />
          <Counter x={540} y={1400} k={pop(t, E(289))} value="AGE 51" s={0.8} />
        </g>
      )}
      <Vignette o={0.5} />
      <Paper t={t} />
    </Stage>
  );
};

// S17 «And no — he wasn't short. He was about average height for his time.» — a height chart: Napoleon ~169 cm next to an
// average Frenchman of his day ~165 cm; "MYTH" stamped.
const CM = 6, top = (cm: number) => GROUND - cm * CM;
const S17: React.FC = () => {
  const t = useT();
  const a = cl(17);
  const nH = (169 * CM) / 0.84, sH = (165 * CM) / 0.84;
  return (
    <Stage>
      <rect width={W} height={H} fill="#d8ccb4" />
      <HeightChart x={190} y={top(140)} h={(190 - 140) * CM} from={140} to={190} />
      <rect x={0} y={GROUND} width={W} height={600} fill="#8a7a62" />
      <At x={400} y={GROUND} h={nH}><Napoleon variant="campaign" hat={false} mood="smile" blink={blinkAt(t)} /></At>
      <At x={760} y={GROUND} h={sH}><Soldier seed={1} musket={false} shako={false} mood="neutral" blink={blinkAt(t, 2)} /></At>
      <path d={`M 200 ${top(169)} H 600`} stroke="#c4161c" strokeWidth={6} strokeDasharray="16 10" opacity={fade(t, E(297), E(297) + 0.3)} />
      <path d={`M 560 ${top(165)} H 960`} stroke="#1f3a8a" strokeWidth={6} strokeDasharray="16 10" opacity={fade(t, E(298), E(298) + 0.3)} />
      <Badge x={330} y={top(169) - 60} k={pop(t, E(297))} text="~169 CM" s={46} />
      <Badge x={790} y={top(165) - 60} k={pop(t, E(298))} text="AVERAGE ~165 CM" s={40} bg="#1f3a8a" />
      <Txt x={540} y={300} s={110} fill="#fff" stroke="#000" sw={14} o={fade(t, a, a + 0.2) * (1 - fade(t, E(297) - 0.2, E(297)))}>SHORT?</Txt>
      <Stamp x={540} y={290} k={lin(t, E(294), E(294) + 0.25, 0, 1) * (1 - fade(t, E(297) - 0.2, E(297)))} text="MYTH" s={110} />
      <Vignette o={0.3} />
      <Paper t={t} />
    </Stage>
  );
};

// ── SQ «Genius… or tyrant? Tell us what you think.» — the end question, spoken only (no text card): the frame splits;
// on the left the Emperor in the golden light of Notre-Dame, on the right the general in the smoke of the battlefield
// among the graves; the split line sways while the viewer is asked.
const SQ: React.FC = () => {
  const t = useT();
  const a = cutE(QSTART);
  const q2 = WORDS[QSTART + 1][0]; // "or"
  const mid = 540 + Math.sin((t - a) * 1.6) * 40 * fade(t, q2, q2 + 0.4);
  const inL = lerp(t, a, a + 0.5, -300, 0), inR = lerp(t, q2 - 0.1, q2 + 0.4, 300, 0);
  return (
    <Stage>
      <defs>
        <clipPath id="sqL"><path d={`M -10 -10 H ${mid + 80} L ${mid - 80} ${H + 10} H -10 Z`} /></clipPath>
        <clipPath id="sqR"><path d={`M ${mid + 80} -10 H ${W + 10} V ${H + 10} H ${mid - 80} Z`} /></clipPath>
      </defs>
      <g clipPath="url(#sqL)">
        <Sky top="#e8a840" bot="#f8ecd0" id="sqA" />
        <g transform={`translate(300 1000) rotate(${t * 6})`} opacity={0.3}>{Array.from({ length: 16 }, (_, i) => <path key={i} d="M 0 0 L -60 -1100 L 60 -1100 Z" fill="#fff4c0" transform={`rotate(${i * 22.5})`} />)}</g>
        <rect x={0} y={GROUND - 20} width={W} height={H} fill="#a8202a" />
        <g transform={`translate(${inL} 0)`}><At x={290} y={GROUND} h={760}><Napoleon variant="emperor" mood="smile" blink={blinkAt(t)} look={0.3} /></At></g>
      </g>
      <g clipPath="url(#sqR)">
        <Sky top="#1a1418" bot="#5a3a2a" id="sqB" />
        <Smoke x={760} y={1300} t={t} s={0.8} color="#4a4040" o={0.7} />
        <rect x={0} y={GROUND - 20} width={W} height={H} fill="#2a2420" />
        {[0, 1, 2, 3].map((i) => <Cross key={i} x={640 + i * 120} y={GROUND + 40 + (i % 2) * 30} s={0.6} color="#c8c4bc" />)}
        <g transform={`translate(${inR} 0)`}><At x={820} y={GROUND} h={720}><Napoleon variant="campaign" mood="stern" blink={blinkAt(t, 2)} look={-0.3} /></At></g>
      </g>
      <path d={`M ${mid + 80} -10 L ${mid - 80} ${H + 10}`} stroke="#ffcc33" strokeWidth={10} />
      <Vignette o={0.45} />
      <Paper t={t} />
    </Stage>
  );
};

const SCENE_LIST: React.FC[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17];
const STARTS = [...SCENE_LIST.map((_, k) => cl(k)), cutE(QSTART), NAP_END];
const SCENES: [number, number, React.FC][] = [...SCENE_LIST, SQ].map((C, k) => [STARTS[k], STARTS[k + 1], C]);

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
    if (w[0] >= NAP_END - 0.01) break;
    cur.push(w);
    if (/[,.:;?!…—"]$/.test(w[2]) || cur.length >= 3 || w[1] - cur[0][0] > 1.1) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, a: Math.max(0, c.a - 0.05), b: i + 1 < out.length ? Math.min(out[i + 1].a - 0.05, c.b + 1.2) : Math.min(NAP_END, c.b + 0.6) }));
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

export const NapoleonEN: React.FC<{ withAudio: boolean; noCaptions?: boolean }> = ({ withAudio, noCaptions }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    {!noCaptions && <Captions />}
    {withAudio && <Audio src={staticFile("vo-en-napoleon/napoleon-en-narration.mp3")} />}
  </AbsoluteFill>
);
export const NAP_AUDIO_LEN = AUDIO_LEN;
