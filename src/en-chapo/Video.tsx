import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Chapo, Guard, Marine, Worker } from "./cast";
import { Bulb, CCTV, Cell, Clapper, Clover, LaundryCart, Monitors, RailBike, Supermax, TunnelView } from "./props";
import { Bars } from "../en-ceausescu/props";
import { INK, Place, WCDefs } from "../en-hitler/props";
import { AUDIO_LEN, WORDS } from "./words";

// English El Chapo short (YouTube/Instagram, ~34 s, no ending card: it loops). Hook on the 2015 shower escape, the
// tunnel, the 2001 laundry cart, the 2016 recapture, ADX. Narration: Christian (ElevenLabs), public/vo-en-chapo/.
// Word j starts at WORDS[j][0]; LINES[k] = first word of scene k; in-scene hard cuts on word boundaries (cutE).
const W = 1080, H = 1920;
const FPS = 30;
const E = (j: number) => WORDS[j][0];
const cutE = (j: number) => (j === 0 ? 0 : Math.max(WORDS[j - 1][1] + 0.05, WORDS[j][0] - 0.03));
const LINES = [0, 14, 33, 50, 64, 87];
const cl = (k: number) => cutE(LINES[k]);
// the picture stops 0.03 s before "Subscribe…" (found by its text); the YouTube ending card follows
const SUB = WORDS.findIndex((w) => w[2].startsWith("Subscribe"));
const QSTART = WORDS.findIndex((w) => w[2].startsWith("Genius"));
const QOR = WORDS.findIndex((w, i) => i > QSTART && w[2] === "or");
// no ending card on this short: the picture runs to the end of the narration (Subscribe line included) and loops
export const CH_END = AUDIO_LEN + 0.05;
export const CH_FRAMES = Math.round(CH_END * FPS);
const fr = (t: number) => Math.min(CH_FRAMES, Math.round(t * FPS));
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
    {["#006847", "#f4f4f0", "#ce1126"].map((c, i) => <rect key={c} x={-text.length * 26 - 70 + ((text.length * 52 + 140) * i) / 3} y={44} width={(text.length * 52 + 140) / 3} height={16} fill={c} />)}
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
// a photo print (polaroid) with a portrait inside; sepia for the old ones
const Sky: React.FC<{ top: string; bot: string; id: string }> = ({ top, bot, id }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs><rect x={-300} y={-300} width={W + 600} height={H + 600} fill={`url(#${id})`} /></g>
);
const Stars: React.FC<{ n?: number }> = ({ n = 60 }) => (
  <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={(i * 211) % W} cy={(i * 97) % 1100} r={1.5 + (i % 3)} fill="#fff" opacity={0.35 + (i % 5) * 0.12} />)}</g>
);


// the cell on CCTV: he walks to the shower and disappears behind its half-wall (also the loop bridge at the end)
const CellShot: React.FC<{ t: number; walk0: number; walk1: number }> = ({ t, walk0, walk1 }) => {
  const x = lin(t, walk0, walk1, 330, 880);
  const behind = lin(t, walk1 - 0.15, walk1 + 0.5, 0, 1);
  return (
    <g>
      <Cam z={1.06} cx={540} cy={1000}>
        <Cell />
        <defs><clipPath id="showerClip"><rect x={-200} y={-200} width={1480} height={1200 + 200 - behind * 0} /></clipPath></defs>
        <g clipPath={behind > 0 ? "url(#showerClip)" : undefined}>
          <g transform={`translate(0 ${behind * 260})`} opacity={1 - Math.max(0, behind - 0.7) / 0.3}>
            <At x={x} y={1180} h={470} flip={false}><Chapo variant="inmate" blink={blinkAt(t)} look={0.6} /></At>
          </g>
        </g>
        <rect x={720} y={1000} width={340} height={180} fill="#a8aca8" stroke={INK} strokeWidth={6} />
      </Cam>
      <CCTV t={t} stamp="11-07-2015  20:52" />
    </g>
  );
};

// S0 hook «The guards watched him walk into his shower… and never saw him come out.» — A: the CCTV of the cell, he walks
// behind the shower wall; B: the control room, the guard stares at an empty shower.
const S0: React.FC = () => {
  const t = useT();
  const cuts = [0, cutE(8)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <CellShot t={t} walk0={0} walk1={E(7) + 0.3} />
          <Txt x={540} y={330} s={96} fill="#fff" stroke="#000" sw={14}>WATCH THE SHOWER</Txt>
        </g>
      )}
      {s === 1 && (
        <g>
          <Cam z={lerp(t, cuts[1], E(13) + 0.4, 1, 1.12)} cx={540} cy={900}>
            <rect width={W} height={H} fill="#1c2026" />
            <Monitors x={540} y={760} s={1.25}>
              <g transform="scale(0.176)"><Cell /></g>
            </Monitors>
            <rect x={0} y={1100} width={W} height={900} fill="#2a2a30" />
            <At x={300} y={GROUND} h={760}><Guard seed={1} mood={t > E(12) ? "scared" : "neutral"} blink={blinkAt(t)} look={0.6} /></At>
            <At x={780} y={GROUND} h={760}><Guard seed={0} mood={t > E(12) ? "scared" : "neutral"} blink={blinkAt(t, 3)} look={-0.6} /></At>
          </Cam>
          <Txt x={540} y={330} s={96} fill="#fff" stroke="#000" sw={14}>THE SHOWER IS EMPTY</Txt>
          <Badge x={540} y={460} k={pop(t, E(12))} text="HE NEVER CAME OUT" s={60} />
        </g>
      )}
      <Vignette o={0.5} />
      <Grain t={t} o={0.09} />
    </Stage>
  );
};

// S1 «Under the floor was a tunnel — almost a mile long, with lights, fresh air… and a motorcycle on rails.» — A: the hole
// under the shower, the camera drops in; B: down the tunnel's length, lights and air; C: side view, the rail motorbike.
const S1: React.FC = () => {
  const t = useT();
  const cuts = [cl(1), cutE(19), cutE(28)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <Cam z={lerp(t, cuts[0], cuts[1], 1, 2.2)} cx={890} cy={lerp(t, cuts[0], cuts[1], 1080, 1150)}>
            <Cell />
            <rect x={720} y={1000} width={340} height={180} fill="#a8aca8" stroke={INK} strokeWidth={6} />
            <path d="M 820 1150 L 960 1150 L 940 1200 L 840 1200 Z" fill="#0a0806" stroke={INK} strokeWidth={5} />
            <path d="M 850 1150 V 1300 M 930 1150 V 1300" stroke="#4a3a2a" strokeWidth={6} opacity={0} />
          </Cam>
          <Badge x={540} y={330} k={pop(t, E(15))} text="A HOLE UNDER THE SHOWER" s={56} />
        </g>
      )}
      {s === 1 && (
        <g>
          <TunnelView t={t} lit={fade(t, E(25) - 0.2, E(25) + 0.1) * 0.85 + 0.15} air={fade(t, E(26), E(26) + 0.3)} />
          <Counter x={540} y={330} k={pop(t, E(22))} value="1.5 KM" label="≈ ONE MILE" s={0.9} />
          <Badge x={300} y={560} k={pop(t, E(25))} text="LIGHTS" s={54} bg="#c88a1a" />
          <Badge x={800} y={680} k={pop(t, E(26))} text="FRESH AIR" s={54} bg="#1f6a8a" />
        </g>
      )}
      {s === 2 && (
        <g>
          <rect width={W} height={H} fill="#1a120c" />
          <rect x={0} y={600} width={W} height={760} fill="#4a3424" />
          {Array.from({ length: 8 }, (_, i) => { const x = ((i * 220 - (t - cuts[2]) * 900) % 1760 + 1760) % 1760 - 300; return <g key={i}><path d={`M ${x} 600 V 1360 M ${x - 40} 640 H ${x + 40}`} stroke="#7a5a3a" strokeWidth={22} /><circle cx={x} cy={680} r={16} fill="#ffe08a" /><circle cx={x} cy={680} r={60} fill="#ffcc66" opacity={0.15} /></g>; })}
          <rect x={0} y={700} width={W} height={34} fill="#9aa4a8" stroke={INK} strokeWidth={4} />
          <rect x={0} y={1290} width={W} height={18} fill="#8a8a90" />
          <g transform={`translate(${lerp(t, cuts[2], E(32) + 0.4, -100, 0)} 0)`}>
            <At x={540} y={1250} h={500} rot={8}><Chapo variant="inmate" mood="smile" blink={blinkAt(t)} look={0.6} /></At>
            <RailBike x={560} y={1250} s={1.1} t={t} />
          </g>
          <rect x={0} y={0} width={W} height={600} fill="#120c08" />
          <rect x={0} y={1360} width={W} height={600} fill="#120c08" />
          <Badge x={540} y={330} k={pop(t, E(30))} text="A MOTORCYCLE ON RAILS" s={60} />
        </g>
      )}
      <Vignette o={0.5} />
      <Grain t={t} />
    </Stage>
  );
};

// S2 «This was Joaquín "El Chapo" Guzmán, boss of the Sinaloa Cartel. And it was his second escape.» — A: the boss with
// his name; B: ESCAPE #2.
const S2: React.FC = () => {
  const t = useT();
  const cuts = [cl(2), cutE(44)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <Sky top="#c86a2a" bot="#f8d890" id="s2sky" />
          <g transform="translate(540 1000)" opacity={0.3}>{Array.from({ length: 16 }, (_, i) => <path key={i} d="M 0 0 L -60 -1100 L 60 -1100 Z" fill="#fff4c0" transform={`rotate(${i * 22.5 + t * 5})`} />)}</g>
          <path d="M -40 1250 L 200 1050 L 420 1200 L 700 980 L 1120 1220 V 2000 H -40 Z" fill="#8a5a3a" />
          <Cam z={lerp(t, cuts[0], cuts[1], 1.1, 1)} cx={540} cy={1100}>
            <At x={540} y={GROUND} h={800}><Chapo variant="boss" mood="smile" blink={blinkAt(t)} look={0.2} /></At>
          </Cam>
          <NameCard x={540} y={330} k={pop(t, E(35))} name="JOAQUÍN “EL CHAPO” GUZMÁN" />
          <Badge x={540} y={480} k={pop(t, E(39))} text="BOSS · SINALOA CARTEL" s={56} bg="#006847" />
        </g>
      )}
      {s === 1 && (
        <g>
          <rect width={W} height={H} fill="#141214" />
          <Txt x={540} y={760} s={150} fill="#fff">ESCAPE</Txt>
          <Txt x={540} y={1180} s={460} fill="#ffcc33" stroke="#000" sw={20} o={fade(t, E(48), E(48) + 0.12)}>#2</Txt>
          <Txt x={540} y={1180} s={460} fill="#555" o={1 - fade(t, E(48), E(48) + 0.12)}>#1</Txt>
        </g>
      )}
      <Vignette o={0.45} />
      <Grain t={t} />
    </Stage>
  );
};

// S3 «In 2001, he reportedly slipped out of another prison… hidden in a laundry cart.» — the cart rolls out of the gate;
// his cap peeks out of the laundry.
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3);
  const x = lin(t, a, E(63) + 0.4, 160, 760);
  return (
    <Stage>
      <Sky top="#8ab0d0" bot="#eae6da" id="s3sky" />
      <rect x={0} y={700} width={W} height={760} fill="#c8c0aa" stroke={INK} strokeWidth={6} />
      <path d="M 0 700 H 1080" stroke="#5a5a5e" strokeWidth={8} />
      {Array.from({ length: 22 }, (_, j) => <circle key={j} cx={j * 50} cy={680} r={18} fill="none" stroke="#5a5a5e" strokeWidth={4} />)}
      <rect x={380} y={820} width={360} height={640} fill="#3a3a40" stroke={INK} strokeWidth={6} />
      <Txt x={540} y={790} s={44} fill="#2a2a2e">PUENTE GRANDE · JALISCO</Txt>
      <rect x={0} y={1440} width={W} height={600} fill="#8a8478" />
      <Cam z={lerp(t, a, E(63) + 0.4, 1, 1.12)} cx={x} cy={1200}>
        <At x={x - 300} y={GROUND} h={700}><Worker blink={blinkAt(t)} look={0.6} /></At>
        <LaundryCart x={x} y={GROUND} s={0.9} peek={fade(t, E(59), E(59) + 0.3) * (1 - fade(t, E(62), E(62) + 0.3))} t={t} />
      </Cam>
      <YearCard x={540} y={330} k={pop(t, E(51))} text="2001" />
      <Badge x={540} y={480} k={pop(t, E(53))} text="REPORTEDLY" s={46} bg="#5a5a5e" />
      <Badge x={540} y={1340} k={pop(t, E(62))} text="HIDDEN IN A LAUNDRY CART" s={54} />
      <Vignette o={0.4} />
      <Grain t={t} tint="#4a3a1a" o={0.05} />
    </Stage>
  );
};

// S4 «Six months after the tunnel, Mexican marines caught him again— partly because he was trying to make a movie about
// his own life.» — A: January 2016, marines with him in his undershirt; B: the clapperboard, his own biopic.
const S4: React.FC = () => {
  const t = useT();
  const cuts = [cl(4), cutE(74)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g transform={`translate(${shake(t, E(71), 0.35, 10)} 0)`}>
          <rect width={W} height={H} fill="#1a1e2a" />
          <Stars n={30} />
          <rect x={60} y={700} width={960} height={760} fill="#6a6a6e" stroke={INK} strokeWidth={6} />
          {[0, 1, 2].map((i) => <rect key={i} x={140 + i * 300} y={800} width={180} height={140} fill="#ffe08a" opacity={0.6} stroke={INK} strokeWidth={5} />)}
          <rect x={0} y={1440} width={W} height={600} fill="#2a2a2e" />
          <Cam z={lerp(t, cuts[0], cuts[1], 1, 1.1)} cx={540} cy={1150}>
            <At x={200} y={GROUND} h={760}><Marine seed={0} blink={blinkAt(t)} look={0.6} /></At>
            <At x={880} y={GROUND} h={760}><Marine seed={1} blink={blinkAt(t, 3)} look={-0.6} /></At>
            <At x={540} y={GROUND} h={600}><Chapo variant="caught" mood="stern" blink={blinkAt(t, 2)} /></At>
          </Cam>
          <Flash t={t} at={E(71)} d={0.2} />
          <YearCard x={540} y={330} k={pop(t, E(64))} text="JAN 2016" s={0.9} />
          <Badge x={540} y={480} k={pop(t, E(70))} text="CAUGHT BY MEXICAN MARINES" s={50} bg="#006847" />
        </g>
      )}
      {s === 1 && (
        <g>
          <rect width={W} height={H} fill="#22202a" />
          <g transform="translate(540 820)" opacity={0.25}>{Array.from({ length: 12 }, (_, i) => <path key={i} d="M 0 0 L -80 -1100 L 80 -1100 Z" fill="#fff" transform={`rotate(${i * 30 + t * 8})`} />)}</g>
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={((i * 220 - (t - cuts[1]) * 120) % 1320 + 1320) % 1320 - 220} y={1180} width={200} height={150} fill="#111" stroke="#333" strokeWidth={4} />)}
          <Clapper x={540} y={820} s={1.3} rot={-4} open={1 - lin(t, E(82), E(82) + 0.12, 0, 1)} title="EL CHAPO: THE MOVIE" />
          <Badge x={540} y={330} k={pop(t, E(81))} text="A MOVIE ABOUT HIS OWN LIFE" s={54} />
          <Txt x={540} y={1260} s={56} fill="#fff" stroke="#000" sw={8} o={fade(t, E(75), E(75) + 0.2)}>HIS CALLS HELPED TRACK HIM</Txt>
        </g>
      )}
      <Vignette o={0.5} />
      <Grain t={t} />
    </Stage>
  );
};

// S5 «Today he sits in America's toughest prison. For life.» — A: ADX Florence in the Colorado mountains; B: the narrow
// cell, LIFE stamped.
const S5: React.FC = () => {
  const t = useT();
  const cuts = [cl(5), cutE(94)];
  const s = shotOf(t, cuts);
  return (
    <Stage>
      {s === 0 && (
        <g>
          <Sky top="#8aa4c0" bot="#e8ecee" id="s5sky" />
          <Cam z={lerp(t, cuts[0], cuts[1], 1.12, 1)} cx={540} cy={1100}><Supermax y={1300} /></Cam>
          <Badge x={540} y={330} k={pop(t, E(88))} text="ADX FLORENCE · COLORADO" s={56} bg="#1f3a8a" />
          <Txt x={540} y={480} s={66} fill="#fff" stroke="#000" sw={10} o={fade(t, E(91), E(91) + 0.2)}>“THE ALCATRAZ OF THE ROCKIES”</Txt>
        </g>
      )}
      {s === 1 && (
        <g>
          <rect width={W} height={H} fill="#b8b6ae" />
          <rect x={500} y={520} width={80} height={460} fill="#d8e4ec" stroke={INK} strokeWidth={6} />
          <rect x={0} y={1300} width={W} height={700} fill="#8e8c84" />
          <rect x={120} y={1180} width={520} height={140} fill="#c8c6be" stroke={INK} strokeWidth={6} />
          <At x={380} y={1300} h={560}><Chapo variant="adx" mood="neutral" blink={blinkAt(t)} look={-0.3} /></At>
          <Bars x={0} y={0} w={W} h={H} n={8} />
          <Stamp x={540} y={560} k={lin(t, E(95), E(95) + 0.2, 0, 1)} text="FOR LIFE" s={150} />
        </g>
      )}
      <Vignette o={0.5} />
      <Grain t={t} />
    </Stage>
  );
};

// SQ «Genius… or just lucky? Tell us what you think.» — split: genius (the bulb, the tunnel plan) or lucky (clover); the
// line sways from "or".
const SQ: React.FC = () => {
  const t = useT();
  const a = cutE(QSTART);
  const q2 = E(QOR);
  const mid = 540 + Math.sin((t - a) * 1.6) * 40 * fade(t, q2, q2 + 0.4);
  const inR = lerp(t, q2 - 0.1, q2 + 0.4, 400, 0);
  return (
    <Stage>
      <defs>
        <clipPath id="sqL"><path d={`M -10 -10 H ${mid + 80} L ${mid - 80} ${H + 10} H -10 Z`} /></clipPath>
        <clipPath id="sqR"><path d={`M ${mid + 80} -10 H ${W + 10} V ${H + 10} H ${mid - 80} Z`} /></clipPath>
      </defs>
      <g clipPath="url(#sqL)">
        <rect width={W} height={H} fill="#1c3a6a" />
        {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M ${i * 60} 0 V ${H} M 0 ${i * 100} H ${W}`} stroke="#4a6a9a" strokeWidth={2} />)}
        <path d="M 60 1100 H 500 V 1250" stroke="#f2f4f8" strokeWidth={8} strokeDasharray="30 20" fill="none" />
        <Bulb x={280} y={680} s={1.2} glow={0.6 + 0.4 * Math.sin(t * 6)} />
        <Txt x={280} y={430} s={110} fill="#fff" stroke="#000" sw={12}>GENIUS?</Txt>
        <At x={280} y={GROUND} h={560}><Chapo variant="boss" mood="smile" blink={blinkAt(t)} look={0.5} /></At>
      </g>
      <g clipPath="url(#sqR)">
        <rect width={W} height={H} fill="#2a6a2a" />
        <g transform={`translate(${inR} 0)`}>
          <Clover x={810} y={700} s={1.2} rot={t * 20} />
          <Txt x={810} y={430} s={110} fill="#fff" stroke="#000" sw={12}>LUCKY?</Txt>
          <At x={810} y={GROUND} h={560} flip><Chapo variant="inmate" mood="scared" blink={blinkAt(t, 3)} look={-0.5} /></At>
        </g>
      </g>
      <path d={`M ${mid + 80} -10 L ${mid - 80} ${H + 10}`} stroke="#ffcc33" strokeWidth={10} />
      <Vignette o={0.45} />
      <Grain t={t} />
    </Stage>
  );
};

// SEND «Subscribe for more history stories.» — back on the CCTV of the cell, as at the start: the video loops seamlessly.
const SEND: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <CellShot t={t} walk0={99} walk1={100} />
      <Vignette o={0.5} />
      <Grain t={t} o={0.09} />
    </Stage>
  );
};

const SCENE_LIST: React.FC[] = [S0, S1, S2, S3, S4, S5];
const STARTS = [...SCENE_LIST.map((_, k) => cl(k)), cutE(QSTART), cutE(SUB), CH_END];
const SCENES: [number, number, React.FC][] = [...SCENE_LIST, SQ, SEND].map((C, k) => [STARTS[k], STARTS[k + 1], C]);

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
    if (w[0] >= CH_END - 0.01) break;
    cur.push(w);
    if (/[,.:;?!…—"]$/.test(w[2]) || cur.length >= 3 || w[1] - cur[0][0] > 1.1) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, a: Math.max(0, c.a - 0.05), b: i + 1 < out.length ? Math.min(out[i + 1].a - 0.05, c.b + 1.2) : Math.min(CH_END, c.b + 0.6) }));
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

export const ChapoEN: React.FC<{ withAudio: boolean; noCaptions?: boolean }> = ({ withAudio, noCaptions }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    {!noCaptions && <Captions />}
    {withAudio && <Audio src={staticFile("vo-en-chapo/chapo-en-narration.mp3")} />}
  </AbsoluteFill>
);
export const CH_AUDIO_LEN = AUDIO_LEN;
