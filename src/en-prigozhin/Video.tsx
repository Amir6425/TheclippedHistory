import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Civilian, Convict, Fighter, Gerasimov, Guest, Lukashenko, Prigozhin, RuSoldier, Shoigu, WagnerFlag } from "./cast";
import { BizJet, Block, Contract, Covered, DinnerTable, Helicopter, HotDogCart, Kremlin, PetersburgSkyline, RoadSign, Rubles, SovietFlag, Tank, Tray, Truck, TVSet } from "./props";
import { Putin, RussiaFlag } from "../en-ceausescu/_ref/SyriaCast";
import { Bars } from "../en-ceausescu/props";
import { CITY, euXY } from "../en-hitler/europe";
import { Boom, EuropeMap, Fireball, Flames, INK, MapArrow, MapPin, Place, Smoke, WCDefs, Wire } from "../en-hitler/props";
import { AUDIO_LEN, WORDS } from "./words";

// English Prigozhin video (YouTube). A new video (no Persian version): hook on the M4 highway (24 June 2023), then his
// life from a Leningrad prison to the plane crash of 23 August 2023. Narration: Christian (ElevenLabs),
// public/vo-en-prigozhin/. Word j starts at WORDS[j][0]; LINES[k] = first word of scene k. Inside a scene the shots
// change with hard cuts placed on word boundaries (cutE), each shot with its own slow camera move.
const W = 1080, H = 1920;
const FPS = 30;
const E = (j: number) => WORDS[j][0];
const cutE = (j: number) => (j === 0 ? 0 : Math.max(WORDS[j - 1][1] + 0.05, WORDS[j][0] - 0.03));
const LINES = [0, 26, 36, 58, 84, 99, 113, 141, 159, 179, 196, 218, 231, 249, 269];
const cl = (k: number) => cutE(LINES[k]);
// the picture stops 0.03 s before "Subscribe…" (found by its text); the YouTube ending card follows
const SUB = WORDS.findIndex((w) => w[2].startsWith("Subscribe"));
const QSTART = WORDS.findIndex((w) => w[2].startsWith("rebel")) - 1;
const QOR = WORDS.findIndex((w, i) => i > QSTART && w[2] === "or");
export const PRG_END = WORDS[SUB][0] - 0.03;
export const PRG_FRAMES = Math.round(PRG_END * FPS);
const fr = (t: number) => Math.min(PRG_FRAMES, Math.round(t * FPS));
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
const Bubble: React.FC<{ x: number; y: number; k: number; text: string; s?: number; dir?: 1 | -1; jag?: boolean }> = ({ x, y, k, text, s = 56, dir = -1, jag }) => {
  if (k <= 0) return null;
  const w = text.length * s * 0.5 + 80, h = s * 1.7;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {jag && <path d={Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2, r = i % 2 ? 1 : 1.16; return `${i ? "L" : "M"} ${Math.cos(a) * (w / 2 + 30) * r} ${Math.sin(a) * (h / 2 + 30) * r}`; }).join(" ") + " Z"} fill="#ffcc33" stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      <path d={`M ${dir * 30} ${h / 2 - 4} L ${dir * 70} ${h / 2 + 60} L ${dir * 90} ${h / 2 - 4} Z`} fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="#fff" stroke={INK} strokeWidth={5} />
      <path d={`M ${dir * 34} ${h / 2 - 6} L ${dir * 86} ${h / 2 - 6}`} stroke="#fff" strokeWidth={8} />
      <Txt x={0} y={s * 0.34} s={s}>{text}</Txt>
    </g>
  );
};
const YearCard: React.FC<{ x: number; y: number; k: number; text: string; s?: number }> = ({ x, y, k, text, s = 1 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <rect x={-text.length * 26 - 70} y={-80} width={text.length * 52 + 140} height={140} rx={10} fill="#111" stroke={INK} strokeWidth={6} />
    {["#f4f4f4", "#0039a6", "#d52b1e"].map((c, i) => <rect key={c} x={-text.length * 26 - 70 + ((text.length * 52 + 140) * i) / 3} y={44} width={(text.length * 52 + 140) / 3} height={16} fill={c} />)}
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
// the steppe highway: flat fields, a grey road with dashes scrolling by
const Highway: React.FC<{ y: number; t: number; speed?: number; dusk?: boolean }> = ({ y, t, speed = 0, dusk }) => (
  <g>
    <rect x={-100} y={y - 60} width={1300} height={2000} fill={dusk ? "#6a6a3a" : "#a8a85a"} />
    {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={((i * 197 - t * speed * 0.4) % 1300 + 1300) % 1300 - 100} cy={y - 30} rx={60} ry={18} fill={dusk ? "#4a5a2a" : "#6a8a3a"} />)}
    <rect x={-100} y={y} width={1300} height={210} fill="#6a6a6c" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={((i * 180 - t * speed) % 1800 + 1800) % 1800 - 200} y={y + 98} width={110} height={14} fill="#f4f0dc" />)}
    <rect x={-100} y={y + 210} width={1300} height={2000} fill={dusk ? "#5a5a32" : "#94944e"} />
  </g>
);
const StreetGround: React.FC<{ y: number; dark?: boolean }> = ({ y, dark }) => (
  <g>
    <rect x={-100} y={y} width={W + 200} height={H - y + 200} fill={dark ? "#2e2e32" : "#8a8a8c"} />
    <rect x={-100} y={y} width={W + 200} height={30} fill={dark ? "#3a3a40" : "#b0aea8"} stroke={INK} strokeWidth={3} />
  </g>
);
const Map: React.FC<{ hi?: Record<string, string>; children?: React.ReactNode }> = ({ hi, children }) => (
  <g transform="translate(0 560)"><EuropeMap hi={hi} />{children}</g>
);
const MSK = CITY.moscow, ROSTOV = euXY(39.7, 47.23), MINSK = euXY(27.56, 53.9), KYIV = euXY(30.5, 50.45), DAMASCUS = euXY(36.3, 33.5), TRIPOLI = euXY(13.2, 32.9);

// ═══════════════════════════════════════
// S0 hook «June 2023. A column of tanks is racing toward Moscow. Russian helicopters are falling from the sky. And the
// man leading it… once sold hot dogs.» — shot A: the column on the highway; B: a helicopter hit and falling;
// C: Prigozhin in the open hatch of the lead truck, then (hard cut) an old photo of him at a hot-dog cart.
const S0: React.FC = () => {
  const t = useT();
  const cuts = [0, cutE(10), cutE(17), cutE(22)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <Cam z={lerp(t, 0, cuts[1], 1.12, 1)} cx={540} cy={1100}>
            <Sky top="#7a9ac0" bot="#e8e4d4" id="s0a" />
            <Clouds t={t} y={300} o={0.7} speed={10} />
            <Highway y={1180} t={t} speed={300} />
            <Truck x={-160} y={1350} s={0.7} t={t} />
            <Tank x={340} y={1360} s={0.72} t={t} flag />
            <Tank x={860} y={1340} s={0.66} t={t + 0.5} />
            <Dust t={t} />
          </Cam>
          <Txt x={540} y={360} s={150} fill="#ffcc33" stroke="#000" sw={16} o={fade(t, 0, 0.25)}>JUNE 2023</Txt>
          <Badge x={540} y={480} k={pop(t, E(7))} text="→ MOSCOW" s={62} />
        </g>
      )}
      {s === 1 && (
        <g transform={`translate(${shake(t, E(13), 0.5, 14)} 0)`}>
          <Sky top="#5a6a80" bot="#c8bca8" id="s0b" />
          <Clouds t={t} y={500} o={0.5} color="#d8d4cc" speed={30} />
          <Helicopter x={620} y={620} s={1.3} t={t} fall={lin(t, E(13), cuts[2] + 0.3, 0, 0.8)} />
          <Boom x={700} y={600} k={lin(t, E(12), E(13) + 0.4, 0, 1)} s={1.2} />
          <Helicopter x={240} y={420} s={0.6} t={t + 1} />
          <rect x={-100} y={1400} width={1300} height={600} fill="#7a7a46" />
          <Badge x={540} y={330} k={pop(t, E(11))} text="HELICOPTERS SHOT DOWN" s={54} />
        </g>
      )}
      {s === 2 && (
        <g>
          <Cam z={lerp(t, cuts[2], cuts[3], 1, 1.1)} cx={540} cy={900}>
            <Sky top="#8aa0b8" bot="#e8e4d4" id="s0c" />
            <Highway y={1180} t={t} speed={200} />
            <At x={540} y={GROUND + 40} h={900}><Prigozhin variant="commander" mood="stern" blink={blinkAt(t)} look={0.3} /></At>
            <g transform="translate(780 860)"><WagnerFlag w={190} t={t} /></g>
          </Cam>
          <Txt x={540} y={360} s={84} fill="#fff" stroke="#000" sw={12} o={fade(t, E(19), E(19) + 0.2)}>THE MAN LEADING IT…</Txt>
        </g>
      )}
      {s === 3 && (
        <g>
          <rect width={W} height={H} fill="#1a1614" />
          <Photo x={540} y={880} w={620} rot={-4} k={pop(t, cuts[3], 0.4)} bg="#c8c0b0" label="LENINGRAD, 1990" sepia>
            <Prigozhin variant="hotdog" mood="smile" blink={blinkAt(t)} />
          </Photo>
          <Badge x={540} y={300} k={pop(t, E(24))} text="HOT DOGS?!" s={80} />
        </g>
      )}
      <Vignette o={0.45} />
      <Grain t={t} />
    </Stage>
  );
};
const Dust: React.FC<{ t: number }> = ({ t }) => (
  <g opacity={0.5}>{Array.from({ length: 8 }, (_, i) => <circle key={i} cx={((i * 160 - t * 120) % 1400 + 1400) % 1400 - 200} cy={1330 - (i % 3) * 30} r={50 + (i % 3) * 20} fill="#c8b890" />)}</g>
);

// S1 «How did Putin's own chef end up marching on Moscow?» — a split: top, the chef serving Putin; bottom, the column;
// the two halves slide in from opposite sides.
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#141214" />
      <g transform={`translate(${lerp(t, a, a + 0.45, -1100, 0)} 0)`}>
        <rect x={60} y={300} width={960} height={620} fill="#4a2e22" />
        <svg x={60} y={300} width={960} height={620} viewBox="0 0 960 620">
          <rect width={960} height={620} fill="#5a3a28" />
          {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 130} y={0} width={60} height={620} fill="#4e3224" />)}
          <g transform="translate(-60 -40) scale(0.62)">
            <DinnerTable x={760} y={1000} w={700} t={t} />
            <At x={1000} y={1040} h={860}><Putin mood="smile" blink={blinkAt(t, 2)} look={-0.5} /></At>
            <At x={450} y={1040} h={900}><Prigozhin variant="chef" mood="smile" blink={blinkAt(t)} wave={0.55} look={0.6} /></At>
          </g>
        </svg>
        <rect x={60} y={300} width={960} height={620} fill="none" stroke="#ffcc33" strokeWidth={8} />
        <Badge x={300} y={290} k={pop(t, E(29))} text="PUTIN'S CHEF" s={54} bg="#1f3a8a" />
      </g>
      <g transform={`translate(${lerp(t, E(31), E(31) + 0.45, 1100, 0)} 0)`}>
        <svg x={60} y={960} width={960} height={540} viewBox="0 0 960 540">
          <Sky top="#6a7a90" bot="#d8d0bc" id="s1b" />
          <g transform="translate(0 -760)"><Highway y={1180} t={t} speed={300} /><Tank x={360} y={1360} s={0.7} t={t} flag /><Tank x={860} y={1340} s={0.6} t={t} /></g>
        </svg>
        <rect x={60} y={960} width={960} height={540} fill="none" stroke="#c4161c" strokeWidth={8} />
        <Badge x={780} y={1500} k={pop(t, E(33))} text="MARCHING ON MOSCOW" s={50} />
      </g>
      <Txt x={540} y={250} s={150} fill="#ffcc33" stroke="#000" sw={16} o={fade(t, E(35) - 0.1, E(35) + 0.15)}>?</Txt>
      <Vignette o={0.4} />
    </Stage>
  );
};

// S2 «His name is Yevgeny Prigozhin. At twenty, he was sent to prison for robbery and fraud. He spent nine years behind
// bars.» — A: the portrait and the name; B: 1981, the young convict behind bars, the charges; C: the years tick to nine.
const S2: React.FC = () => {
  const t = useT();
  const cuts = [cl(2), cutE(41), cutE(52)];
  const s = shotOf(t, cuts);
  const yrs = Math.min(9, Math.max(1, Math.floor(lin(t, E(53), E(57), 1, 9.99))));
  return (
    <Stage>
      {s === 0 && (
        <g>
          <Sky top="#2a2a30" bot="#4a4a52" id="s2a" />
          <Cam z={lerp(t, cuts[0], cuts[1], 1, 1.06)} cy={900}>
            <Photo x={540} y={820} w={560} k={pop(t, cuts[0] + 0.02, 0.4)} bg="#8a96a6"><Prigozhin variant="boss" blink={blinkAt(t)} /></Photo>
          </Cam>
          <NameCard x={540} y={1330} k={pop(t, E(39))} name="YEVGENY PRIGOZHIN" />
        </g>
      )}
      {s >= 1 && (
        <g>
          <Cam z={lerp(t, cuts[1], cuts[2] + 3, 1.15, 1)} cy={1000}>
            <rect width={W} height={H} fill="#4a4a50" />
            {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M 0 ${200 + i * 140} H ${W}`} stroke="#3e3e44" strokeWidth={6} />)}
            {/* tally marks scratched on the cell wall */}
            {s === 2 && <g stroke="#d8d4cc" strokeWidth={6} strokeLinecap="round">{Array.from({ length: yrs }, (_, i) => i % 5 === 4 ? <path key={i} d={`M ${640 + Math.floor(i / 5) * 150 - 10} 640 L ${640 + Math.floor(i / 5) * 150 + 100} 560`} /> : <path key={i} d={`M ${640 + Math.floor(i / 5) * 150 + (i % 5) * 24} 540 V 660`} />)}</g>}
            <rect x={-100} y={1380} width={1300} height={600} fill="#3a3a3e" />
            <At x={360} y={GROUND} h={820}><Prigozhin variant="convict" mood={s === 2 ? "stern" : "neutral"} blink={blinkAt(t)} look={0.3} /></At>
            <Bars x={0} y={300} w={W} h={1200} n={8} />
          </Cam>
          <YearCard x={540} y={300} k={pop(t, cuts[1] + 0.02)} text="1981 · AGE 20" s={0.75} />
          <Stamp x={540} y={540} k={lin(t, E(49), E(49) + 0.25, 0, 1)} text="ROBBERY · FRAUD" s={76} />
          <Counter x={540} y={1330} k={s === 2 ? pop(t, cuts[2] + 0.02) : 0} value={`${yrs} ${yrs === 1 ? "YEAR" : "YEARS"}`} label="BEHIND BARS" s={0.8} />
        </g>
      )}
      <Sepia o={0.18} />
      <Vignette o={0.5} />
      <Grain t={t} />
    </Stage>
  );
};

// S3 «When he got out, the Soviet Union was collapsing. He sold hot dogs in Saint Petersburg… then opened a fancy
// restaurant. One regular guest: Vladimir Putin.» — A: the Soviet flag comes down; B: the hot-dog cart on a Petersburg
// street; C: the restaurant boat on the Neva at dusk; D: Putin arrives at the table.
const S3: React.FC = () => {
  const t = useT();
  const cuts = [cl(3), cutE(67), cutE(74), cutE(79)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <Sky top="#4a5468" bot="#a8a4a0" id="s3a" />
          <Clouds t={t} y={260} color="#8a8c90" o={0.7} speed={30} />
          <Cam z={lerp(t, cuts[0], cuts[1], 1.05, 1.15)} cy={800}>
            <Kremlin y={1500} />
            <SovietFlag x={420} y={520} w={420} t={t} drop={lerp(t, E(63), E(66) + 0.4, 0, 1)} />
          </Cam>
          <YearCard x={540} y={300} k={pop(t, cuts[0] + 0.02)} text="1990" />
          <Badge x={540} y={1340} k={pop(t, E(66))} text="THE USSR IS COLLAPSING" s={52} />
        </g>
      )}
      {s === 1 && (
        <g>
          <Cam z={lerp(t, cuts[1], cuts[2], 1, 1.08)} cx={540} cy={1100}>
            <Sky top="#9ab0c8" bot="#e8e4dc" id="s3b" />
            <PetersburgSkyline y={1120} />
            <StreetGround y={1200} />
            <HotDogCart x={600} y={GROUND} s={1} t={t} />
            <At x={360} y={GROUND} h={720}><Prigozhin variant="hotdog" mood="smile" blink={blinkAt(t)} talk={talkAt(t) * 0.5} wave={0.45} look={0.6} /></At>
            <At x={920} y={GROUND} h={640} flip><Civilian seed={2} mood="smile" blink={blinkAt(t, 3)} /></At>
          </Cam>
          <Badge x={540} y={300} k={pop(t, E(72))} text="SAINT PETERSBURG" s={58} bg="#1f3a8a" />
        </g>
      )}
      {s === 2 && (
        <g>
          <Cam z={lerp(t, cuts[2], cuts[3], 1.1, 1)} cx={540} cy={1100}>
            <Sky top="#2a2a4a" bot="#d88a60" id="s3c" />
            <PetersburgSkyline y={1080} dusk />
            {/* the restaurant boat on the river, lit up */}
            <g transform={`translate(540 ${1220 + Math.sin(t * 1.5) * 4})`}>
              <path d="M -420 0 L 420 0 L 360 110 L -360 110 Z" fill="#f2efe6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              <rect x={-340} y={-150} width={680} height={150} fill="#e8e2d4" stroke={INK} strokeWidth={5} />
              {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-320 + i * 74} y={-120} width={50} height={70} rx={6} fill="#ffd27a" stroke={INK} strokeWidth={3} />)}
              <path d="M -360 -150 L -300 -200 L 300 -200 L 360 -150 Z" fill="#8a2a2a" stroke={INK} strokeWidth={5} />
              {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-360 + i * 55} cy={-206 + Math.abs(i - 6.5) * 2} r={6} fill="#fff4c0" />)}
              <path d="M -400 110 Q 0 150 400 110" stroke="#ffd27a" strokeWidth={6} fill="none" opacity={0.4} />
            </g>
          </Cam>
          <Badge x={540} y={300} k={pop(t, E(77))} text="A FANCY RESTAURANT" s={58} />
        </g>
      )}
      {s === 3 && (
        <g>
          <Cam z={lerp(t, cuts[3], cuts[3] + 2, 1.08, 1)} cx={540} cy={1000}>
            <rect width={W} height={H} fill="#5a3a28" />
            {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 130} y={0} width={60} height={1300} fill="#4e3224" />)}
            {[200, 880].map((x) => <g key={x}><path d={`M ${x} 0 V 220`} stroke="#c8a040" strokeWidth={4} /><circle cx={x} cy={250} r={40} fill="#ffe8a0" opacity={0.9} /><circle cx={x} cy={250} r={90} fill="#ffe8a0" opacity={0.15} /></g>)}
            <rect x={0} y={1300} width={W} height={700} fill="#3a2418" />
            <DinnerTable x={540} y={1460} w={760} t={t} />
            <Walker t={t} t0={cuts[3]} t1={E(82)} x0={1200} x1={760} h={760} flip><Putin mood="smile" blink={blinkAt(t, 2)} /></Walker>
            <At x={260} y={GROUND} h={760}><Prigozhin variant="chef" mood="smile" blink={blinkAt(t)} look={0.7} /></At>
          </Cam>
          <Badge x={540} y={300} k={pop(t, E(80))} text="REGULAR GUEST" s={58} bg="#1f3a8a" />
          <NameCard x={760} y={480} k={pop(t, E(82))} name="VLADIMIR PUTIN" />
        </g>
      )}
      {s > 0 && <Sepia o={0.12} />}
      <Vignette o={0.45} />
      <Grain t={t} tint="#4a3a2a" o={0.05} />
    </Stage>
  );
};

// S4 «Putin brought world leaders there, and Prigozhin served them himself. People called him "Putin's chef."» — the
// long table: Putin and two guests; Prigozhin brings the plates; then a press-style title.
const S4: React.FC = () => {
  const t = useT();
  const cuts = [cl(4), cutE(89), cutE(94)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s < 2 && (
        <Cam z={s === 0 ? lerp(t, cuts[0], cuts[1], 1.05, 1) : 1.25} cx={s === 0 ? 540 : 300} cy={s === 0 ? 1000 : 900}>
          <rect width={W} height={H} fill="#5a3a28" />
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 130} y={0} width={60} height={1300} fill="#4e3224" />)}
          <path d="M 140 0 V 160 M 940 0 V 160" stroke="#c8a040" strokeWidth={4} />
          {[140, 940].map((x) => <g key={x}><circle cx={x} cy={190} r={36} fill="#ffe8a0" /><circle cx={x} cy={190} r={90} fill="#ffe8a0" opacity={0.15} /></g>)}
          <rect x={0} y={1300} width={W} height={700} fill="#3a2418" />
          <At x={420} y={1330} h={700}><Guest seed={0} blink={blinkAt(t, 4)} talk={s === 0 ? talkAt(t) * 0.4 : 0} look={0.5} /></At>
          <At x={640} y={1330} h={720}><Putin mood="smile" blink={blinkAt(t, 2)} look={-0.3} /></At>
          <At x={860} y={1330} h={700} flip><Guest seed={1} blink={blinkAt(t, 5)} look={-0.5} /></At>
          <DinnerTable x={640} y={1470} w={760} t={t} />
          <Walker t={t} t0={cuts[1] - 0.2} t1={E(91) + 0.2} x0={-160} x1={180} h={780} seed={1}><Prigozhin variant="chef" mood="smile" blink={blinkAt(t)} wave={0.55} look={0.6} /></Walker>
          {/* the tray in his raised hand */}
          {s === 1 && <g transform={`translate(${lin(t, cuts[1] - 0.2, E(91) + 0.2, -160, 180) - 60} ${GROUND - 560})`}><ellipse rx={80} ry={16} fill="#d8d8dc" stroke={INK} strokeWidth={4} /><path d="M -50 -16 Q 0 -80 50 -16 Z" fill="#d8d8dc" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-62} r={8} fill="#d8d8dc" stroke={INK} strokeWidth={3} /></g>}
        </Cam>
      )}
      {s === 0 && <Badge x={540} y={300} k={pop(t, E(86))} text="WORLD LEADERS" s={60} bg="#1f3a8a" />}
      {s === 1 && <Badge x={540} y={300} k={pop(t, E(91))} text="HE SERVED THEM HIMSELF" s={54} />}
      {s === 2 && (
        <g>
          <rect width={W} height={H} fill="#e8e2d4" />
          {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M 120 ${420 + i * 40} H ${960 - (i % 4) * 60}`} stroke="#b8b0a0" strokeWidth={8} opacity={i % 7 === 0 ? 0 : 1} />)}
          <rect x={100} y={260} width={880} height={130} fill="#111" />
          <Txt x={540} y={350} s={90} fill="#fff">THE NEWS</Txt>
          <Photo x={540} y={900} w={480} rot={3} k={pop(t, cuts[2] + 0.02, 0.4)} bg="#8a6a4a"><Prigozhin variant="chef" mood="smile" blink={blinkAt(t)} /></Photo>
          <Stamp x={540} y={1360} k={lin(t, E(97), E(97) + 0.25, 0, 1)} text={"“PUTIN'S CHEF”"} s={96} rot={-6} />
        </g>
      )}
      <Sepia o={0.1} />
      <Vignette o={0.45} />
      <Grain t={t} tint="#4a3a2a" o={0.05} />
    </Stage>
  );
};

// S5 «Then came the state contracts — billions of rubles to feed schools and the army.» — A: a contract slides in and
// gets the state seal; B: rubles pile up; C: a school tray and an army tray.
const S5: React.FC = () => {
  const t = useT();
  const cuts = [cl(5), cutE(104), cutE(107)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a3040" />
      <g opacity={0.12}>{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 100} 0 L ${i * 100 - 600} ${H}`} stroke="#fff" strokeWidth={30} />)}</g>
      {s === 0 && (
        <g>
          <Contract x={540} y={lerp(t, cuts[0], cuts[0] + 0.4, 1500, 900)} s={1.5} rot={-4} stamp={lin(t, E(103) - 0.1, E(103) + 0.2, 0, 1)} />
          <Badge x={540} y={330} k={pop(t, E(102))} text="STATE CONTRACTS" s={60} bg="#1f3a8a" />
        </g>
      )}
      {s === 1 && (
        <g>
          {[[300, 1300], [780, 1320], [540, 1260]].map(([x, y], i) => <Rubles key={i} x={x} y={y} s={1.2} n={Math.round(lin(t, cuts[1] + i * 0.12, cuts[2], 1, 12))} />)}
          <Counter x={540} y={420} k={pop(t, cuts[1] + 0.02)} value="BILLIONS ₽" s={1.1} />
        </g>
      )}
      {s === 2 && (
        <g>
          <Tray x={300} y={900} s={1.4 * pop(t, E(108))} />
          <Badge x={300} y={1080} k={pop(t, E(109))} text="SCHOOLS" s={56} bg="#1f3a8a" />
          <Tray x={780} y={900} s={1.4 * pop(t, E(111))} />
          <Badge x={780} y={1080} k={pop(t, E(112))} text="THE ARMY" s={56} bg="#4a5a34" />
          <Rubles x={540} y={1500} s={0.8} n={8} />
        </g>
      )}
      <Vignette o={0.45} />
      <Grain t={t} />
    </Stage>
  );
};

// S6 «In 2014, a secret private army appeared: Wagner. It fought in Ukraine, Syria and Africa — and was accused of
// brutal crimes. For years, Prigozhin denied it even existed.» — A: fighters step out of the dark under the black flag;
// B: the map with three pins; C: a burnt village, ACCUSED; D: the tycoon shrugs, a file marked DENIED.
const S6: React.FC = () => {
  const t = useT();
  const cuts = [cl(6), cutE(121), cutE(128), cutE(134)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <Sky top="#3a3e48" bot="#8a7a62" id="s6a" />
          <g transform="translate(410 380)"><WagnerFlag w={300} t={t} /></g>
          {[0, 1, 2].map((i) => <g key={i} opacity={fade(t, E(116) + i * 0.15, E(117) + i * 0.15)}><At x={260 + i * 280} y={GROUND - (i === 1 ? 30 : 0)} h={i === 1 ? 760 : 700} flip={i === 2}><Fighter seed={i} gear={i === 1 ? "mask" : "helmet"} blink={blinkAt(t, i)} /></At></g>)}
          <rect x={-100} y={GROUND - 20} width={1300} height={600} fill="#1a1a16" />
          <YearCard x={540} y={260} k={pop(t, E(114))} text="2014" />
          <Txt x={540} y={1100} s={200} fill="#f2f0ea" stroke="#000" sw={18} o={fade(t, E(120) - 0.05, E(120) + 0.15)}>WAGNER</Txt>
        </g>
      )}
      {s === 1 && (
        <g>
          <rect width={W} height={H} fill="#9cc0c8" />
          <Cam z={lerp(t, cuts[1], cuts[2], 1.3, 1.15)} cx={700} cy={1050}>
            <Map hi={{ ukraine: t > E(124) ? "#e0a060" : "#e6d8b4", syria: t > E(125) ? "#e0a060" : "#e6d8b4", libya: t > E(127) ? "#e0a060" : "#e6d8b4", russia: "#d8c0b0" }}>
              <MapPin x={KYIV[0]} y={KYIV[1]} k={pop(t, E(124))} label="UKRAINE" side="up" s={1.1} color="#141414" />
              <MapPin x={DAMASCUS[0]} y={DAMASCUS[1]} k={pop(t, E(125))} label="SYRIA" side="right" s={1.1} color="#141414" />
              <MapPin x={TRIPOLI[0]} y={TRIPOLI[1]} k={pop(t, E(127))} label="AFRICA" side="up" s={1.1} color="#141414" />
            </Map>
          </Cam>
          <Badge x={540} y={300} k={pop(t, cuts[1] + 0.05)} text="WAGNER AT WAR" s={60} />
        </g>
      )}
      {s === 2 && (
        <g>
          <Sky top="#1a1210" bot="#5a2a1a" id="s6c" />
          <Cam z={lerp(t, cuts[2], cuts[3], 1, 1.1)} cy={1100}>
            <Block x={60} y={1400} w={400} h={600} dmg={0.8} dark />
            <Block x={600} y={1400} w={420} h={520} dmg={1} dark />
            <Flames x={300} y={1400} w={300} h={260} t={t} />
            <Flames x={780} y={1400} w={260} h={200} t={t + 1} />
            <Smoke x={500} y={900} t={t} s={1} />
            <rect x={-100} y={1400} width={1300} height={600} fill="#1e1a18" />
          </Cam>
          <Stamp x={540} y={700} k={lin(t, E(130), E(130) + 0.25, 0, 1)} text="ACCUSED" s={130} />
          <Badge x={540} y={900} k={pop(t, E(132))} text="BRUTAL CRIMES" s={60} bg="#111" />
        </g>
      )}
      {s === 3 && (
        <g>
          <Cam z={lerp(t, cuts[3], cuts[3] + 2.5, 1.1, 1)} cy={1000}>
            <rect width={W} height={H} fill="#2a3040" />
            <rect x={0} y={1350} width={W} height={700} fill="#1e2230" />
            <At x={540} y={GROUND} h={900}><Prigozhin variant="boss" mood="smile" blink={blinkAt(t)} wave={0.25 + 0.1 * Math.sin(t * 3)} /></At>
          </Cam>
          {["?", "?", "?"].map((q, i) => <Txt key={i} x={300 + i * 240} y={420 - i * 30} s={140} fill="#ffcc33" stroke="#000" sw={12} o={fade(t, E(136) + i * 0.15, E(136) + i * 0.15 + 0.2)}>{q}</Txt>)}
          <Badge x={540} y={1340} k={pop(t, E(137))} text="“WAGNER? DOESN'T EXIST.”" s={48} bg="#111" />
          <Txt x={540} y={1460} s={40} fill="#fff" stroke="#000" sw={8} o={fade(t, E(137), E(137) + 0.3)}>HIS LINE FOR YEARS</Txt>
        </g>
      )}
      <Vignette o={0.5} />
      <Grain t={t} />
    </Stage>
  );
};

// S7 «In 2022, he toured Russian prisons with an offer: six months at the front… and you walk free.» — a prison yard:
// rows of convicts, Prigozhin in front of them; the offer as two cards; the gate.
const S7: React.FC = () => {
  const t = useT();
  const cuts = [cl(7), cutE(150)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <Cam z={lerp(t, cuts[0], cuts[1], 1, 1.1)} cx={540} cy={1100}>
            <Sky top="#7a8494" bot="#c8c8c4" id="s7a" />
            <rect x={-100} y={700} width={1300} height={400} fill="#a8a49c" stroke={INK} strokeWidth={5} />
            <Wire x0={-100} x1={1200} y={690} />
            {[120, 960].map((x) => <g key={x}><rect x={x - 40} y={380} width={80} height={720} fill="#8a8680" stroke={INK} strokeWidth={5} /><rect x={x - 70} y={340} width={140} height={60} fill="#6a6660" stroke={INK} strokeWidth={4} /></g>)}
            <rect x={-100} y={1100} width={1300} height={900} fill="#8a8a7a" />
            {[0, 1, 2, 3, 4].map((i) => <At key={`b${i}`} x={140 + i * 200} y={1250} h={420} flip={i > 2}><Convict seed={i} blink={blinkAt(t, i)} look={-0.2} /></At>)}
            {[0, 1, 2, 3].map((i) => <At key={`f${i}`} x={240 + i * 200} y={1340} h={460}><Convict seed={i + 5} capOn={i % 2 === 0} blink={blinkAt(t, i + 5)} /></At>)}
            <At x={540} y={GROUND + 60} h={760}><Prigozhin variant="commander" mood="stern" blink={blinkAt(t)} talk={talkAt(t) * 0.7} wave={0.35} /></At>
          </Cam>
          <YearCard x={540} y={290} k={pop(t, E(142))} text="2022" />
          <Badge x={540} y={440} k={pop(t, E(146))} text="RECRUITING IN PRISONS" s={52} />
        </g>
      )}
      {s === 1 && (
        <g>
          <rect width={W} height={H} fill="#1e1e22" />
          <Cam z={lerp(t, cuts[1], cuts[1] + 3, 1, 1.06)} cy={900}>
            {/* the gate swings open on "walk free" */}
            <rect x={140} y={400} width={800} height={1050} fill={t > E(157) ? "#e8ecf0" : "#2a2a2e"} />
            {t > E(157) && <g><path d="M 140 1050 Q 540 980 940 1050 V 1450 H 140 Z" fill="#a8b87a" /><circle cx={540} cy={700} r={90} fill="#fff4c8" opacity={0.8} /></g>}
            {[0, 1].map((d) => <g key={d} transform={`translate(${d ? 940 : 140} 0) scale(${(d ? -1 : 1) * (1 - lerp(t, E(157), E(158) + 0.3, 0, 0.85))} 1)`}><rect x={0} y={400} width={400} height={1050} fill="#4a4a50" stroke={INK} strokeWidth={6} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${30 + i * 66} 400 V 1450`} stroke="#2a2a2e" strokeWidth={14} />)}</g>)}
            <At x={540} y={GROUND} h={640}><Convict seed={2} capOn={false} mood={t > E(157) ? "smile" : "neutral"} blink={blinkAt(t, 2)} /></At>
          </Cam>
          <Badge x={540} y={300} k={pop(t, E(150))} text="6 MONTHS AT THE FRONT" s={58} />
          <Badge x={540} y={460} k={pop(t, E(157))} text="= FREEDOM" s={70} bg="#2a8a4a" />
        </g>
      )}
      <Vignette o={0.45} />
      <Grain t={t} />
    </Stage>
  );
};

// S8 «Tens of thousands signed up. In the battle for Bakhmut, he said about twenty thousand of his men were killed.» —
// A: a long queue to sign, a tally; B: Bakhmut in ruins, the toll (his own claim).
const S8: React.FC = () => {
  const t = useT();
  const cuts = [cl(8), cutE(164)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <Sky top="#7a8494" bot="#c8c8c4" id="s8a" />
          <rect x={-100} y={1000} width={1300} height={1000} fill="#8a8a7a" />
          <Cam z={lerp(t, cuts[0], cuts[1], 1, 1.15)} cx={200} cy={1100}>
            {Array.from({ length: 9 }, (_, i) => <At key={i} x={150 + i * 120} y={1260 - i * 22} h={460 - i * 22}><Convict seed={i} capOn={i % 3 !== 1} blink={blinkAt(t, i)} look={-0.6} /></At>)}
            <rect x={-40} y={1180} width={240} height={110} fill="#6a4a2a" stroke={INK} strokeWidth={4} />
            <Contract x={80} y={1150} s={0.3} rot={-8} stamp={lin(t, E(162), E(163), 0, 1)} />
          </Cam>
          <Badge x={540} y={380} k={pop(t, E(161))} text="TENS OF THOUSANDS" s={72} />
          <Badge x={540} y={520} k={pop(t, E(162))} text="SIGNED UP" s={60} bg="#111" />
        </g>
      )}
      {s === 1 && (
        <g transform={`translate(${shake(t, E(168), 0.4, 10)} 0)`}>
          <Sky top="#3a3434" bot="#8a7a6a" id="s8b" />
          <Cam z={lerp(t, cuts[1], E(178) + 0.4, 1.12, 1)} cy={1100}>
            <Block x={-40} y={1400} w={360} h={720} dmg={0.9} dark />
            <Block x={360} y={1400} w={320} h={520} dmg={1} dark />
            <Block x={720} y={1400} w={400} h={640} dmg={0.7} dark />
            <Smoke x={300} y={800} t={t} s={1.2} />
            <Smoke x={820} y={760} t={t + 2} s={1} />
            <Flames x={520} y={1400} w={220} h={200} t={t} />
            <Boom x={200} y={1100} k={lin(t, E(166), E(166) + 0.7, 0, 1)} s={0.9} />
            <Boom x={880} y={1000} k={lin(t, E(170), E(170) + 0.7, 0, 1)} s={0.8} />
            <rect x={-100} y={1400} width={1300} height={600} fill="#2a2622" />
            {[0, 1].map((i) => <At key={i} x={340 + i * 400} y={GROUND + 20} h={520} flip={i === 1}><Fighter seed={i + 3} gear="helmet" blink={blinkAt(t, i)} /></At>)}
          </Cam>
          <Badge x={540} y={300} k={pop(t, E(168))} text="BAKHMUT" s={80} />
          <Counter x={540} y={1300} k={pop(t, E(172))} value={`~${(Math.round(lin(t, E(172), E(178), 0, 20000) / 100) * 100).toLocaleString("en-US")}`} label="KILLED — HIS OWN FIGURE" s={0.85} fg="#ff5a3a" />
        </g>
      )}
      <Vignette o={0.5} />
      <Grain t={t} />
    </Stage>
  );
};

// S9 «Standing among the bodies of his fighters, he screamed at Russia's top generals: "Where is the ammunition?"» — dusk:
// a row of covered bodies, Prigozhin walks along it; the two generals' portraits; he shouts; the frame shakes.
const S9: React.FC = () => {
  const t = useT();
  const cuts = [cl(9), cutE(186), cutE(192)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <Sky top="#2a2228" bot="#8a5a3a" id="s9a" />
          <Cam z={lerp(t, cuts[0], cuts[1], 1, 1.12)} cx={540} cy={1250}>
            <path d="M -100 1100 Q 300 1060 600 1090 T 1200 1070 V 2000 H -100 Z" fill="#3a3228" />
            {Array.from({ length: 6 }, (_, i) => <Covered key={i} x={130 + (i % 3) * 330} y={1330 + Math.floor(i / 3) * 130} s={0.9 - Math.floor(i / 3) * 0.05 + 0.1} />)}
            <Walker t={t} t0={cuts[0]} t1={cuts[1]} x0={-100} x1={420} y0={1250} h={760}><Prigozhin variant="commander" mood="stern" blink={blinkAt(t)} look={0.6} /></Walker>
          </Cam>
          <Badge x={540} y={300} k={pop(t, E(182))} text="HIS FIGHTERS" s={58} bg="#111" />
        </g>
      )}
      {s === 1 && (
        <g>
          <rect width={W} height={H} fill="#2a2a2e" />
          <Photo x={300} y={820} w={380} rot={-5} k={pop(t, E(189))} bg="#8a96a6" label="SHOIGU"><Shoigu mood="neutral" blink={blinkAt(t, 1)} /></Photo>
          <Photo x={780} y={860} w={380} rot={5} k={pop(t, E(190))} bg="#8a96a6" label="GERASIMOV"><Gerasimov blink={blinkAt(t, 2)} /></Photo>
          <Badge x={540} y={330} k={pop(t, E(190))} text="RUSSIA'S TOP GENERALS" s={54} />
        </g>
      )}
      {s === 2 && (
        <g transform={`translate(${shake(t, E(192), 1.2, 12)} ${shake(t, E(195), 0.6, 8)})`}>
          <Sky top="#3a1e1a" bot="#a85a2a" id="s9c" />
          <Cam z={lerp(t, cuts[2], E(195) + 0.6, 1.05, 1.22)} cx={540} cy={800}>
            <At x={540} y={GROUND + 280} h={1300}><Prigozhin variant="commander" mood="stern" blink={0} talk={talkAt(t)} wave={0.3 + 0.08 * Math.sin(t * 12)} /></At>
          </Cam>
          <Bubble x={540} y={330} k={pop(t, E(192))} text="WHERE IS THE AMMUNITION?!" s={48} dir={1} jag />
        </g>
      )}
      <Vignette o={0.55} />
      <Grain t={t} tint="#3a1a10" />
    </Stage>
  );
};

// S10 «Then, in June 2023, he did the unthinkable. His men took a major Russian city without a fight… and headed for
// Moscow.» — A: the date in the night; B: Rostov-on-Don: tanks at the military HQ, people watching; C: the arrow to Moscow.
const S10: React.FC = () => {
  const t = useT();
  const cuts = [cl(10), cutE(204), cutE(214)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <rect width={W} height={H} fill="#0a0c12" />
          <Stars n={40} />
          <YearCard x={540} y={800} k={pop(t, E(198))} text="24 JUNE 2023" s={1.1} />
          <Txt x={540} y={1060} s={90} fill="#fff" stroke="#000" sw={10} o={fade(t, E(202), E(203))}>THE UNTHINKABLE</Txt>
        </g>
      )}
      {s === 1 && (
        <g>
          <Cam z={lerp(t, cuts[1], cuts[2], 1.12, 1)} cx={540} cy={1100}>
            <Sky top="#8ab0d8" bot="#f0ece0" id="s10b" />
            {/* the Southern Military District HQ */}
            <rect x={100} y={600} width={880} height={700} fill="#d8d0b8" stroke={INK} strokeWidth={6} />
            <path d="M 80 600 L 540 480 L 1000 600 Z" fill="#c8c0a8" stroke={INK} strokeWidth={5} />
            {Array.from({ length: 8 }, (_, i) => <rect key={i} x={150 + i * 102} y={680} width={60} height={500} fill="#efe8d4" stroke={INK} strokeWidth={3} />)}
            <g transform="translate(470 360)"><RussiaFlag w={150} t={t} /></g>
            <StreetGround y={1300} />
            <Tank x={350} y={1420} s={0.62} t={0} flag />
            <At x={660} y={GROUND - 10} h={500} flip><RuSoldier seed={1} rifle={false} blink={blinkAt(t, 2)} look={-0.5} /></At>
            <At x={800} y={GROUND} h={520}><Fighter seed={1} gear="mask" blink={blinkAt(t)} /></At>
            <At x={960} y={GROUND} h={500} flip><Civilian seed={1} kind="woman" mood="smile" wave={0.75} blink={blinkAt(t, 3)} /></At>
            <At x={110} y={GROUND} h={500}><Civilian seed={3} blink={blinkAt(t, 4)} /></At>
          </Cam>
          <Badge x={540} y={300} k={pop(t, E(208))} text="ROSTOV-ON-DON" s={64} bg="#1f3a8a" />
          <Badge x={540} y={440} k={pop(t, E(211))} text="WITHOUT A FIGHT" s={56} />
        </g>
      )}
      {s === 2 && (
        <g>
          <rect width={W} height={H} fill="#9cc0c8" />
          <Cam z={1.7} cx={ROSTOV[0] - 200} cy={ROSTOV[1] + 560 - 140}>
            <Map hi={{ russia: "#e8d8c8", ukraine: "#e6d8b4" }}>
              <MapArrow pts={[ROSTOV, euXY(39.2, 51.7), MSK]} k={lin(t, cuts[2], E(217) + 0.3, 0, 1)} color="#141414" w={12} />
              <MapPin x={ROSTOV[0]} y={ROSTOV[1]} k={1} label="ROSTOV" side="left" color="#141414" />
              <MapPin x={MSK[0]} y={MSK[1]} k={pop(t, E(217))} label="MOSCOW" side="up" s={1.1} />
            </Map>
          </Cam>
          <Badge x={540} y={300} k={pop(t, E(215))} text="NEXT: MOSCOW" s={64} />
        </g>
      )}
      <Vignette o={0.45} />
      <Grain t={t} />
    </Stage>
  );
};

// S11 «Putin went on TV and called it treason — a stab in the back.» — a living room at morning, the old TV with Putin;
// TREASON stamps across the screen; then a knife-in-the-back card.
const S11: React.FC = () => {
  const t = useT();
  const cuts = [cl(11), cutE(226)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      <Cam z={s === 0 ? lerp(t, cuts[0], cuts[1], 1, 1.25) : 1.25} cx={540} cy={860}>
        <rect width={W} height={H} fill="#5a5048" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${i * 120} 0 V 1300`} stroke="#4e463e" strokeWidth={30} />)}
        <rect x={0} y={1300} width={W} height={700} fill="#4a3a2e" />
        <rect x={180} y={1200} width={720} height={100} fill="#6a4a30" stroke={INK} strokeWidth={5} />
        <TVSet x={540} y={860} w={640} id="s11tv">
          <rect width={640} height={460} fill="#2a3a6a" />
          <g transform="translate(470 40)"><RussiaFlag w={130} t={t} pole={false} /></g>
          <Crop x={120} y={30} w={400} h={430} top={60}><Putin mood="stern" blink={blinkAt(t)} talk={talkAt(t)} /></Crop>
          <rect x={0} y={400} width={640} height={60} fill="#c4161c" />
          <text x={320} y={442} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={36} fill="#fff">PUTIN ADDRESSES THE NATION</text>
        </TVSet>
      </Cam>
      <Stamp x={540} y={840} k={lin(t, E(225), E(225) + 0.25, 0, 1)} text="TREASON" s={150} />
      {s === 1 && <Badge x={540} y={1340} k={pop(t, E(227))} text="“A STAB IN THE BACK”" s={60} bg="#111" />}
      <Flash t={t} at={E(225)} d={0.15} color="#c4161c" />
      <Vignette o={0.45} />
      <Grain t={t} />
    </Stage>
  );
};

// S12 «About two hundred kilometers from Moscow… Prigozhin turned around. A deal: exile to Belarus, and the charges
// dropped.» — A: the road sign MOSCOW 200 km, the column stops and turns back; B: the map: Belarus; Lukashenko on the
// phone; CHARGES DROPPED.
const S12: React.FC = () => {
  const t = useT();
  const cuts = [cl(12), cutE(240)];
  const s = shotOf(t, cuts);
  const turn = t > E(238) + 0.1;
  return (
    <Stage>
      {s === 0 && (
        <g>
          <Cam z={lerp(t, cuts[0], cuts[1], 1, 1.08)} cx={540} cy={1100}>
            <Sky top="#8aa0b8" bot="#ece4d0" id="s12a" />
            <Clouds t={t} y={320} o={0.6} speed={8} />
            <Highway y={1180} t={t} speed={turn ? -200 : 300 * (1 - lin(t, E(235), E(237), 0, 1))} />
            <RoadSign x={860} y={1180} km="200 КМ" s={1.1} />
            <Tank x={turn ? 520 : 420} y={1370} s={0.72} t={t} flag flip={turn} />
          </Cam>
          <Counter x={540} y={330} k={pop(t, E(232))} value="200 KM" label="FROM MOSCOW" s={0.85} />
          <Badge x={540} y={1340} k={pop(t, E(238))} text="HE TURNED AROUND" s={58} />
        </g>
      )}
      {s === 1 && (
        <g>
          <rect width={W} height={H} fill="#9cc0c8" />
          <Cam z={1.6} cx={MINSK[0] + 60} cy={MINSK[1] + 560 - 60}>
            <Map hi={{ belarus: t > E(243) ? "#8ac07a" : "#e6d8b4", russia: "#e8d8c8" }}>
              <MapPin x={MINSK[0]} y={MINSK[1]} k={pop(t, E(244))} label="BELARUS" side="up" s={1.1} color="#2a8a4a" />
            </Map>
          </Cam>
          <At x={830} y={GROUND} h={720} flip><Lukashenko mood="smile" blink={blinkAt(t)} talk={talkAt(t) * 0.5} wave={0.62} /></At>
          {/* the phone at his ear */}
          <rect x={872} y={GROUND - 600} width={34} height={70} rx={8} fill="#1a1a1e" stroke={INK} strokeWidth={3} />
          <Badge x={540} y={300} k={pop(t, E(241))} text="A DEAL" s={70} bg="#1f3a8a" />
          <Stamp x={540} y={1380} k={lin(t, E(247), E(247) + 0.25, 0, 1)} text="CHARGES DROPPED" s={66} rot={-6} color="#2a8a4a" />
        </g>
      )}
      <Vignette o={0.4} />
      <Grain t={t} />
    </Stage>
  );
};

// S13 «Two months later — to the day — his private jet fell from the sky. All ten people on board were killed.» — A: the
// calendar flips 24 JUNE → 23 AUGUST; B: the jet in a calm sky, then it falls; C: a field with smoke, the toll.
const S13: React.FC = () => {
  const t = useT();
  const cuts = [cl(13), cutE(255), cutE(262)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <rect width={W} height={H} fill="#1a1c22" />
          <g transform={`translate(540 860) scale(${pop(t, cuts[0] + 0.02, 0.4)})`}>
            <rect x={-280} y={-300} width={560} height={600} rx={24} fill="#f4f2ec" stroke={INK} strokeWidth={6} />
            <rect x={-280} y={-300} width={560} height={150} rx={24} fill="#c4161c" stroke={INK} strokeWidth={6} />
            <Txt x={0} y={-196} s={80} fill="#fff">{t > E(252) ? "AUGUST" : "JUNE"}</Txt>
            <Txt x={0} y={120} s={300}>23</Txt>
            <Txt x={0} y={240} s={56} fill="#6a6a6a">2023</Txt>
          </g>
          <Badge x={540} y={300} k={pop(t, E(252))} text="EXACTLY 2 MONTHS LATER" s={54} />
        </g>
      )}
      {s === 1 && (
        <g>
          <Sky top="#6a9ad0" bot="#e8f0f4" id="s13b" />
          <Clouds t={t} y={400} o={0.8} speed={40} />
          <Clouds t={t + 5} y={1000} o={0.6} speed={60} />
          <BizJet x={lin(t, cuts[1], E(258), 300, 560)} y={700} s={1.1} t={t} fall={lin(t, E(258), cuts[2] + 0.2, 0, 0.7)} />
          <Fireball x={lin(t, cuts[1], E(258), 300, 560) + 40} y={680} k={lin(t, E(258) - 0.1, E(258) + 0.6, 0, 1)} s={0.8} />
          <Badge x={540} y={300} k={pop(t, E(256))} text="HIS PRIVATE JET" s={60} bg="#1f3a8a" />
        </g>
      )}
      {s === 2 && (
        <g>
          <Sky top="#8a9098" bot="#d8d4c8" id="s13c" />
          <Cam z={lerp(t, cuts[2], cuts[2] + 2.5, 1, 1.1)} cy={1100}>
            <path d="M -100 1100 Q 300 1060 600 1090 T 1200 1070 V 2000 H -100 Z" fill="#7a8a4a" />
            <Smoke x={560} y={1060} t={t} s={1.4} color="#2e2a2a" />
            <Flames x={560} y={1120} w={260} h={140} t={t} />
            {[0, 1, 2].map((i) => <path key={i} d={`M ${380 + i * 160} ${1140 + (i % 2) * 20} l 60 -10 l 30 20 l -70 8 Z`} fill="#c8c8cc" stroke={INK} strokeWidth={3} />)}
          </Cam>
          <Badge x={540} y={300} k={pop(t, cuts[2] + 0.05)} text="TVER REGION, RUSSIA" s={54} bg="#111" />
          <Counter x={540} y={1340} k={pop(t, E(263))} value="10 DEAD" label="NO SURVIVORS" s={0.85} fg="#ff5a3a" />
        </g>
      )}
      <Vignette o={0.45} />
      <Grain t={t} />
    </Stage>
  );
};

// S14 «The Kremlin denied any role. Putin said he was a man who had "made serious mistakes."» — A: the Kremlin, DENIED;
// B: Putin at a desk, his words on a quote card.
const S14: React.FC = () => {
  const t = useT();
  const cuts = [cl(14), cutE(274)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <Cam z={lerp(t, cuts[0], cuts[1], 1.1, 1)} cx={540} cy={1000}>
            <Sky top="#3a4258" bot="#a8a0a0" id="s14a" />
            <Clouds t={t} y={300} color="#8a8c90" o={0.6} speed={20} />
            <Kremlin y={1400} />
            <rect x={-100} y={1400} width={1300} height={600} fill="#4a4a4e" />
          </Cam>
          <Badge x={540} y={300} k={pop(t, E(270))} text="THE KREMLIN" s={64} bg="#1f3a8a" />
          <Stamp x={540} y={760} k={lin(t, E(271), E(271) + 0.25, 0, 1)} text="DENIED ANY ROLE" s={80} />
        </g>
      )}
      {s === 1 && (
        <g>
          <Cam z={lerp(t, cuts[1], cuts[1] + 3, 1, 1.08)} cy={900}>
            <rect width={W} height={H} fill="#e8e2d4" />
            {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${i * 150} 0 V 1300`} stroke="#d8d0c0" strokeWidth={40} />)}
            <g transform="translate(780 420)"><RussiaFlag w={180} t={t} /></g>
            <At x={480} y={1420} h={960}><Putin mood="neutral" blink={blinkAt(t)} talk={t > E(275) ? talkAt(t) * 0.6 : 0} /></At>
            <rect x={-20} y={1300} width={1120} height={700} fill="#5a3a24" stroke={INK} strokeWidth={6} />
          </Cam>
          <g transform={`translate(540 1440) scale(${pop(t, E(282))})`}>
            <rect x={-440} y={-110} width={880} height={200} rx={20} fill="#111" stroke="#ffcc33" strokeWidth={6} />
            <Txt x={0} y={20} s={84} fill="#fff">“MADE SERIOUS MISTAKES”</Txt>
            <Txt x={0} y={74} s={34} fill="#ffcc33">— VLADIMIR PUTIN</Txt>
          </g>
        </g>
      )}
      <Vignette o={0.45} />
      <Grain t={t} />
    </Stage>
  );
};

// ── SQ «A rebel who told the truth… or just another warlord? Tell us what you think.» — the end question, spoken only:
// the frame splits; left, the angry man who shouted at the generals (warm light); right, the warlord with the skull flag
// and the burning city (dark); the split line sways from "or".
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
        <g transform={`translate(${inL} 0)`}><At x={300} y={GROUND} h={760}><Prigozhin variant="commander" mood="stern" blink={blinkAt(t)} talk={t < q2 ? talkAt(t) * 0.6 : 0} look={0.3} /></At></g>
      </g>
      <g clipPath="url(#sqR)">
        <Sky top="#0e0c10" bot="#4a2a1e" id="sqB" />
        <Block x={560} y={GROUND} w={260} h={560} dmg={1} dark />
        <Block x={840} y={GROUND} w={260} h={420} dmg={0.8} dark />
        <Flames x={760} y={GROUND} w={260} h={200} t={t} o={0.8} />
        <Smoke x={800} y={1000} t={t} s={0.8} color="#2a2424" o={0.7} />
        <g transform="translate(680 520)"><WagnerFlag w={220} t={t} /></g>
        <rect x={0} y={GROUND - 20} width={W} height={H} fill="#1e1a18" />
        <g transform={`translate(${inR} 0)`}><At x={800} y={GROUND} h={720}><Fighter seed={1} gear="mask" blink={blinkAt(t, 2)} /></At></g>
      </g>
      <path d={`M ${mid + 80} -10 L ${mid - 80} ${H + 10}`} stroke="#ffcc33" strokeWidth={10} />
      <Vignette o={0.45} />
      <Grain t={t} />
    </Stage>
  );
};

const SCENE_LIST: React.FC[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14];
const STARTS = [...SCENE_LIST.map((_, k) => cl(k)), cutE(QSTART), PRG_END];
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
    if (w[0] >= PRG_END - 0.01) break;
    cur.push(w);
    if (/[,.:;?!…—"]$/.test(w[2]) || cur.length >= 3 || w[1] - cur[0][0] > 1.1) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, a: Math.max(0, c.a - 0.05), b: i + 1 < out.length ? Math.min(out[i + 1].a - 0.05, c.b + 1.2) : Math.min(PRG_END, c.b + 0.6) }));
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

export const PrigozhinEN: React.FC<{ withAudio: boolean; noCaptions?: boolean }> = ({ withAudio, noCaptions }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    {!noCaptions && <Captions />}
    {withAudio && <Audio src={staticFile("vo-en-prigozhin/prigozhin-en-narration.mp3")} />}
  </AbsoluteFill>
);
export const PRG_AUDIO_LEN = AUDIO_LEN;
