import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, Suit, camoBlobs, torsoPath } from "../en-ceausescu/_ref/SyriaCast";

// Cast for the English Prigozhin video (new: there is no Persian version). Same rig as the other videos: a 400x800 box,
// feet at y≈766, ink outlines; every character takes blink/talk/look/wave/height.
//   Prigozhin — round, heavy head; shaved or very short hair; low, heavy brow ridge; small deep-set dark eyes under
//               hooded lids; wide fleshy nose; long upper lip; thin mouth turned down; strong square jaw; ears out.
//               variant "convict"   — 1981, age 20: short dark hair, thin face, black prison jacket with a name tag;
//                       "hotdog"    — 1990: short receding hair, white apron and paper cap over a cheap sweater;
//                       "chef"      — late 1990s, his restaurant: dark suit, bow tie, white towel over the arm;
//                       "boss"      — the 2010s tycoon: shaved head, dark suit, open collar;
//                       "commander" — 2022–23: shaved head, grey stubble, olive field jacket, plate carrier, radio.
//   Fighter   — a Wagner fighter: multicam, helmet or balaclava, skull patch, rifle (seed changes face/gear).
//   Convict   — a prisoner in the black Russian prison uniform with a cap and white name tag (seed).
//   Shoigu    — defence minister: dark hair, broad face with Asian features (Tuvan), army general's olive uniform.
//   Gerasimov — chief of the general staff: heavy grey face, receding grey hair, peaked cap, olive uniform.
//   Lukashenko — Belarus: bald crown with side hair, thick dark moustache, grey suit.
//   RuSoldier — a regular Russian soldier (green pixel camo, helmet). Civilian — Rostov passers-by (seed).
//   WagnerFlag — black flag with a white skull in a crosshair (no text). Putin and RussiaFlag come from SyriaCast.

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
export type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));
const Box: React.FC<{ height: number; children: React.ReactNode }> = ({ height, children }) => (
  <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>{children}</svg>
);
const Neck: React.FC<{ shade: string; w?: number }> = ({ shade, w = 26 }) => <path d={`M ${200 - w} 356 L ${200 - w} 404 L ${200 + w} 404 L ${200 + w} 356 Z`} fill={shade} stroke={INK} strokeWidth={4} />;
const Ears: React.FC<{ skin: string; y?: number; dx?: number; out?: number }> = ({ skin, y = 272, dx = 92, out = 0 }) => (
  <g>{[200 - dx, 200 + dx].map((x) => {
    const f = x < 200 ? -1 : 1;
    return <g key={x}><ellipse cx={x + f * out} cy={y} rx={15 + out * 0.4} ry={25} fill={skin} stroke={INK} strokeWidth={LINE} transform={`rotate(${f * out} ${x} ${y})`} /><path d={`M ${x + f * out - f * 4} ${y - 11} q ${f * 6} 11 0 22`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} /></g>;
  })}</g>
);
const Nose: React.FC<{ skin: string; y?: number; long?: number; w?: number }> = ({ skin, y = 262, long = 0, w = 1 }) => (
  <path d={`M 196 ${y} C 196 ${y + 24 + long} ${190 - 4 * w} ${y + 40 + long} ${182 - 6 * w} ${y + 54 + long} C ${190 - 2 * w} ${y + 70 + long} ${210 + 2 * w} ${y + 70 + long} ${218 + 6 * w} ${y + 54 + long} C ${210 + 4 * w} ${y + 40 + long} 204 ${y + 24 + long} 204 ${y}`} fill={skin} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
);
const Boots: React.FC<{ color?: string }> = ({ color = "#2a2620" }) => (
  <g>{[[166, 156], [234, 246]].map(([x, fx]) => (
    <g key={x}><path d={`M ${x - 17} 704 L ${x + 17} 704 L ${x + 15} 760 L ${x - 15} 760 Z`} fill={color} stroke={INK} strokeWidth={3} /><ellipse cx={fx} cy={766} rx={26} ry={10} fill={color} stroke={INK} strokeWidth={2} /></g>
  ))}</g>
);
// the skull-in-crosshair patch
const Skull: React.FC<{ x: number; y: number; s?: number; bg?: string; fg?: string }> = ({ x, y, s = 1, bg = "#141414", fg = "#f2f0ea" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={24} fill={bg} stroke={INK} strokeWidth={2.5} />
    <circle r={17} fill="none" stroke={fg} strokeWidth={2} />
    <path d="M -22 0 H -12 M 12 0 H 22 M 0 -22 V -14 M 0 14 V 22" stroke={fg} strokeWidth={2.5} />
    <path d="M -8 -2 C -8 -12 8 -12 8 -2 C 8 4 5 5 5 8 H -5 C -5 5 -8 4 -8 -2 Z" fill={fg} />
    <circle cx={-3.4} cy={-2} r={2.2} fill={bg} /><circle cx={3.4} cy={-2} r={2.2} fill={bg} />
  </g>
);
const RifleAK: React.FC<{ x?: number; y?: number; rot?: number }> = ({ x = 120, y = 600, rot = -24 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d="M -40 -8 L 120 -8 L 128 2 L 120 12 L -40 12 Z" fill="#2a2a2a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M 120 -2 L 200 -2" stroke="#3a3a3a" strokeWidth={7} strokeLinecap="round" />
    <path d="M 40 12 Q 46 44 30 70 L 46 74 Q 64 44 60 12 Z" fill="#1e1e1e" stroke={INK} strokeWidth={3} />
    <path d="M -40 -8 L -110 4 L -110 30 L -40 12 Z" fill="#5a4026" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M 70 12 L 66 36 L 80 36 L 84 12 Z" fill="#5a4026" stroke={INK} strokeWidth={2} />
  </g>
);

// Prigozhin's head --------------------------------------------------------------------------------------------------------
const PrigHead: React.FC<{ age: "young" | "mid" | "old"; hair: "short" | "receding" | "shaved"; mood: Mood; open: number; look: number; talk: number; stubble?: boolean; cap?: boolean }> = ({ age, hair, mood, open, look, talk, stubble, cap }) => {
  const SKIN = "#eec6a4", SHADE = "#cf9e7c", HAIR = "#2e2420";
  const w = age === "young" ? 88 : 100;
  const face = `M 200 116 C ${200 + w * 0.86} 116 ${200 + w} 164 ${200 + w} 236 C ${200 + w} 300 ${200 + w * 0.94} 346 ${200 + w * 0.78} 376 C ${200 + w * 0.6} 404 ${200 + w * 0.32} 414 200 414 C ${200 - w * 0.32} 414 ${200 - w * 0.6} 404 ${200 - w * 0.78} 376 C ${200 - w * 0.94} 346 ${200 - w} 300 ${200 - w} 236 C ${200 - w} 164 ${200 - w * 0.86} 116 200 116 Z`;
  const angry = mood === "stern";
  return (
    <g>
      <Neck shade={SHADE} w={age === "young" ? 24 : 34} />
      <Ears skin={SKIN} dx={w + 2} y={270} out={8} />
      <path d={face} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* hair: dark and short in youth; then receding; finally the shaved head (a faint grey shadow) */}
      {hair === "short" && <path d={`M ${200 - w - 2} 230 C ${200 - w - 8} 150 ${200 - w * 0.4} 104 200 104 C ${200 + w * 0.4} 104 ${200 + w + 8} 150 ${200 + w + 2} 230 C ${200 + w - 8} 196 ${200 + w - 20} 172 ${200 + w - 36} 164 C ${200 + 20} 152 ${200 - 30} 152 ${200 - w + 36} 164 C ${200 - w + 20} 172 ${200 - w + 8} 196 ${200 - w - 2} 230 Z`} fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {hair === "receding" && <path d={`M ${200 - w - 2} 232 C ${200 - w - 8} 170 ${200 - w * 0.5} 112 200 110 C ${200 + w * 0.5} 112 ${200 + w + 8} 170 ${200 + w + 2} 232 C ${200 + w - 6} 200 ${200 + w - 14} 176 ${200 + w - 24} 160 C ${200 + 40} 140 ${200 - 40} 140 ${200 - w + 24} 160 C ${200 - w + 14} 176 ${200 - w + 6} 200 ${200 - w - 2} 232 Z`} fill={HAIR} opacity={0.85} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
      {hair === "shaved" && <g><path d={`M ${200 - w + 4} 210 C ${200 - w} 150 ${200 - w * 0.5} 120 200 120 C ${200 + w * 0.5} 120 ${200 + w} 150 ${200 + w - 4} 210`} fill="none" stroke="#8a7a6e" strokeWidth={10} opacity={0.35} strokeLinecap="round" /><ellipse cx={170} cy={150} rx={40} ry={14} fill="#fff" opacity={0.22} transform="rotate(-14 170 150)" /></g>}
      {/* forehead creases and the heavy brow ridge */}
      {age !== "young" && <path d="M 150 182 Q 200 172 250 182 M 160 198 Q 200 190 240 198" stroke={SHADE} strokeWidth={2.6} fill="none" opacity={0.8} />}
      <path d={`M ${200 - w + 20} 238 Q 200 ${angry ? 236 : 222} ${200 + w - 20} 238`} stroke={SHADE} strokeWidth={5} fill="none" opacity={0.6} />
      <Brow color={hair === "shaved" ? "#6a5a50" : HAIR} y={238} dx={40} w={8} tilt={angry ? 10 : 2} len={26} arch={mood === "scared" ? 12 : 4} />
      {/* small, deep-set dark eyes with hooded lids */}
      <Eyes open={open} px={look * 4} iris="#3a2a20" y={262} dx={40} rx={13} lid={0.6} bags={age !== "young"} mood={mood} />
      {/* wide fleshy nose */}
      <Nose skin={SKIN} y={258} long={6} w={1.9} />
      {/* deep lines from the nose to the mouth; the long upper lip */}
      {age !== "young" && <path d="M 172 322 Q 158 344 166 372 M 228 322 Q 242 344 234 372" stroke={SHADE} strokeWidth={3.6} fill="none" strokeLinecap="round" />}
      {stubble && <path d={`M ${200 - w + 10} 300 C ${200 - w + 20} 380 ${200 - 40} 412 200 412 C ${200 + 40} 412 ${200 + w - 20} 380 ${200 + w - 10} 300 C ${200 + w - 30} 350 ${200 + 30} 344 200 346 C ${200 - 30} 344 ${200 - w + 30} 350 ${200 - w + 10} 300 Z`} fill="#8a8078" opacity={0.28} />}
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={360} w={20} /> : mood === "smile" ? <Mouth m={0} y={360} w={20} mood="smile" /> : (
        <g>
          {/* a thin mouth turned down at the corners */}
          <path d="M 178 364 Q 200 356 222 364" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
          <path d="M 186 374 Q 200 378 214 374" stroke="#b47a66" strokeWidth={3} fill="none" opacity={0.6} strokeLinecap="round" />
        </g>
      )}
      {/* square jaw line */}
      {age !== "young" && <path d={`M ${200 - w * 0.62} 386 Q 200 ${430} ${200 + w * 0.62} 386`} stroke={SHADE} strokeWidth={3} fill="none" opacity={0.5} />}
      {cap && (
        <g>
          {/* paper cap of a street-food seller */}
          <path d="M 116 184 L 136 112 L 264 112 L 284 184 Z" fill="#f6f4ee" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 116 184 H 284" stroke="#c4242e" strokeWidth={10} />
          <path d="M 136 112 L 152 184 M 264 112 L 248 184" stroke="#dcd8ce" strokeWidth={3} />
        </g>
      )}
    </g>
  );
};

// Yevgeny Prigozhin --------------------------------------------------------------------------------------------------------
export const Prigozhin: React.FC<Base & { variant?: "convict" | "hotdog" | "chef" | "boss" | "commander"; mood?: Mood }> = ({ variant = "commander", mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#eec6a4";
  const open = 10 * (1 - cl(blink));
  const v = variant;
  return (
    <Box height={height}>
      {v === "convict" && (
        <g>
          <Legs color="#1e1e22" shoe="#121212" slim />
          <path d={torsoPath(true)} fill="#24242a" stroke={INK} strokeWidth={LINE} />
          <path d="M 176 400 L 200 444 L 224 400" fill="none" stroke={INK} strokeWidth={4} />
          <path d="M 200 444 V 676" stroke={INK} strokeWidth={3} opacity={0.5} />
          <rect x={222} y={470} width={56} height={30} fill="#f2f0e8" stroke={INK} strokeWidth={2.5} />
          <path d="M 230 480 h 40 M 230 490 h 30" stroke="#444" strokeWidth={3} />
          <Arms color="#24242a" skin={SKIN} wave={wave} slim />
        </g>
      )}
      {v === "hotdog" && (
        <g>
          <Legs color="#3a4458" shoe="#2a2420" />
          <path d={torsoPath()} fill="#7a5a4a" stroke={INK} strokeWidth={LINE} />
          <defs><clipPath id="prgH"><path d={torsoPath()} /></clipPath></defs>
          <g clipPath="url(#prgH)">{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M 80 ${440 + i * 40} H 320`} stroke="#6a4a3c" strokeWidth={5} />)}</g>
          <path d="M 140 470 L 260 470 L 270 690 L 130 690 Z" fill="#f6f4ee" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 150 470 L 180 400 M 250 470 L 220 400" stroke="#f6f4ee" strokeWidth={8} />
          <path d="M 160 560 H 240" stroke="#e0b84a" strokeWidth={4} opacity={0.6} />
          <ellipse cx={170} cy={610} rx={14} ry={8} fill="#c8402a" opacity={0.35} />
          <Arms color="#7a5a4a" skin={SKIN} wave={wave} />
        </g>
      )}
      {v === "chef" && (
        <g>
          <Legs color="#1a1a20" />
          <path d={torsoPath()} fill="#1e1e26" stroke={INK} strokeWidth={LINE} />
          <path d="M 170 402 L 200 500 L 230 402 Z" fill="#f6f6f2" stroke={INK} strokeWidth={4} />
          <path d="M 182 418 L 200 428 L 218 418 L 218 438 L 200 428 L 182 438 Z" fill="#111" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M 166 402 L 150 470 L 182 458 L 200 528 Z M 234 402 L 250 470 L 218 458 L 200 528 Z" fill="#14141a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {[560, 610].map((y) => <circle key={y} cx={208} cy={y} r={5} fill="#000" />)}
          <Arms color="#1e1e26" skin={SKIN} wave={wave} cuff="#f6f6f2" />
          {/* white napkin over the right forearm */}
          <path d="M 296 560 L 330 566 L 326 640 L 300 636 Z" fill="#fff" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        </g>
      )}
      {v === "boss" && (
        <g>
          <Legs color="#202430" />
          <Suit jacket="#262a36" lapel="#1e222c" tie="#000" tieless broad />
          <Arms color="#262a36" skin={SKIN} wave={wave} cuff="#f4f4f0" />
        </g>
      )}
      {v === "commander" && (
        <g>
          <Legs color="#5a5a42" shoe="#2a2620" />
          <Boots />
          <defs><clipPath id="prgT"><path d={torsoPath(false, true)} /></clipPath></defs>
          <path d={torsoPath(false, true)} fill="#6a6a4e" stroke={INK} strokeWidth={LINE} />
          <g clipPath="url(#prgT)">{camoBlobs(["#58583e", "#7e7c5a", "#4a4a34"], 3)}</g>
          <path d={torsoPath(false, true)} fill="none" stroke={INK} strokeWidth={LINE} />
          {/* plate carrier with pouches and a radio */}
          <path d="M 122 440 L 278 440 L 284 640 L 116 640 Z" fill="#4a4a36" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {[0, 1, 2].map((i) => <rect key={i} x={134 + i * 46} y={560} width={38} height={64} rx={6} fill="#56563e" stroke={INK} strokeWidth={3} />)}
          <rect x={234} y={460} width={30} height={56} rx={5} fill="#1e1e1e" stroke={INK} strokeWidth={3} /><path d="M 254 460 V 426" stroke="#1e1e1e" strokeWidth={5} strokeLinecap="round" />
          <path d="M 140 404 L 132 440 M 260 404 L 268 440" stroke="#4a4a36" strokeWidth={16} />
          <path d="M 176 398 L 200 430 L 224 398" fill="#6a6a4e" stroke={INK} strokeWidth={4} />
          <Arms color="#6a6a4e" skin={SKIN} wave={wave} />
        </g>
      )}
      <PrigHead age={v === "convict" ? "young" : v === "hotdog" ? "mid" : v === "chef" ? "mid" : "old"} hair={v === "convict" ? "short" : v === "hotdog" || v === "chef" ? "receding" : "shaved"} mood={mood} open={open} look={look} talk={talk} stubble={v === "commander"} cap={v === "hotdog"} />
    </Box>
  );
};

// generic face (fighters, convicts, soldiers, civilians) -------------------------------------------------------------------
const SKINS: [string, string][] = [["#eccaa8", "#d0a884"], ["#f2d6bc", "#d8b496"], ["#d8aa82", "#ba8a64"], ["#e6c0a0", "#c89e7e"]];
const HAIRS = ["#2a1e16", "#6a4a2a", "#a8844e", "#1a1614", "#8a6a4a"];
const Face: React.FC<{ seed: number; mood: Mood; open: number; look: number; talk: number; moustache?: boolean; hair?: "short" | "none" | "long"; beard?: boolean }> = ({ seed, mood, open, look, talk, moustache, hair = "short", beard }) => {
  const [SK, SH] = SKINS[seed % SKINS.length];
  const HR = HAIRS[(seed * 3 + 1) % HAIRS.length];
  const w = 88 + (seed % 3) * 6;
  return (
    <g>
      <Neck shade={SH} w={28} />
      <Ears skin={SK} dx={w + 4} y={278} />
      <path d={`M 200 128 C ${200 + w * 0.8} 128 ${200 + w} 176 ${200 + w} 240 C ${200 + w} 310 ${200 + w * 0.8} 354 ${200 + w * 0.6} 380 C ${200 + w * 0.4} 400 ${200 + w * 0.2} 406 200 406 C ${200 - w * 0.2} 406 ${200 - w * 0.4} 400 ${200 - w * 0.6} 380 C ${200 - w * 0.8} 354 ${200 - w} 310 ${200 - w} 240 C ${200 - w} 176 ${200 - w * 0.8} 128 200 128 Z`} fill={SK} stroke={INK} strokeWidth={LINE} />
      {hair !== "none" && <path d={`M ${200 - w - 4} 240 C ${200 - w - 12} 160 ${200 - w * 0.4} 108 200 108 C ${200 + w * 0.5} 108 ${200 + w + 12} 160 ${200 + w + 4} 240 C ${200 + w - 6} 212 ${200 + w - 14} 196 ${200 + w - 26} 186 C ${200 + w * 0.2} 176 ${200 - w * 0.3} 170 ${200 - w + 20} 188 C ${200 - w + 8} 204 ${200 - w} 222 ${200 - w - 4} 240 Z`} fill={HR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {hair === "long" && <path d={`M ${200 - w - 4} 240 C ${200 - w - 10} 300 ${200 - w} 350 ${200 - w + 16} 380 L ${200 - w + 20} 300 Z M ${200 + w + 4} 240 C ${200 + w + 10} 300 ${200 + w} 350 ${200 + w - 16} 380 L ${200 + w - 20} 300 Z`} fill={HR} stroke={INK} strokeWidth={4} />}
      <Brow color={HR} y={236} dx={40} w={7} tilt={mood === "stern" ? 7 : 2} len={24} arch={5} />
      <Eyes open={open} px={look * 4} iris={["#4a3424", "#4a6a8a", "#3a5a3a", "#2a2018"][seed % 4]} y={266} dx={40} rx={13} mood={mood} />
      <Nose skin={SK} y={264} long={(seed % 3) * 3} w={1 + (seed % 2) * 0.8} />
      {beard && <path d="M 116 300 C 118 364 152 408 200 410 C 248 408 282 364 284 300 C 274 340 252 352 232 354 C 222 346 178 346 168 354 C 148 352 126 340 116 300 Z" fill={HR} opacity={0.9} stroke={INK} strokeWidth={3} />}
      <Mouth m={cl(talk)} y={354} w={18} mood={mood} />
      {moustache && <path d="M 158 340 C 170 326 190 326 200 334 C 210 326 230 326 242 340 C 232 346 216 342 200 340 C 184 342 168 346 158 340 Z" fill={HR} stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
    </g>
  );
};

// a Wagner fighter -----------------------------------------------------------------------------------------------------------
export const Fighter: React.FC<Base & { seed?: number; mood?: Mood; gear?: "helmet" | "mask" | "cap"; rifle?: boolean }> = ({ seed = 0, mood = "stern", gear = "helmet", rifle = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[seed % SKINS.length];
  const open = 10 * (1 - cl(blink));
  const id = `wf${seed}${gear}`;
  return (
    <Box height={height}>
      <Legs color="#6e6a4c" shoe="#2a2620" />
      <Boots />
      <defs><clipPath id={id}><path d={torsoPath()} /></clipPath></defs>
      <path d={torsoPath()} fill="#8a845e" stroke={INK} strokeWidth={LINE} />
      <g clipPath={`url(#${id})`}>{camoBlobs(["#6a6a48", "#a89e72", "#4e4a34", "#7a6a4a"], seed)}</g>
      <path d={torsoPath()} fill="none" stroke={INK} strokeWidth={LINE} />
      <path d="M 120 460 L 280 460 L 284 630 L 116 630 Z" fill="#4e4c38" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={128 + i * 38} y={560} width={30} height={56} rx={5} fill="#5e5c44" stroke={INK} strokeWidth={3} />)}
      <path d="M 140 404 L 132 460 M 260 404 L 268 460" stroke="#4e4c38" strokeWidth={14} />
      <Arms color="#8a845e" skin={SK} wave={wave} />
      <Skull x={96} y={480} s={0.9} />
      {rifle && <RifleAK x={130} y={610} rot={-18} />}
      {gear === "mask" ? (
        <g>
          <Neck shade="#1c1c20" w={28} />
          <path d="M 200 118 C 270 118 300 170 298 240 C 298 310 288 352 268 380 C 248 406 226 414 200 414 C 174 414 152 406 132 380 C 112 352 102 310 102 240 C 100 170 130 118 200 118 Z" fill="#1c1c20" stroke={INK} strokeWidth={LINE} />
          <path d="M 132 242 Q 200 228 268 242 Q 274 268 260 286 Q 200 296 140 286 Q 126 268 132 242 Z" fill={SK} stroke={INK} strokeWidth={4} />
          <Eyes open={open} px={look * 4} iris="#3a3a2a" y={264} dx={38} rx={14} />
        </g>
      ) : (
        <Face seed={seed} mood={mood} open={open} look={look} talk={talk} hair="none" beard={seed % 2 === 1} />
      )}
      {gear === "helmet" && (
        <g>
          <path d="M 96 230 C 90 140 140 96 200 96 C 260 96 310 140 304 230 C 300 238 290 240 282 234 L 118 234 C 110 240 100 238 96 230 Z" fill="#6a6a48" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 110 206 H 290" stroke="#4e4c38" strokeWidth={6} />
          <rect x={176} y={120} width={48} height={22} rx={4} fill="#3a3a2a" stroke={INK} strokeWidth={2.5} />
        </g>
      )}
      {gear === "cap" && (
        <g>
          <path d="M 104 208 C 102 148 150 112 204 112 C 258 112 300 148 296 208 Z" fill="#7a7456" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 104 208 Q 60 216 70 228 Q 140 224 200 216 Z" fill="#5e5a44" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
    </Box>
  );
};

// a prisoner (2022 recruiting) ---------------------------------------------------------------------------------------------
export const Convict: React.FC<Base & { seed?: number; mood?: Mood; capOn?: boolean }> = ({ seed = 0, mood = "neutral", capOn = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[seed % SKINS.length];
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#1e1e22" shoe="#121212" />
      <path d={torsoPath(seed % 2 === 0)} fill="#24242a" stroke={INK} strokeWidth={LINE} />
      <path d="M 176 400 L 200 444 L 224 400" fill="none" stroke={INK} strokeWidth={4} />
      <path d="M 200 444 V 676" stroke={INK} strokeWidth={3} opacity={0.5} />
      <rect x={222} y={470} width={56} height={30} fill="#f2f0e8" stroke={INK} strokeWidth={2.5} />
      <path d="M 230 480 h 40 M 230 490 h 30" stroke="#444" strokeWidth={3} />
      <Arms color="#24242a" skin={SK} wave={wave} slim={seed % 2 === 0} />
      <Face seed={seed + 1} mood={mood} open={open} look={look} talk={talk} hair={capOn ? "none" : "short"} />
      {capOn && (
        <g>
          <path d="M 108 200 C 106 140 150 108 200 108 C 250 108 294 140 292 200 Z" fill="#26262c" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 108 200 Q 200 186 292 200 L 296 216 Q 200 200 104 216 Z" fill="#1a1a1e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
    </Box>
  );
};

// a Russian general's uniform (olive, gold shoulder boards, ribbons)
const GeneralUniform: React.FC<{ skin: string; wave: number }> = ({ skin, wave }) => (
  <g>
    <Legs color="#4a5038" shoe="#111" />
    <path d="M 168 678 L 166 760 M 232 678 L 234 760" stroke="#b8242a" strokeWidth={4} />
    <path d={torsoPath(false, true)} fill="#56603e" stroke={INK} strokeWidth={LINE} />
    <path d="M 170 402 L 200 500 L 230 402 Z" fill="#e8e4d4" stroke={INK} strokeWidth={4} />
    <path d="M 196 426 L 204 426 L 210 500 L 200 512 L 190 500 Z" fill="#3a3f28" stroke={INK} strokeWidth={3} />
    <path d="M 166 402 L 150 470 L 182 458 L 200 528 Z M 234 402 L 250 470 L 218 458 L 200 528 Z" fill="#4e5836" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {[118, 282].map((x) => <g key={x}><rect x={x - 30} y={410} width={60} height={22} rx={4} fill="#d8b44a" stroke={INK} strokeWidth={3} transform={`rotate(${x < 200 ? -12 : 12} ${x} 421)`} /><path d={`M ${x - 4} 421 l 4 -6 l 4 6 l -4 6 Z`} fill="#b8242a" transform={`rotate(${x < 200 ? -12 : 12} ${x} 421)`} /></g>)}
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={238 + (i % 4) * 14} y={490 + Math.floor(i / 4) * 10} width={13} height={9} fill={["#b8242a", "#2a5ab8", "#e8c050", "#2a8a4a"][(i * 3) % 4]} stroke={INK} strokeWidth={1} />)}
    {[560, 610].map((y) => <circle key={y} cx={208} cy={y} r={6} fill="#d8b44a" stroke={INK} strokeWidth={1.5} />)}
    <Arms color="#56603e" skin={skin} wave={wave} />
  </g>
);
const PeakedCap: React.FC<{ y?: number }> = ({ y = 0 }) => (
  <g transform={`translate(0 ${y})`}>
    <path d="M 84 170 C 90 110 150 86 200 86 C 250 86 310 110 316 170 C 290 182 110 182 84 170 Z" fill="#56603e" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
    <path d="M 104 170 H 296 L 292 196 H 108 Z" fill="#b8242a" stroke={INK} strokeWidth={4} />
    <path d="M 108 196 Q 200 236 292 196 Q 200 212 108 196 Z" fill="#111" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 120 198 Q 200 222 280 198" stroke="#d8b44a" strokeWidth={4} fill="none" />
    <circle cx={200} cy={182} r={11} fill="#d8b44a" stroke={INK} strokeWidth={2.5} />
    <path d="M 186 140 l 14 -18 l 14 18 l -14 12 Z" fill="#d8b44a" stroke={INK} strokeWidth={2} />
  </g>
);

// Sergei Shoigu ----------------------------------------------------------------------------------------------------------
export const Shoigu: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e2b48e", SHADE = "#c49470", HAIR = "#1e1a18";
  const open = 7 * (1 - cl(blink));
  return (
    <Box height={height}>
      <GeneralUniform skin={SKIN} wave={wave} />
      <Neck shade={SHADE} w={32} />
      <Ears skin={SKIN} dx={104} y={272} />
      {/* a broad, flat face; wide cheekbones */}
      <path d="M 200 118 C 270 118 306 160 306 232 C 306 296 296 338 272 370 C 252 396 228 408 200 408 C 172 408 148 396 128 370 C 104 338 94 296 94 232 C 94 160 130 118 200 118 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={136} cy={296} rx={26} ry={16} fill="#d8806a" opacity={0.18} /><ellipse cx={264} cy={296} rx={26} ry={16} fill="#d8806a" opacity={0.18} />
      {/* dark hair, combed back and to the side, a little grey at the temples */}
      <path d="M 96 230 C 88 150 136 98 204 98 C 272 98 316 150 304 230 C 298 196 286 174 266 160 C 230 146 172 144 136 160 C 116 174 102 196 96 230 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 100 210 L 108 250 M 300 210 L 292 250" stroke="#8a847e" strokeWidth={8} strokeLinecap="round" />
      <path d="M 130 130 C 170 116 236 116 272 132" stroke="#4a4440" strokeWidth={4} fill="none" />
      <Brow color={HAIR} y={238} dx={44} w={8} tilt={mood === "stern" ? 6 : 1} len={28} arch={3} />
      {/* narrow eyes */}
      <Eyes open={open} px={look * 3} iris="#2a1a12" y={264} dx={44} rx={16} lid={0.5} mood={mood} />
      <Nose skin={SKIN} y={262} long={0} w={1.8} />
      <path d="M 170 320 Q 160 338 168 360 M 230 320 Q 240 338 232 360" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Mouth m={cl(talk)} y={352} w={20} mood={mood} />
    </Box>
  );
};

// Valery Gerasimov -------------------------------------------------------------------------------------------------------
export const Gerasimov: React.FC<Base & { mood?: Mood; cap?: boolean }> = ({ mood = "stern", cap = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#eabca0", SHADE = "#cc9a7e", HAIR = "#9a948c";
  const open = 9 * (1 - cl(blink));
  return (
    <Box height={height}>
      <GeneralUniform skin={SKIN} wave={wave} />
      <Neck shade={SHADE} w={34} />
      <Ears skin={SKIN} dx={102} y={274} />
      {/* heavy face, jowls */}
      <path d="M 200 120 C 268 120 302 164 302 236 C 302 300 300 348 278 382 C 258 410 230 418 200 418 C 170 418 142 410 122 382 C 100 348 98 300 98 236 C 98 164 132 120 200 120 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {!cap && <path d="M 100 230 C 94 170 120 132 150 124 C 130 150 120 186 116 236 Z M 300 230 C 306 170 280 132 250 124 C 270 150 280 186 284 236 Z" fill={HAIR} stroke={INK} strokeWidth={4} />}
      <path d="M 150 186 Q 200 176 250 186" stroke={SHADE} strokeWidth={2.5} fill="none" />
      <Brow color="#6a645c" y={240} dx={40} w={8} tilt={mood === "stern" ? 8 : 2} len={26} arch={3} />
      <Eyes open={open} px={look * 3} iris="#5a6a7a" y={266} dx={40} rx={14} lid={0.5} bags mood={mood} />
      <Nose skin={SKIN} y={262} long={8} w={1.3} />
      <path d="M 168 326 Q 152 350 160 384 M 232 326 Q 248 350 240 384" stroke={SHADE} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <Mouth m={cl(talk)} y={362} w={20} mood={mood} />
      {cap && <PeakedCap y={0} />}
    </Box>
  );
};

// Alexander Lukashenko ---------------------------------------------------------------------------------------------------
export const Lukashenko: React.FC<Base & { mood?: Mood }> = ({ mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#ecbe9e", SHADE = "#cc9c7c", HAIR = "#6a5a4c";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#4a4c54" />
      <Suit jacket="#55575f" lapel="#4a4c54" tie="#2a4a8a" broad />
      <Arms color="#55575f" skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <Neck shade={SHADE} w={32} />
      <Ears skin={SKIN} dx={100} y={272} />
      <path d="M 200 114 C 266 114 300 160 300 232 C 300 300 294 344 272 374 C 252 400 228 410 200 410 C 172 410 148 400 128 374 C 106 344 100 300 100 232 C 100 160 134 114 200 114 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* bald crown, hair only at the sides and a thin strand combed over */}
      <path d="M 102 236 C 96 186 108 150 134 132 C 122 160 118 196 118 240 Z M 298 236 C 304 186 292 150 266 132 C 278 160 282 196 282 240 Z" fill={HAIR} stroke={INK} strokeWidth={4} />
      <path d="M 130 156 C 170 140 230 140 268 150" stroke={HAIR} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
      <ellipse cx={190} cy={146} rx={44} ry={12} fill="#fff" opacity={0.25} />
      <Brow color={HAIR} y={236} dx={42} w={8} tilt={1} len={26} arch={6} />
      <Eyes open={open} px={look * 4} iris="#4a5a6a" y={264} dx={42} rx={14} mood={mood} />
      <Nose skin={SKIN} y={260} long={6} w={1.2} />
      <Mouth m={cl(talk)} y={358} w={20} mood={mood} />
      {/* the thick dark moustache */}
      <path d="M 150 340 C 162 318 188 318 200 328 C 212 318 238 318 250 340 C 238 350 218 344 200 342 C 182 344 162 350 150 340 Z" fill="#3a2e26" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    </Box>
  );
};

// a regular Russian soldier (2023) -----------------------------------------------------------------------------------------
export const RuSoldier: React.FC<Base & { seed?: number; mood?: Mood; rifle?: boolean }> = ({ seed = 0, mood = "neutral", rifle = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[seed % SKINS.length];
  const open = 10 * (1 - cl(blink));
  const id = `rs${seed}`;
  return (
    <Box height={height}>
      <Legs color="#4e5a40" shoe="#1e1e1a" />
      <Boots color="#1e1e1a" />
      <defs><clipPath id={id}><path d={torsoPath()} /></clipPath></defs>
      <path d={torsoPath()} fill="#5a6a48" stroke={INK} strokeWidth={LINE} />
      <g clipPath={`url(#${id})`}>{Array.from({ length: 40 }, (_, i) => <rect key={i} x={100 + ((i * 47 + seed * 13) % 200)} y={400 + ((i * 71) % 270)} width={14} height={10} fill={["#3e4a32", "#7a8a62", "#4a5a3c"][i % 3]} />)}</g>
      <path d={torsoPath()} fill="none" stroke={INK} strokeWidth={LINE} />
      <path d="M 124 460 L 276 460 L 280 630 L 120 630 Z" fill="#3e4a32" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 140 404 L 132 460 M 260 404 L 268 460" stroke="#3e4a32" strokeWidth={14} />
      <Arms color="#5a6a48" skin={SK} wave={wave} />
      <path d="M 290 470 l 18 0 l 0 22 l -18 0 Z" fill="#fff" stroke={INK} strokeWidth={2} /><path d="M 290 477 h 18 M 290 484 h 18" stroke="#2a5ab8" strokeWidth={3} /><path d="M 290 486 h 18" stroke="#d52b1e" strokeWidth={4} />
      {rifle && <RifleAK x={130} y={610} rot={-18} />}
      <Face seed={seed + 2} mood={mood} open={open} look={look} talk={talk} hair="none" />
      <path d="M 96 232 C 90 140 140 96 200 96 C 260 96 310 140 304 232 C 296 238 290 238 282 232 L 118 232 C 110 238 104 238 96 232 Z" fill="#4e5a40" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 110 208 H 290" stroke="#3e4a32" strokeWidth={6} />
    </Box>
  );
};

// a civilian (Rostov, 2023) --------------------------------------------------------------------------------------------------
export const Civilian: React.FC<Base & { seed?: number; mood?: Mood; kind?: "man" | "woman" }> = ({ seed = 0, mood = "neutral", kind = "man", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[seed % SKINS.length];
  const open = 10 * (1 - cl(blink));
  const top = ["#c8402a", "#2a6ab8", "#e8c050", "#4a8a5a", "#8a4a8a"][seed % 5];
  return (
    <Box height={height}>
      <Legs color={kind === "woman" ? "#2a2a3a" : "#3a4a6a"} shoe="#2a2420" slim={kind === "woman"} />
      <path d={torsoPath(kind === "woman")} fill={top} stroke={INK} strokeWidth={LINE} />
      <path d="M 176 400 Q 200 424 224 400" fill="none" stroke={INK} strokeWidth={4} />
      <Arms color={top} skin={SK} wave={wave} slim={kind === "woman"} />
      <Face seed={seed} mood={mood} open={open} look={look} talk={talk} hair={kind === "woman" ? "long" : "short"} />
    </Box>
  );
};

// flags --------------------------------------------------------------------------------------------------------------------
export const WagnerFlag: React.FC<{ w: number; t?: number; pole?: boolean }> = ({ w, t = 0, pole = true }) => {
  const h = w * 0.62;
  const wv = (x: number) => Math.sin(t * 3 + x / 60) * (x / w) * 10;
  const band = `M 0 0 C ${w * 0.33} ${wv(w * 0.33)} ${w * 0.66} ${wv(w * 0.66)} ${w} ${wv(w)} L ${w} ${h + wv(w)} C ${w * 0.66} ${h + wv(w * 0.66)} ${w * 0.33} ${h + wv(w * 0.33)} 0 ${h} Z`;
  return (
    <svg width={w + (pole ? 30 : 0)} height={h + 40} viewBox={`${pole ? -30 : 0} -20 ${w + (pole ? 30 : 0)} ${h + 40}`} style={{ overflow: "visible" }}>
      {pole && <path d={`M -12 -20 V ${h * 2.2}`} stroke="#5a4a3a" strokeWidth={12} strokeLinecap="round" />}
      <path d={band} fill="#141414" />
      <Skull x={w / 2} y={h / 2 + wv(w / 2)} s={h / 60} bg="#141414" />
      <path d={band} fill="none" stroke={INK} strokeWidth={4} />
    </svg>
  );
};

// a dinner guest in a suit (the world leaders Putin brought to the restaurant are shown as anonymous guests)
export const Guest: React.FC<Base & { seed?: number; mood?: Mood }> = ({ seed = 0, mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[seed % SKINS.length];
  const open = 10 * (1 - cl(blink));
  const J = ["#2a2e3a", "#3a3a3e", "#26303e", "#4a3e36"][seed % 4];
  return (
    <Box height={height}>
      <Legs color={J} />
      <Suit jacket={J} lapel="#1e222a" tie={["#7a1f2e", "#1f3a7a", "#2a5a3a", "#6a5a1e"][seed % 4]} broad={seed % 2 === 1} />
      <Arms color={J} skin={SK} wave={wave} cuff="#f4f4f0" />
      <Face seed={seed + 3} mood={mood} open={open} look={look} talk={talk} hair={seed % 3 === 2 ? "none" : "short"} />
    </Box>
  );
};

// shared with the Escobar cast
export { Box, Neck, Ears, Nose, Boots, Face, RifleAK, SKINS };
