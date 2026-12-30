import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, torsoPath } from "../en-ceausescu/_ref/SyriaCast";
import { Boots, Box, Ears, Face, Neck, Nose, RifleAK, SKINS, type Mood } from "../en-prigozhin/cast";

// Cast for the English El Chapo short (new: no Persian version). Same rig as the other videos: a 400x800 box, feet at
// y≈766, ink outlines; every character takes blink/talk/look/wave/height.
//   Chapo  — Joaquín Guzmán: short and stocky ("chapo" = shorty), broad square face, tanned skin, short thick black hair,
//            a thick black moustache, small dark eyes.
//            variant "inmate" — 2015, Altiplano: beige prison uniform;
//                    "boss"   — cartel boss: black baseball cap, plaid shirt, jeans;
//                    "caught" — January 2016: dirty white sleeveless undershirt;
//                    "adx"    — today, ADX Florence: khaki prison jumpsuit.
//   Guard  — Mexican prison guard: navy uniform and cap. Marine — Mexican Navy marine: grey-blue camouflage, helmet, rifle.
//   Worker — a prison laundry worker pushing the cart.
const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
const cl = (v: number) => Math.min(1, Math.max(0, v));
const SKIN = "#c8946a", SHADE = "#a87650", HAIR = "#141010";

const ChapoHead: React.FC<{ mood: Mood; open: number; look: number; talk: number; cap?: boolean }> = ({ mood, open, look, talk, cap }) => {
  const w = 104;
  const face = `M 200 124 C ${200 + w * 0.9} 124 ${200 + w} 170 ${200 + w} 236 C ${200 + w} 310 ${200 + w * 0.94} 360 ${200 + w * 0.7} 392 C ${200 + w * 0.48} 414 ${200 + w * 0.26} 418 200 418 C ${200 - w * 0.26} 418 ${200 - w * 0.48} 414 ${200 - w * 0.7} 392 C ${200 - w * 0.94} 360 ${200 - w} 310 ${200 - w} 236 C ${200 - w} 170 ${200 - w * 0.9} 124 200 124 Z`;
  return (
    <g>
      <Neck shade={SHADE} w={40} />
      <Ears skin={SKIN} dx={w + 2} y={272} out={4} />
      <path d={face} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {!cap && (
        <path d={`M ${200 - w - 4} 232 C ${200 - w - 8} 140 ${200 - w * 0.4} 104 200 104 C ${200 + w * 0.4} 104 ${200 + w + 8} 140 ${200 + w + 4} 232 C ${200 + w - 8} 196 ${200 + w - 20} 180 ${200 + w - 40} 172 C ${200 + 20} 164 ${200 - 40} 166 ${200 - w + 40} 172 C ${200 - w + 20} 180 ${200 - w + 8} 196 ${200 - w - 4} 232 Z`} fill={HAIR} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      )}
      <Brow color={HAIR} y={240} dx={42} w={10} tilt={mood === "stern" ? 10 : 2} len={28} arch={mood === "scared" ? 12 : 4} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={266} dx={42} rx={12} lid={0.5} bags mood={mood} />
      <Nose skin={SKIN} y={262} long={6} w={1.7} />
      <path d="M 164 326 Q 152 350 160 376 M 236 326 Q 248 350 240 376" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />
      <Mouth m={cl(talk)} y={368} w={20} mood={mood} />
      <path d="M 146 354 C 152 328 184 324 200 336 C 216 324 248 328 254 354 C 250 366 238 360 222 356 C 212 354 206 354 200 356 C 194 354 188 354 178 356 C 162 360 150 366 146 354 Z" fill={HAIR} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      {cap && (
        <g stroke={INK} strokeWidth={LINE} strokeLinejoin="round">
          <path d={`M ${200 - w - 8} 214 C ${200 - w - 8} 104 ${200 + w + 8} 104 ${200 + w + 8} 214 Z`} fill="#1a1a1e" />
          <path d={`M ${200 - w - 6} 210 Q 200 196 ${200 + w + 6} 210 L ${200 + w + 56} 226 Q 200 236 ${200 - w - 6} 222 Z`} fill="#121216" />
          <circle cx={200} cy={120} r={9} fill="#121216" strokeWidth={3} />
        </g>
      )}
    </g>
  );
};

// El Chapo -----------------------------------------------------------------------------------------------------------------
export const Chapo: React.FC<Base & { variant?: "inmate" | "boss" | "caught" | "adx"; mood?: Mood }> = ({ variant = "boss", mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const open = 10 * (1 - cl(blink));
  const v = variant;
  return (
    <Box height={height}>
      {v === "inmate" && (
        <g>
          <Legs color="#c8b48a" shoe="#f0ece4" />
          <path d={torsoPath(false, true)} fill="#d6c49a" stroke={INK} strokeWidth={LINE} />
          <path d="M 170 398 L 200 432 L 230 398" fill="none" stroke={INK} strokeWidth={4} />
          <rect x={220} y={460} width={50} height={24} rx={3} fill="#f4efe2" stroke={INK} strokeWidth={2.5} />
          <Arms color="#d6c49a" skin={SKIN} wave={wave} />
        </g>
      )}
      {v === "boss" && (
        <g>
          <Legs color="#3a4a6a" shoe="#5a3a22" />
          <defs><clipPath id="chPl"><path d={torsoPath(false, true)} /></clipPath></defs>
          <path d={torsoPath(false, true)} fill="#2a5a8a" stroke={INK} strokeWidth={LINE} />
          <g clipPath="url(#chPl)" opacity={0.55}>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${90 + i * 28} 380 V 700 M 80 ${420 + i * 34} H 320`} stroke="#a8d0f0" strokeWidth={6} />)}</g>
          <path d={torsoPath(false, true)} fill="none" stroke={INK} strokeWidth={LINE} />
          <path d="M 168 398 L 200 428 L 232 398 L 238 416 L 200 444 L 162 416 Z" fill="#2a5a8a" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <path d="M 200 428 V 690" stroke={INK} strokeWidth={3} />
          <Arms color="#2a5a8a" skin={SKIN} wave={wave} />
        </g>
      )}
      {v === "caught" && (
        <g>
          <Legs color="#2a2a30" shoe="#3a3a3a" />
          <path d={torsoPath(false, true)} fill={SKIN} stroke={INK} strokeWidth={LINE} />
          <path d="M 140 410 Q 150 470 140 690 H 260 Q 250 470 260 410 Q 230 440 200 442 Q 170 440 140 410 Z" fill="#e8e2d2" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {[[170, 520], [230, 600], [190, 640], [240, 500]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={16} ry={10} fill="#a8946a" opacity={0.6} />)}
          <Arms color={SKIN} skin={SKIN} wave={wave} />
        </g>
      )}
      {v === "adx" && (
        <g>
          <Legs color="#b8a070" shoe="#e8e4da" />
          <path d={torsoPath(false, true)} fill="#c4ac7a" stroke={INK} strokeWidth={LINE} />
          <path d="M 170 398 L 200 432 L 230 398" fill="none" stroke={INK} strokeWidth={4} />
          <path d="M 200 432 V 690" stroke={INK} strokeWidth={3} />
          <Arms color="#c4ac7a" skin={SKIN} wave={wave} />
        </g>
      )}
      <ChapoHead mood={mood} open={open} look={look} talk={talk} cap={v === "boss"} />
    </Box>
  );
};

// Mexican prison guard -----------------------------------------------------------------------------------------------------
export const Guard: React.FC<Base & { seed?: number; mood?: Mood }> = ({ seed = 0, mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[(seed + 3) % SKINS.length];
  const N = "#26304a";
  return (
    <Box height={height}>
      <Legs color={N} shoe="#121212" />
      <path d={torsoPath()} fill={N} stroke={INK} strokeWidth={LINE} />
      <path d="M 176 398 L 200 432 L 224 398" fill="#1c2438" stroke={INK} strokeWidth={4} />
      <path d="M 120 600 H 280" stroke="#121212" strokeWidth={14} />
      <path d="M 236 448 l 14 -8 l 14 8 l -4 18 h -20 Z" fill="#c8ccd4" stroke={INK} strokeWidth={2.5} />
      <Arms color={N} skin={SK} wave={wave} />
      <Face seed={seed + 3} mood={mood} open={10 * (1 - cl(blink))} look={look} talk={talk} moustache={seed % 2 === 0} />
      <path d="M 112 200 C 112 128 288 128 288 200 Z" fill={N} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 106 200 H 294 L 318 220 H 100 Z" fill="#121626" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    </Box>
  );
};

// Mexican Navy marine ------------------------------------------------------------------------------------------------------
export const Marine: React.FC<Base & { seed?: number; mood?: Mood; rifle?: boolean }> = ({ seed = 0, mood = "stern", rifle = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[(seed + 1) % SKINS.length];
  const C = "#5a6a7a";
  return (
    <Box height={height}>
      <Legs color={C} shoe="#121212" />
      <Boots color="#141414" />
      <defs><clipPath id={`mar${seed}`}><path d={torsoPath(false, true)} /></clipPath></defs>
      <path d={torsoPath(false, true)} fill={C} stroke={INK} strokeWidth={LINE} />
      <g clipPath={`url(#mar${seed})`}>{Array.from({ length: 14 }, (_, i) => <rect key={i} x={100 + ((i * 53) % 200)} y={400 + ((i * 71) % 280)} width={34} height={22} fill={i % 2 ? "#3e4c5a" : "#7a8a96"} />)}</g>
      <path d="M 122 436 L 278 436 L 284 640 L 116 640 Z" fill="#1c1c22" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <rect x={150} y={470} width={100} height={30} rx={4} fill="#1c1c22" /><text x={200} y={493} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={22} fill="#e8e4d8">MARINA</text>
      <Arms color={C} skin={SK} wave={wave} />
      {rifle && <RifleAK x={150} y={580} rot={-20} />}
      <Face seed={seed + 1} mood={mood} open={10 * (1 - cl(blink))} look={look} talk={talk} hair="none" />
      <path d="M 96 238 C 92 70 308 70 304 238 Q 200 212 96 238 Z" fill="#3e4c5a" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 92 236 Q 200 206 308 236 L 312 252 Q 200 224 88 252 Z" fill="#2a3440" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <rect x={176} y={108} width={48} height={26} rx={6} fill="#2a3440" stroke={INK} strokeWidth={3} />
    </Box>
  );
};

// prison laundry worker ----------------------------------------------------------------------------------------------------
export const Worker: React.FC<Base & { seed?: number; mood?: Mood }> = ({ seed = 0, mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[(seed + 4) % SKINS.length];
  return (
    <Box height={height}>
      <Legs color="#5a5a62" shoe="#2a2a2a" />
      <path d={torsoPath()} fill="#8a9aa8" stroke={INK} strokeWidth={LINE} />
      <path d="M 176 398 L 200 432 L 224 398" fill="none" stroke={INK} strokeWidth={4} />
      <Arms color="#8a9aa8" skin={SK} wave={wave} />
      <Face seed={seed + 4} mood={mood} open={10 * (1 - cl(blink))} look={look} talk={talk} moustache />
    </Box>
  );
};
