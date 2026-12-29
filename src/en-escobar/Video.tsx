import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { ColombiaFlag, DEA, Escobar, Minister, Police, SearchBloc, Villager } from "./cast";
import { Airliner, BarCounter, Brick, BrickPhone, Capitol, CaribMap, Catedral, DollarStack, Handcuffs, Jacuzzi, Magazine, MoneyPile, Pitch, Rooftops, SlumHill, SmallPlane, Wanted } from "./props";
import { Block, Contract } from "../en-prigozhin/props";
import { Fireball, INK, Place, Smoke, WCDefs } from "../en-hitler/props";
import { AUDIO_LEN, WORDS } from "./words";

// English Escobar video (YouTube). A new video (no Persian version): hook on the debt offer, then his life from a
// Medellín thief to the rooftop of 2 December 1993. Narration: Christian (ElevenLabs), public/vo-en-escobar/. Word j
// starts at WORDS[j][0]; LINES[k] = first word of scene k. Inside a scene the shots change with hard cuts placed on word
// boundaries (cutE), each shot with its own slow camera move.
const W = 1080, H = 1920;
const FPS = 30;
const E = (j: number) => WORDS[j][0];
const cutE = (j: number) => (j === 0 ? 0 : Math.max(WORDS[j - 1][1] + 0.05, WORDS[j][0] - 0.03));
const LINES = [0, 24, 39, 56, 87, 103, 113, 141, 164, 185, 189];
const cl = (k: number) => cutE(LINES[k]);
// the picture stops 0.03 s before "Subscribe…" (found by its text); the YouTube ending card follows
const SUB = WORDS.findIndex((w) => w[2].startsWith("Subscribe"));
const QSTART = WORDS.findIndex((w) => w[2] === "A" && WORDS[WORDS.indexOf(w) + 1]?.[2] === "Robin");
const QOR = WORDS.findIndex((w, i) => i > QSTART && w[2] === "or");
export const ESC_END = WORDS[SUB][0] - 0.03;
export const ESC_FRAMES = Math.round(ESC_END * FPS);
const fr = (t: number) => Math.min(ESC_FRAMES, Math.round(t * FPS));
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
// shot k of a scene runs from cut[k] to cut[k+1]: a hard cut on a word boundary
const shotOf = (t: number, cuts: number[]) => cuts.reduce((k, c, i) => (t >= c ? i : k), 0);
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
// a cool documentary grade with a little grain
const Grain: React.FC<{ t: number; tint?: string; o?: number }> = ({ t, tint = "#2a3a4a", o = 0.07 }) => {
  const f = Math.floor(t * 12);
  return (
    <g pointerEvents="none">
      <rect width={W} height={H} fill={tint} opacity={o} />
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={(f * 211 + i * 523) % W} cy={(f * 97 + i * 311) % H} r={1.5 + ((f + i) % 3)} fill="#fff" opacity={0.12} />)}
    </g>
  );
};
// old-photo look for the flashbacks (1981–1990s)
const Sepia: React.FC<{ o?: number }> = ({ o = 0.22 }) => <rect width={W} height={H} fill="#a07840" opacity={o} style={{ mixBlendMode: "multiply" }} pointerEvents="none" />;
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
const YearCard: React.FC<{ x: number; y: number; k: number; text: string; s?: number }> = ({ x, y, k, text, s = 1 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <rect x={-text.length * 26 - 70} y={-80} width={text.length * 52 + 140} height={140} rx={10} fill="#111" stroke={INK} strokeWidth={6} />
    {["#fcd116", "#003893", "#ce1126"].map((c, i) => <rect key={c} x={-text.length * 26 - 70 + ((text.length * 52 + 140) * i) / 3} y={44} width={(text.length * 52 + 140) / 3} height={16} fill={c} />)}
    <Txt x={0} y={22} s={92} fill="#ffcc33">{text}</Txt>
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
    <rect x={-340} y={-90} width={680} height={label ? 230 : 160} rx={22} fill="#111" stroke={fg} strokeWidth={6} opacity={0.92} />
    <Txt x={0} y={30} s={100} fill={fg}>{value}</Txt>
    {label && <Txt x={0} y={110} s={48} fill="#fff">{label}</Txt>}
  </g>
) : null;
const Stamp: React.FC<{ x: number; y: number; k: number; text: string; s?: number; rot?: number; color?: string }> = ({ x, y, k, text, s = 90, rot = -12, color = "#d4161c" }) => {
  if (k <= 0) return null;
  const sc = 1 + (1 - Math.min(1, k)) * 1.5, w = text.length * s * 0.6 + 60;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`} opacity={Math.min(1, k * 1.5)}>
      <rect x={-w / 2} y={-s * 0.75} width={w} height={s * 1.5} rx={14} fill="#fff" opacity={0.15} />
      <rect x={-w / 2} y={-s * 0.75} width={w} height={s * 1.5} rx={14} fill="none" stroke={color} strokeWidth={10} />
      <text x={0} y={s * 0.34} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={s} letterSpacing={4} fill={color}>{text}</text>
    </g>
  );
};
const At: React.FC<{ x: number; y: number; h: number; flip?: boolean; rot?: number; opacity?: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, h, flip, rot, opacity, children }) => (
  <Place x={x} y={y} h={h} flip={flip} rot={rot} opacity={opacity}>{React.cloneElement(children, { height: h })}</Place>
);
const Crop: React.FC<{ x: number; y: number; w: number; h: number; top?: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, w, h, top = 46, children }) => {
  const vw = (480 * w) / h;
  return <svg x={x} y={y} width={w} height={h} viewBox={`${200 - vw / 2} ${top} ${vw} 480`}>{React.cloneElement(children, { height: 800 })}</svg>;
};
// a photo print (polaroid) with a portrait inside; sepia for the old ones
const Photo: React.FC<{ x: number; y: number; w: number; k?: number; rot?: number; bg?: string; label?: string; sepia?: boolean; children: React.ReactElement<{ height?: number }> }> = ({ x, y, w, k = 1, rot = 0, bg = "#b8b0a0", label, sepia, children }) => {
  if (k <= 0) return null;
  const h = w * 1.2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <rect x={-w / 2 - 26} y={-h / 2 - 26} width={w + 52} height={h + 130} fill="#000" opacity={0.3} transform="translate(10 12)" />
      <rect x={-w / 2 - 26} y={-h / 2 - 26} width={w + 52} height={h + 130} fill="#f4f1ea" stroke={INK} strokeWidth={4} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />
      <Crop x={-w / 2} y={-h / 2} w={w} h={h}>{children}</Crop>
      {sepia && <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#a07840" opacity={0.3} style={{ mixBlendMode: "multiply" }} />}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={INK} strokeWidth={3} />
      {label && <Txt x={0} y={h / 2 + 76} s={Math.min(48, w * 0.14)}>{label}</Txt>}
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

// ═══════════════════════════════════════
// S0 hook «He reportedly offered to pay off his country's entire foreign debt — about ten billion dollars. He wasn't a
// president. He was a drug lord.» — A: the boss behind a mountain of dollars, $10,000,000,000 on screen from frame 1;
// B: a presidential sash crossed out; C: the drug lord among bricks of cocaine, DRUG LORD stamped.
const S0: React.FC = () => {
  const t = useT();
  const cuts = [0, cutE(15), cutE(19)];
  const s = shotOf(t, cuts);
  const dollars = Math.round(lin(t, 0, E(12), 1, 10) * 1e9);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <Cam z={lerp(t, 0, cuts[1], 1.15, 1)} cx={540} cy={1100}>
            <rect width={W} height={H} fill="#2a2418" />
            <g opacity={0.25}>{Array.from({ length: 16 }, (_, i) => <path key={i} d="M 0 0 L -60 -1400 L 60 -1400 Z" fill="#ffe8a0" transform={`translate(540 1300) rotate(${i * 22.5 + t * 4})`} />)}</g>
            <At x={540} y={1100} h={780}><Escobar variant="boss" mood="smile" blink={blinkAt(t)} look={0.2} /></At>
            <MoneyPile x={540} y={1440} k={lin(t, 0, 2.4, 0.2, 1)} s={0.85} />
          </Cam>
          <Txt x={540} y={330} s={120} fill="#7ee07a" stroke="#000" sw={16}>{`$${dollars.toLocaleString("en-US")}`}</Txt>
          <Badge x={540} y={460} k={pop(t, E(7))} text="HIS COUNTRY'S DEBT" s={56} bg="#1f3a8a" />
          <Txt x={540} y={210} s={44} fill="#fff" stroke="#000" sw={8} o={fade(t, E(1), E(1) + 0.3)}>HE REPORTEDLY OFFERED…</Txt>
        </g>
      )}
      {s === 1 && (
        <g>
          <rect width={W} height={H} fill="#e8e2d4" />
          <g transform={`translate(540 860) scale(${pop(t, cuts[1], 0.35)})`}>
            <path d="M -300 -260 L 300 260" stroke="#fcd116" strokeWidth={90} />
            <path d="M -300 -260 L 300 260" stroke="#003893" strokeWidth={30} transform="translate(0 40)" />
            <path d="M -300 -260 L 300 260" stroke="#ce1126" strokeWidth={30} transform="translate(0 70)" />
            <Txt x={0} y={-330} s={110}>PRESIDENT?</Txt>
          </g>
          <path d="M 220 520 L 860 1200 M 860 520 L 220 1200" stroke="#c4161c" strokeWidth={40} strokeLinecap="round" opacity={fade(t, E(18), E(18) + 0.12)} />
        </g>
      )}
      {s === 2 && (
        <g transform={`translate(${shake(t, E(22), 0.3, 10)} 0)`}>
          <rect width={W} height={H} fill="#141214" />
          <Cam z={lerp(t, cuts[2], cuts[2] + 1.5, 1.2, 1.05)} cx={540} cy={900}>
            {Array.from({ length: 14 }, (_, i) => <Brick key={i} x={120 + (i % 7) * 140} y={1300 + Math.floor(i / 7) * 80} rot={(i * 13) % 20 - 10} />)}
            <At x={540} y={1300} h={1000}><Escobar variant="boss" mood="stern" blink={blinkAt(t)} /></At>
          </Cam>
          <Stamp x={540} y={420} k={lin(t, E(22), E(22) + 0.25, 0, 1)} text="DRUG LORD" s={120} />
        </g>
      )}
      <Vignette o={0.45} />
      <Grain t={t} tint="#4a3a1a" />
    </Stage>
  );
};

// S1 «Pablo Escobar grew up poor in Medellín, Colombia, and started out as a petty thief.» — A: the hillside comunas;
// the young Escobar, name card; B: a petty theft (a stolen car radio), PETTY THIEF.
const S1: React.FC = () => {
  const t = useT();
  const cuts = [cl(1), cutE(32)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      <Cam z={s === 0 ? lerp(t, cuts[0], cuts[1], 1.12, 1) : 1.18} cx={s === 0 ? 540 : 400} cy={1100}>
        <Sky top="#8ab4d8" bot="#f0e8d4" id="s1sky" />
        <Clouds t={t} y={260} o={0.7} speed={12} />
        <SlumHill y={1400} />
        <rect x={-100} y={1380} width={1300} height={700} fill="#8a7a62" />
        {s === 1 && <g transform="translate(760 1420)"><rect x={-180} y={-150} width={360} height={110} rx={30} fill="#c8402a" stroke={INK} strokeWidth={5} /><rect x={-120} y={-210} width={220} height={70} rx={16} fill="#c8402a" stroke={INK} strokeWidth={5} /><rect x={-100} y={-200} width={80} height={50} fill="#9ac0d8" stroke={INK} strokeWidth={3} /><circle cx={-110} cy={-30} r={34} fill="#2a2a2a" stroke={INK} strokeWidth={4} /><circle cx={110} cy={-30} r={34} fill="#2a2a2a" stroke={INK} strokeWidth={4} /></g>}
        <Walker t={t} t0={s === 1 ? cuts[1] : 99} t1={s === 1 ? E(38) + 0.4 : 100} x0={480} x1={160} h={640} seed={1} flip={s === 1}><Escobar variant="young" mood={s === 1 ? "smile" : "neutral"} blink={blinkAt(t)} look={s === 1 ? -0.6 : 0.3} wave={s === 1 ? 0.5 : 0} /></Walker>
        {s === 1 && <g transform={`translate(${lin(t, cuts[1], E(38) + 0.4, 480, 160) - 120} ${GROUND - 330})`}><rect x={-46} y={-22} width={92} height={44} rx={6} fill="#2a2a30" stroke={INK} strokeWidth={3} /><circle cx={-20} cy={0} r={10} fill="#8a8a90" /><rect x={4} y={-8} width={34} height={14} fill="#9ab88a" /></g>}
      </Cam>
      {s === 0 && <NameCard x={540} y={330} k={pop(t, E(24))} name="PABLO ESCOBAR" />}
      {s === 0 && <Badge x={540} y={480} k={pop(t, E(30))} text="MEDELLÍN, COLOMBIA" s={56} bg="#1f3a8a" />}
      {s === 1 && <Badge x={540} y={330} k={pop(t, E(37))} text="PETTY THIEF" s={70} />}
      <Vignette o={0.4} />
      <Grain t={t} tint="#4a3a1a" o={0.05} />
      <Sepia o={0.16} />
    </Stage>
  );
};

// S2 «By the 1980s, his cartel was flooding America with cocaine. Forbes listed him among the world's billionaires.» —
// A: the Caribbean map: small planes from Colombia to the USA; B: the rich-list magazine with his face.
const S2: React.FC = () => {
  const t = useT();
  const cuts = [cl(2), cutE(49)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <Cam z={lerp(t, cuts[0], cuts[1], 1.0, 0.9)} cx={600} cy={1000} dy={-40}>
            <CaribMap hiCol={t > E(43) ? "#f2c870" : "#f2e2a8"} hiUsa={t > E(46) ? "#f0b0a0" : "#e6d8b4"} />
            <Txt x={720} y={1560} s={90} fill="#7a5a1a">COLOMBIA</Txt>
            <Txt x={900} y={330} s={110} fill="#7a3a2a">USA</Txt>
            {[0, 1, 2, 3].map((i) => {
              const k = ((t - E(43) + i * 0.55) / 2.2) % 1;
              if (t < E(43) + 0 || k < 0) return null;
              const x = 700 + (i % 2 ? -120 : 80) + (820 - 700) * k * 0.2, y = 1300 - k * 820;
              return <g key={i}><g transform={`translate(${x} ${y}) rotate(-80)`}><SmallPlane x={0} y={0} s={0.55} t={t} /></g><Brick x={x + 60} y={y + 70} s={0.4} /></g>;
            })}
          </Cam>
          <YearCard x={540} y={300} k={pop(t, E(41))} text="1980s" />
          <Badge x={540} y={1450} k={pop(t, E(45))} text="COCAINE → AMERICA" s={60} />
        </g>
      )}
      {s === 1 && (
        <g>
          <rect width={W} height={H} fill="#1e1c22" />
          <Cam z={lerp(t, cuts[1], cuts[1] + 2.5, 1.08, 1)} cy={900}>
            <Magazine x={540} y={900} s={1.25} rot={-3}><rect width={440} height={420} fill="#c8a870" /><Crop x={40} y={0} w={360} h={420}><Escobar variant="boss" mood="smile" blink={blinkAt(t)} /></Crop></Magazine>
          </Cam>
          <Counter x={540} y={1430} k={pop(t, E(54))} value="BILLIONAIRE" label="AS LISTED BY FORBES" s={0.8} />
        </g>
      )}
      <Vignette o={0.45} />
      <Grain t={t} />
    </Stage>
  );
};

// S3 «But in the slums, he was a hero. He built houses and football fields for the poor. They called him "Robin Hood."
// In 1982, he even won a seat in Congress.» — A: houses going up, kids at a new pitch; B: the crowd, ROBIN HOOD;
// C: 1982, Congress.
const S3: React.FC = () => {
  const t = useT();
  const cuts = [cl(3), cutE(73), cutE(78)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <Cam z={lerp(t, cuts[0], cuts[1], 1, 1.1)} cx={540} cy={1100}>
            <Sky top="#8ab4d8" bot="#f6eed8" id="s3a" />
            <SlumHill y={1100} />
            <g opacity={fade(t, E(66), E(66) + 0.4)}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${200 + i * 300} ${1000}) scale(${pop(t, E(66) + i * 0.15)})`}><rect x={-110} y={-120} width={220} height={120} fill={["#f2ece0", "#e8d070", "#6aa0c0"][i]} stroke={INK} strokeWidth={4} /><path d="M -126 -120 L 0 -190 L 126 -120 Z" fill="#a84a2a" stroke={INK} strokeWidth={4} /><rect x={-20} y={-60} width={40} height={60} fill="#5a3a22" /></g>)}</g>
            <rect x={-100} y={1150} width={1300} height={900} fill="#8a7a62" />
            {t > E(68) && <Pitch x={600} y={1200} w={640} />}
            {t > E(68) && [0, 1, 2].map((i) => <At key={i} x={420 + i * 160} y={1330} h={360} flip={i === 1}><Villager seed={i + 2} kind="kid" mood="smile" wave={i === 0 ? 0.7 : 0} blink={blinkAt(t, i)} /></At>)}
            <At x={180} y={GROUND} h={760}><Escobar variant="boss" mood="smile" blink={blinkAt(t)} look={0.6} wave={t > E(64) ? 0.5 : 0} /></At>
          </Cam>
          <Badge x={540} y={300} k={pop(t, E(63))} text="A HERO IN THE SLUMS" s={58} bg="#2a8a4a" />
          <Badge x={540} y={440} k={pop(t, E(68))} text="HOUSES · FOOTBALL FIELDS" s={50} bg="#1f3a8a" />
        </g>
      )}
      {s === 1 && (
        <g>
          <Sky top="#e8a040" bot="#f8e4b0" id="s3b" />
          <g transform="translate(540 900)" opacity={0.35}>{Array.from({ length: 16 }, (_, i) => <path key={i} d="M 0 0 L -60 -1100 L 60 -1100 Z" fill="#fff4c0" transform={`rotate(${i * 22.5 + t * 6})`} />)}</g>
          <At x={540} y={1250} h={880}><Escobar variant="boss" mood="smile" blink={blinkAt(t)} wave={0.6} /></At>
          {Array.from({ length: 7 }, (_, i) => <At key={i} x={80 + i * 155} y={1480 + (i % 2) * 20} h={480} flip={i > 3}><Villager seed={i} kind={i % 3 === 1 ? "woman" : "man"} mood="smile" wave={(i + Math.floor(t * 2)) % 3 === 0 ? 0.75 : 0.2} blink={blinkAt(t, i)} /></At>)}
          <Txt x={540} y={360} s={150} fill="#fff" stroke="#000" sw={16} o={fade(t, E(76), E(76) + 0.15)}>“ROBIN HOOD”</Txt>
        </g>
      )}
      {s === 2 && (
        <g>
          <Cam z={lerp(t, cuts[2], cuts[2] + 3, 1.1, 1)} cx={540} cy={1000}>
            <Sky top="#8ab0d8" bot="#f0ece0" id="s3c" />
            <Capitol x={540} y={1300} w={880} />
            <g transform="translate(470 520)"><ColombiaFlag w={150} t={t} /></g>
            <rect x={-100} y={1300} width={1300} height={700} fill="#b0a890" />
            <At x={540} y={GROUND} h={700}><Escobar variant="congress" mood="smile" blink={blinkAt(t)} wave={t > E(82) ? 0.55 : 0} /></At>
          </Cam>
          <YearCard x={540} y={300} k={pop(t, E(79))} text="1982" />
          <Badge x={540} y={1340} k={pop(t, E(84))} text="ELECTED TO CONGRESS" s={58} bg="#1f3a8a" />
        </g>
      )}
      <Vignette o={0.4} />
      <Grain t={t} tint="#4a3a1a" o={0.05} />
      <Sepia o={0.12} />
    </Stage>
  );
};

// S4 «Then a justice minister exposed him. Escobar was forced out — and the minister was shot dead.» — A: the minister at
// the lectern with the file; B: Escobar, OUT stamped; C: the minister's portrait with a black ribbon, 1984.
const S4: React.FC = () => {
  const t = useT();
  const cuts = [cl(4), cutE(93), cutE(97)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <Cam z={lerp(t, cuts[0], cuts[1], 1, 1.12)} cx={540} cy={900}>
            <rect width={W} height={H} fill="#2a3a5a" />
            {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 200} y={0} width={100} height={1300} fill="#24344e" />)}
            <rect x={0} y={1300} width={W} height={700} fill="#4a3424" />
            <At x={540} y={GROUND} h={860}><Minister mood="stern" blink={blinkAt(t)} talk={talkAt(t) * 0.7} wave={0.4} /></At>
            <path d="M 380 1150 L 700 1150 L 660 1500 L 420 1500 Z" fill="#6a4228" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <circle cx={540} cy={1240} r={50} fill="#e8c040" stroke={INK} strokeWidth={4} />
            <Contract x={800} y={950} s={0.8} rot={8} />
          </Cam>
          <Badge x={540} y={300} k={pop(t, E(89))} text="JUSTICE MINISTER" s={60} bg="#1f3a8a" />
          <Stamp x={540} y={470} k={lin(t, E(91), E(91) + 0.25, 0, 1)} text="EXPOSED" s={100} />
        </g>
      )}
      {s === 1 && (
        <g>
          <rect width={W} height={H} fill="#e8e2d4" />
          <Photo x={540} y={860} w={560} k={pop(t, cuts[1], 0.3)} bg="#8a96a6" label="CONGRESSMAN ESCOBAR"><Escobar variant="congress" mood="stern" blink={blinkAt(t)} /></Photo>
          <Stamp x={540} y={900} k={lin(t, E(96) - 0.1, E(96) + 0.15, 0, 1)} text="FORCED OUT" s={110} />
        </g>
      )}
      {s === 2 && (
        <g>
          <rect width={W} height={H} fill="#141416" />
          <Photo x={540} y={820} w={520} k={1} bg="#6a7080"><Minister mood="neutral" blink={0} /></Photo>
          <path d="M 300 480 L 420 480 L 800 1100 L 680 1100 Z" fill="#000" opacity={0.85} />
          <YearCard x={540} y={300} k={pop(t, E(98))} text="1984" />
          <Badge x={540} y={1400} k={pop(t, E(101))} text="ASSASSINATED" s={64} bg="#111" />
        </g>
      )}
      <Vignette o={0.5} />
      <Grain t={t} />
    </Stage>
  );
};

// S5 «His rule was simple: "plata o plomo." Silver or lead.» — the frame split: silver (money) or lead (a bullet).
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5);
  const mid = 540;
  return (
    <Stage>
      <rect width={W} height={H} fill="#121214" />
      <g transform={`translate(${lerp(t, E(107) - 0.1, E(107) + 0.25, -560, 0)} 0)`}>
        <rect x={0} y={0} width={mid} height={H} fill="#d8dce2" />
        <DollarStack x={270} y={1100} n={7} s={0.9} />
        <Txt x={270} y={500} s={110} fill="#2a2a30">PLATA</Txt>
        <Txt x={270} y={600} s={60} fill="#5a5a62" o={fade(t, E(110), E(110) + 0.2)}>= SILVER</Txt>
      </g>
      <g transform={`translate(${lerp(t, E(109) - 0.1, E(109) + 0.25, 560, 0)} 0)`}>
        <rect x={mid} y={0} width={mid} height={H} fill="#2a1414" />
        <g transform="translate(810 960) rotate(-90) scale(2.4)"><path d="M -50 -14 H 20 Q 50 -14 60 0 Q 50 14 20 14 H -50 Z" fill="#c8963a" stroke={INK} strokeWidth={3} /><path d="M -50 -14 H -70 V 14 H -50" fill="#a87a2a" stroke={INK} strokeWidth={3} /></g>
        <Txt x={810} y={500} s={110} fill="#f2e8e0">PLOMO</Txt>
        <Txt x={810} y={600} s={60} fill="#c89080" o={fade(t, E(111), E(111) + 0.2)}>= LEAD</Txt>
      </g>
      <Txt x={540} y={300} s={70} fill="#ffcc33" stroke="#000" sw={10} o={fade(t, a, a + 0.25)}>HIS RULE:</Txt>
      <path d={`M ${mid} 400 V ${H}`} stroke="#ffcc33" strokeWidth={10} opacity={t > E(109) ? 1 : 0} />
      <Badge x={540} y={1340} k={pop(t, E(112))} text="TAKE THE BRIBE — OR THE BULLET" s={44} bg="#111" />
      <Vignette o={0.45} />
      <Grain t={t} />
    </Stage>
  );
};

// S6 «He declared war on the state. Judges, police and a presidential candidate were killed. In 1989, his men bombed a
// passenger plane. One hundred and seven people died.» — A: three portraits with black bands; B: an airliner over the
// clouds, the explosion; the toll.
const S6: React.FC = () => {
  const t = useT();
  const cuts = [cl(6), cutE(127)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g transform={`translate(${shake(t, E(115), 0.4, 10)} 0)`}>
          <rect width={W} height={H} fill="#1a1414" />
          <Badge x={540} y={300} k={pop(t, E(115))} text="WAR ON THE STATE" s={70} />
          {[["JUDGES", E(119), 0], ["POLICE", E(120), 1], ["A CANDIDATE", E(123), 2]].map(([label, at, i]) => (
            <g key={label as string} opacity={pop(t, at as number) > 0 ? 1 : 0}>
              <Photo x={200 + (i as number) * 340} y={860 + ((i as number) === 1 ? 60 : 0)} w={260} rot={(i as number) * 4 - 4} k={pop(t, at as number)} bg="#6a7080" label={label as string}>
                {(i as number) === 0 ? <Minister mood="neutral" /> : (i as number) === 1 ? <Police seed={1} /> : <Villager seed={4} mood="smile" />}
              </Photo>
              <path d={`M ${120 + (i as number) * 340} ${700 + ((i as number) === 1 ? 60 : 0)} l 60 0 l -60 60 Z`} fill="#000" opacity={pop(t, at as number)} />
            </g>
          ))}
          <Stamp x={540} y={1360} k={lin(t, E(126), E(126) + 0.25, 0, 1)} text="KILLED" s={110} />
        </g>
      )}
      {s === 1 && (
        <g>
          <Sky top="#5a8ac0" bot="#e8f0f4" id="s6b" />
          <Clouds t={t} y={500} o={0.8} speed={50} />
          <Clouds t={t + 5} y={1100} o={0.7} speed={80} />
          <Airliner x={lin(t, cuts[1], E(131), 300, 560)} y={760} s={0.95} t={t} fall={lin(t, E(131) + 0.1, E(140) + 0.3, 0, 0.75)} />
          <Fireball x={lin(t, cuts[1], E(131), 300, 560) + 20} y={740} k={lin(t, E(131) - 0.05, E(131) + 0.6, 0, 1)} s={1} />
          <Flash t={t} at={E(131)} d={0.2} />
          <YearCard x={540} y={300} k={pop(t, E(128))} text="1989" />
          <Counter x={540} y={1340} k={pop(t, E(136))} value="107 DEAD" label="A PASSENGER PLANE" s={0.85} fg="#ff5a3a" />
        </g>
      )}
      <Vignette o={0.5} />
      <Grain t={t} />
    </Stage>
  );
};

// S7 «What he feared most was extradition to America. So he made a deal: he would surrender… if he could build his own
// prison.» — A: handcuffs and a plane to the USA; B: the deal; C: his prison rising on the mountain.
const S7: React.FC = () => {
  const t = useT();
  const cuts = [cl(7), cutE(149), cutE(157)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <rect width={W} height={H} fill="#1c2236" />
          {Array.from({ length: 7 }, (_, i) => <rect key={i} x={0} y={600 + i * 90} width={W} height={45} fill={i % 2 ? "#f2f2f2" : "#b22234"} opacity={0.18} />)}
          <Handcuffs x={540} y={900} s={pop(t, cuts[0], 0.35) * 1.6} rot={-10} />
          <SmallPlane x={lin(t, E(145), E(148) + 0.6, -200, 1300)} y={520} s={0.9} t={t} />
          <Badge x={540} y={300} k={pop(t, E(146))} text="EXTRADITION TO THE USA" s={56} />
          <Txt x={540} y={1300} s={74} fill="#fff" stroke="#000" sw={10} o={fade(t, E(143), E(143) + 0.2)}>HIS GREATEST FEAR</Txt>
        </g>
      )}
      {s === 1 && (
        <g>
          <Cam z={lerp(t, cuts[1], cuts[2], 1, 1.08)} cx={540} cy={1000}>
            <rect width={W} height={H} fill="#5a4a3a" />
            <rect x={0} y={1300} width={W} height={700} fill="#3a2e24" />
            <At x={340} y={GROUND} h={800}><Escobar variant="boss" mood="smile" blink={blinkAt(t)} wave={0.5} look={0.6} /></At>
            <At x={760} y={GROUND} h={780} flip><Minister mood="neutral" blink={blinkAt(t, 3)} wave={0.5} /></At>
            <Contract x={540} y={1180} s={0.7} rot={-4} stamp={lin(t, E(153), E(153) + 0.2, 0, 1)} />
          </Cam>
          <Badge x={540} y={300} k={pop(t, E(153))} text="THE DEAL" s={70} bg="#1f3a8a" />
          <Badge x={540} y={440} k={pop(t, E(156))} text="HE SURRENDERS…" s={56} />
        </g>
      )}
      {s === 2 && (
        <g>
          <Sky top="#7a9ac0" bot="#e8e4d4" id="s7c" />
          <Clouds t={t} y={400} o={0.6} speed={10} />
          <Catedral x={540} y={1500} s={1} build={lerp(t, E(160), E(163) + 0.3, 0, 1)} />
          <Badge x={540} y={300} k={pop(t, E(160))} text="…IN HIS OWN PRISON" s={60} />
          <Txt x={540} y={440} s={70} fill="#fff" stroke="#000" sw={10} o={fade(t, E(162), E(163))}>“LA CATEDRAL”</Txt>
        </g>
      )}
      <Vignette o={0.45} />
      <Grain t={t} />
    </Stage>
  );
};

// S8 «It had a bar, a jacuzzi and a football field. When the government tried to move him, he simply walked out.» —
// A: the luxuries pop in one by one; B: 1992, he strolls out through the gate.
const S8: React.FC = () => {
  const t = useT();
  const cuts = [cl(8), cutE(174)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <rect width={W} height={H} fill="#e8dcc4" />
          <rect x={0} y={1200} width={W} height={800} fill="#b89870" />
          <g transform={`translate(0 0) scale(1)`}>
            {t > E(167) && <g transform={`translate(260 1000) scale(${pop(t, E(167)) * 0.85})`}><BarCounter x={0} y={0} /></g>}
            {t > E(169) && <g transform={`translate(780 1050) scale(${pop(t, E(169)) * 0.9})`}><Jacuzzi x={0} y={0} t={t} /></g>}
            {t > E(172) && <g transform={`translate(540 1300) scale(${pop(t, E(172)) * 0.8})`}><Pitch x={0} y={0} w={700} /></g>}
          </g>
          <Badge x={260} y={1110} k={pop(t, E(167))} text="BAR" s={56} bg="#1f3a8a" />
          <Badge x={780} y={1170} k={pop(t, E(169))} text="JACUZZI" s={56} bg="#1f3a8a" />
          <Badge x={540} y={1530} k={pop(t, E(172))} text="FOOTBALL FIELD" s={56} bg="#2a8a4a" />
          <Txt x={540} y={340} s={90} fill="#2a1a10" o={fade(t, cuts[0], cuts[0] + 0.25)}>INSIDE HIS “PRISON”</Txt>
        </g>
      )}
      {s === 1 && (
        <g>
          <Cam z={lerp(t, cuts[1], E(184) + 0.4, 1.05, 1)} cx={540} cy={1000}>
            <Sky top="#2a2a4a" bot="#7a6a7a" id="s8b" />
            <Stars n={30} />
            <rect x={-100} y={700} width={420} height={760} fill="#8a8478" stroke={INK} strokeWidth={5} />
            <rect x={760} y={700} width={420} height={760} fill="#8a8478" stroke={INK} strokeWidth={5} />
            <rect x={320} y={760} width={440} height={700} fill="#1a1a22" />
            {[0, 1].map((d) => <g key={d} transform={`translate(${d ? 760 : 320} 0) scale(${(d ? -1 : 1) * (1 - lerp(t, E(181), E(183), 0, 0.85))} 1)`}><rect x={0} y={760} width={220} height={700} fill="#4a4a50" stroke={INK} strokeWidth={5} />{Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${30 + i * 52} 760 V 1460`} stroke="#2a2a2e" strokeWidth={12} />)}</g>)}
            <rect x={-100} y={1420} width={1300} height={600} fill="#3a3a30" />
            <Walker t={t} t0={E(182)} t1={E(184) + 0.5} x0={540} x1={760} y0={1440} y1={GROUND + 40} h={720}><Escobar variant="prison" mood="smile" blink={blinkAt(t)} look={0.6} /></Walker>
          </Cam>
          <YearCard x={540} y={300} k={pop(t, E(175))} text="1992" />
          <Badge x={540} y={1340} k={pop(t, E(183))} text="HE WALKED OUT" s={62} />
        </g>
      )}
      <Vignette o={0.45} />
      <Grain t={t} />
    </Stage>
  );
};

// S9 «A sixteen-month manhunt followed.» — wanted poster, the Search Bloc and a DEA agent, the month counter.
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9);
  const m = Math.max(1, Math.min(16, Math.floor(lin(t, E(186), E(188) + 0.3, 1, 16.99))));
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a3022" />
      <Cam z={lerp(t, a, a + 2.2, 1.1, 1)} cy={900}>
        <Wanted x={540} y={760} s={1.1} rot={-2} reward="REWARD"><Crop x={0} y={0} w={340} h={340}><Escobar variant="fugitive" mood="neutral" blink={0} /></Crop></Wanted>
        <At x={170} y={GROUND} h={640}><SearchBloc seed={0} blink={blinkAt(t)} /></At>
        <At x={910} y={GROUND} h={640}><DEA blink={blinkAt(t, 2)} look={-0.6} /></At>
      </Cam>
      <Counter x={540} y={1360} k={pop(t, a + 0.05)} value={`${m} ${m === 1 ? "MONTH" : "MONTHS"}`} label="MANHUNT" s={0.85} />
      <Vignette o={0.5} />
      <Grain t={t} />
    </Stage>
  );
};

// S10 «On December 2nd, 1993, he stayed on the phone with his son too long. Police traced the call. Escobar fled across a
// rooftop… and was shot dead. He was forty-four.» — A: night, the fugitive on the phone; B: the police van tracing the
// signal; C: the rooftop run, the shots, AGE 44.
const S10: React.FC = () => {
  const t = useT();
  const cuts = [cl(10), cutE(203), cutE(207)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <Cam z={lerp(t, cuts[0], cuts[1], 1, 1.15)} cx={540} cy={900}>
            <rect width={W} height={H} fill="#2a2630" />
            <rect x={620} y={300} width={360} height={460} fill="#0e1424" stroke={INK} strokeWidth={6} />
            <path d="M 800 300 V 760 M 620 530 H 980" stroke={INK} strokeWidth={6} />
            <circle cx={720} cy={400} r={4} fill="#fff" /><circle cx={900} cy={620} r={3} fill="#fff" />
            <rect x={0} y={1300} width={W} height={700} fill="#3a2e26" />
            <At x={420} y={GROUND} h={860}><Escobar variant="fugitive" mood="smile" blink={blinkAt(t)} talk={talkAt(t) * 0.5} look={0.3} /></At>
            <BrickPhone x={560} y={820} s={0.8} rot={20} glow={0.4 + 0.3 * Math.sin(t * 6)} />
          </Cam>
          <YearCard x={540} y={300} k={pop(t, E(191))} text="2 DEC 1993" s={0.9} />
          <Badge x={540} y={1340} k={pop(t, E(200))} text="ON THE PHONE WITH HIS SON" s={50} bg="#1f3a8a" />
          {/* call timer */}
          <Txt x={540} y={480} s={80} fill="#ffcc33" stroke="#000" sw={10} o={fade(t, E(201), E(201) + 0.2)}>{`0${Math.floor(lin(t, cuts[0], cuts[1], 2, 5))}:${String(Math.floor(lin(t, cuts[0], cuts[1], 10, 59))).padStart(2, "0")}`}</Txt>
        </g>
      )}
      {s === 1 && (
        <g>
          <rect width={W} height={H} fill="#141a28" />
          <Stars n={40} />
          <SlumHill y={1300} dusk />
          {[1, 2, 3, 4].map((r) => <circle key={r} cx={540} cy={800} r={(((t - cuts[1]) * 260 + r * 90) % 380)} fill="none" stroke="#ffcc33" strokeWidth={6} opacity={0.6} />)}
          <circle cx={540} cy={800} r={16} fill="#ff3a2a" />
          <g transform="translate(540 1420)"><rect x={-220} y={-170} width={440} height={170} rx={20} fill="#e8e8ea" stroke={INK} strokeWidth={5} /><path d="M 120 -170 V -300 M 80 -300 H 160" stroke="#3a3a3a" strokeWidth={8} /><text x={0} y={-70} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={50} fill="#4e5c3a">POLICÍA</text><circle cx={-130} cy={0} r={40} fill="#2a2a2a" stroke={INK} strokeWidth={4} /><circle cx={130} cy={0} r={40} fill="#2a2a2a" stroke={INK} strokeWidth={4} /></g>
          <Badge x={540} y={300} k={pop(t, E(204))} text="CALL TRACED" s={66} />
        </g>
      )}
      {s === 2 && (
        <g transform={`translate(${shake(t, E(214), 0.5, 12)} 0)`}>
          <Sky top="#7a9ab8" bot="#e8e0d0" id="s10c" />
          <Cam z={lerp(t, cuts[2], E(215), 1.05, 1.15)} cx={540} cy={1000}>
            <Rooftops y={1000} />
            {(() => {
              // he runs along the ridges of the tiled roofs: feet follow the roof line
              const x = lin(t, E(208), E(213), 40, 700);
              const i = Math.max(0, Math.min(3, [-60, 300, 640, 960].findIndex((bx, k, arr) => x >= bx && x < (arr[k + 1] ?? 9999))));
              const bx = [-60, 300, 640, 960][i], base = 1000 + (i % 2) * 40, c = bx + 170;
              const y = base - 90 * Math.max(0, 1 - Math.abs(x - c) / 190) + 40;
              const run = t > E(208) && t < E(213);
              return <At x={x} y={y - (run ? Math.abs(Math.sin(t * 11)) * 14 : 0)} h={560} rot={run ? 6 + Math.sin(t * 11) * 4 : 0}><Escobar variant="fugitive" mood="scared" blink={0} look={0.6} /></At>;
            })()}
          </Cam>
          <Flash t={t} at={E(214)} d={0.18} />
          <rect width={W} height={H} fill="#000" opacity={lin(t, E(214) + 0.2, E(215) + 0.2, 0, 0.75)} />
          <Badge x={540} y={300} k={pop(t, E(209))} text="ACROSS THE ROOFTOPS" s={56} />
          <Counter x={540} y={1300} k={pop(t, E(216))} value="AGE 44" label="SHOT DEAD · MEDELLÍN" s={0.85} fg="#ff5a3a" />
        </g>
      )}
      <Vignette o={0.5} />
      <Grain t={t} />
    </Stage>
  );
};

// ── SQ «A Robin Hood for the poor… or a terrorist who held a nation hostage? Tell us what you think.» — split: left, the
// benefactor with the slum kids (warm); right, the bombed plane's smoke over the city (dark); the line sways from "or".
const SQ: React.FC = () => {
  const t = useT();
  const a = cutE(QSTART);
  const q2 = E(QOR);
  const mid = 540 + Math.sin((t - a) * 1.6) * 40 * fade(t, q2, q2 + 0.4);
  const inL = lerp(t, a, a + 0.5, -300, 0), inR = lerp(t, q2 - 0.1, q2 + 0.4, 300, 0);
  return (
    <Stage>
      <defs>
        <clipPath id="sqL"><path d={`M -10 -10 H ${mid + 80} L ${mid - 80} ${H + 10} H -10 Z`} /></clipPath>
        <clipPath id="sqR"><path d={`M ${mid + 80} -10 H ${W + 10} V ${H + 10} H ${mid - 80} Z`} /></clipPath>
      </defs>
      <g clipPath="url(#sqL)">
        <Sky top="#d89040" bot="#f8e4c0" id="sqA" />
        <g transform={`translate(300 1000) rotate(${t * 6})`} opacity={0.3}>{Array.from({ length: 16 }, (_, i) => <path key={i} d="M 0 0 L -60 -1100 L 60 -1100 Z" fill="#fff4c0" transform={`rotate(${i * 22.5})`} />)}</g>
        <rect x={0} y={GROUND - 20} width={W} height={H} fill="#8a6a3a" />
        <g transform={`translate(${inL} 0)`}>
          <At x={300} y={GROUND} h={760}><Escobar variant="boss" mood="smile" blink={blinkAt(t)} wave={0.5} /></At>
          <At x={110} y={GROUND} h={380}><Villager seed={3} kind="kid" mood="smile" wave={0.7} blink={blinkAt(t, 2)} /></At>
        </g>
      </g>
      <g clipPath="url(#sqR)">
        <Sky top="#0e0c10" bot="#4a2a1e" id="sqB" />
        <Smoke x={820} y={700} t={t} s={1} color="#2a2424" o={0.8} />
        <Fireball x={820} y={640} k={0.6} s={0.6} />
        <Block x={600} y={GROUND} w={240} h={520} dmg={0.6} dark />
        <Block x={860} y={GROUND} w={240} h={400} dmg={0.9} dark />
        <rect x={0} y={GROUND - 20} width={W} height={H} fill="#1e1a18" />
        <g transform={`translate(${inR} 0)`}><At x={800} y={GROUND} h={720}><Escobar variant="boss" mood="stern" blink={blinkAt(t, 3)} /></At></g>
      </g>
      <path d={`M ${mid + 80} -10 L ${mid - 80} ${H + 10}`} stroke="#ffcc33" strokeWidth={10} />
      <Vignette o={0.45} />
      <Grain t={t} />
    </Stage>
  );
};

const SCENE_LIST: React.FC[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10];
const STARTS = [...SCENE_LIST.map((_, k) => cl(k)), cutE(QSTART), ESC_END];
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
    if (w[0] >= ESC_END - 0.01) break;
    cur.push(w);
    if (/[,.:;?!…—"]$/.test(w[2]) || cur.length >= 3 || w[1] - cur[0][0] > 1.1) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, a: Math.max(0, c.a - 0.05), b: i + 1 < out.length ? Math.min(out[i + 1].a - 0.05, c.b + 1.2) : Math.min(ESC_END, c.b + 0.6) }));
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

export const EscobarEN: React.FC<{ withAudio: boolean; noCaptions?: boolean }> = ({ withAudio, noCaptions }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    {!noCaptions && <Captions />}
    {withAudio && <Audio src={staticFile("vo-en-escobar/escobar-en-narration.mp3")} />}
  </AbsoluteFill>
);
export const ESC_AUDIO_LEN = AUDIO_LEN;
