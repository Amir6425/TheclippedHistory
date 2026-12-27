import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, torsoPath } from "../en-ceausescu/_ref/SyriaCast";

// Cast for the English Napoleon video (new: there is no Persian version). Same rig as the other videos: a 400x800 box,
// feet at y≈766, ink outlines; every character takes blink/talk/look/wave/height.
//   Napoleon — pale skin, grey-blue eyes, straight nose, thin firm mouth, small cleft chin; dark chestnut hair.
//              variant "cadet"    — Brienne schoolboy: thin, long hair, blue school coat with red collar;
//                      "general"  — 1796 (Toulon / Italy): gaunt, long hair to the collar, bicorne worn side to side,
//                                   blue general's coat, gold-embroidered red collar, epaulettes, tricolour sash;
//                      "emperor"  — 1804 coronation: gold laurel wreath, crimson velvet mantle with gold bees, ermine;
//                      "campaign" — the classic: short hair with the forelock, fuller face, grey greatcoat over the green
//                                   chasseur coat, white waistcoat and breeches, riding boots, bicorne;
//                      "exile"    — Saint Helena: older and heavier, white planter's jacket, wide straw hat.
//   Soldier  — French line infantry 1815 (shako, blue coat, white crossbelts, musket); kind "guard" (bearskin) /
//              "ragged" (the retreat from Russia); seed changes face, skin and moustache.
//   Classmate — a Brienne schoolboy who laughs at him. Royalist — a 1795 Paris rioter (big cravat, round hat, club).
//   Pope     — Pius VII: thin old face, dark hair, white zucchetto and cassock, red mozzetta, gold cross.
//   KingLouis — Louis XVIII: very stout, powdered hair, blue sash of the Holy Spirit, silver star.
//   Redcoat / Prussian — the Waterloo allies. Tricolore / RoyalFlag — the French flag and the white Bourbon flag.

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));
const Box: React.FC<{ height: number; children: React.ReactNode }> = ({ height, children }) => (
  <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>{children}</svg>
);
const Neck: React.FC<{ shade: string; w?: number }> = ({ shade, w = 26 }) => <path d={`M ${200 - w} 356 L ${200 - w} 404 L ${200 + w} 404 L ${200 + w} 356 Z`} fill={shade} stroke={INK} strokeWidth={4} />;
const Ears: React.FC<{ skin: string; y?: number; dx?: number }> = ({ skin, y = 272, dx = 92 }) => (
  <g>{[200 - dx, 200 + dx].map((x) => <g key={x}><ellipse cx={x} cy={y} rx={14} ry={24} fill={skin} stroke={INK} strokeWidth={LINE} /><path d={`M ${x + (x < 200 ? 4 : -4)} ${y - 11} q ${x < 200 ? -6 : 6} 11 0 22`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} /></g>)}</g>
);
const Nose: React.FC<{ skin: string; y?: number; long?: number; w?: number }> = ({ skin, y = 262, long = 0, w = 1 }) => (
  <path d={`M 196 ${y} C 196 ${y + 24 + long} ${190 - 4 * w} ${y + 40 + long} ${182 - 6 * w} ${y + 54 + long} C ${190 - 2 * w} ${y + 70 + long} ${210 + 2 * w} ${y + 70 + long} ${218 + 6 * w} ${y + 54 + long} C ${210 + 4 * w} ${y + 40 + long} 204 ${y + 24 + long} 204 ${y}`} fill={skin} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
);
const Boots: React.FC<{ color?: string }> = ({ color = "#141210" }) => (
  <g>
    {[[166, 156], [234, 246]].map(([x, fx]) => (
      <g key={x}>
        <path d={`M ${x - 16} 688 L ${x + 16} 688 L ${x + 14} 760 L ${x - 14} 760 Z`} fill={color} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d={`M ${x - 17} 690 L ${x + 17} 690`} stroke="#3a3430" strokeWidth={6} />
        <ellipse cx={fx} cy={766} rx={25} ry={10} fill={color} stroke={INK} strokeWidth={2} />
      </g>
    ))}
  </g>
);
const Cockade: React.FC<{ x: number; y: number; r?: number; white?: boolean }> = ({ x, y, r = 20, white }) => white ? (
  <circle cx={x} cy={y} r={r} fill="#f4f2ea" stroke={INK} strokeWidth={3} />
) : (
  <g><circle cx={x} cy={y} r={r} fill="#c8202e" stroke={INK} strokeWidth={3} /><circle cx={x} cy={y} r={r * 0.68} fill="#f4f2ea" /><circle cx={x} cy={y} r={r * 0.36} fill="#1f3a8a" /></g>
);
// the bicorne, worn side to side ("en bataille"), with the tricolour cockade and its gold loop
const Bicorne: React.FC<{ y?: number; gold?: boolean }> = ({ y = 0, gold }) => (
  <g transform={`translate(0 ${y})`}>
    <path d="M 40 222 C 52 140 120 74 200 70 C 280 74 348 140 360 222 C 318 196 262 186 200 186 C 138 186 82 196 40 222 Z" fill="#17151a" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
    <path d="M 70 196 C 100 130 150 96 200 94 C 250 96 300 130 330 196" fill="none" stroke="#3a3640" strokeWidth={5} opacity={0.8} />
    {gold && <path d="M 44 216 C 84 192 140 182 200 182 C 260 182 316 192 356 216" fill="none" stroke="#d8b04a" strokeWidth={4} />}
    <path d="M 124 112 L 136 178" stroke="#d8b04a" strokeWidth={5} />
    <Cockade x={122} y={138} r={21} />
  </g>
);
const Laurel: React.FC = () => (
  <g>
    {/* two gold laurel branches round the head, meeting over the forehead */}
    <path d="M 92 196 C 110 222 160 232 196 226 M 308 196 C 290 222 240 232 204 226" stroke="#a8822a" strokeWidth={5} fill="none" />
    {Array.from({ length: 8 }, (_, i) => {
      const a = 0.12 + i * 0.17, x = 200 + Math.cos(a) * 112, y = 188 + Math.sin(a) * 38, r = (a * 180) / Math.PI;
      return <g key={i}>
        <ellipse cx={x} cy={y - 8} rx={18} ry={8} transform={`rotate(${r - 60} ${x} ${y - 8})`} fill="#e8bc46" stroke={INK} strokeWidth={2.5} />
        <ellipse cx={x} cy={y + 6} rx={18} ry={8} transform={`rotate(${r + 20} ${x} ${y + 6})`} fill="#d8a838" stroke={INK} strokeWidth={2.5} />
        <ellipse cx={400 - x} cy={y - 8} rx={18} ry={8} transform={`rotate(${60 - r} ${400 - x} ${y - 8})`} fill="#e8bc46" stroke={INK} strokeWidth={2.5} />
        <ellipse cx={400 - x} cy={y + 6} rx={18} ry={8} transform={`rotate(${-20 - r} ${400 - x} ${y + 6})`} fill="#d8a838" stroke={INK} strokeWidth={2.5} />
      </g>;
    })}
  </g>
);

// Napoleon's head ------------------------------------------------------------------------------------------------------
const NapHead: React.FC<{ age: "boy" | "young" | "prime" | "old"; mood: Mood; open: number; look: number; talk: number; hat?: "bicorne" | "laurel" | "straw" }> = ({ age, mood, open, look, talk, hat }) => {
  const SKIN = "#f0d2b2", SHADE = "#d6b08c", HAIR = "#3e2c20", HL = "#6a4e3a";
  const longHair = age === "boy" || age === "young";
  const full = age === "prime" || age === "old";
  const face = age === "boy"
    ? "M 200 126 C 262 126 290 172 290 238 C 290 304 278 344 254 370 C 238 388 220 396 200 396 C 180 396 162 388 146 370 C 122 344 110 304 110 238 C 110 172 138 126 200 126 Z"
    : age === "young"
      ? "M 200 122 C 264 122 292 170 290 238 C 288 306 276 350 252 378 C 236 396 218 404 200 404 C 182 404 164 396 148 378 C 124 350 112 306 110 238 C 108 170 136 122 200 122 Z"
      : "M 200 120 C 270 120 302 168 302 240 C 302 314 292 356 266 386 C 248 406 226 414 200 414 C 174 414 152 406 134 386 C 108 356 98 314 98 240 C 98 168 130 120 200 120 Z";
  return (
    <g>
      {longHair && <path d="M 102 230 C 92 300 98 370 120 410 L 170 400 L 160 300 Z M 298 230 C 308 300 302 370 280 410 L 230 400 L 240 300 Z" fill={HAIR} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
      <Neck shade={SHADE} w={full ? 32 : 24} />
      <Ears skin={SKIN} dx={full ? 100 : 90} y={276} />
      <path d={face} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {age === "old" && <path d="M 150 398 C 170 418 230 418 250 398" stroke={SHADE} strokeWidth={4} fill="none" strokeLinecap="round" />}
      {age === "young" && <path d="M 132 310 Q 142 340 152 352 M 268 310 Q 258 340 248 352" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
      {/* hair: long and straight in youth, falling over the ears; later short, thinning, with the famous forelock */}
      {longHair ? (
        <g>
          <path d="M 98 250 C 84 160 130 96 204 96 C 276 96 320 160 302 250 C 294 214 280 190 262 176 C 250 196 228 204 208 200 C 222 188 226 176 224 166 C 204 186 170 196 140 190 C 120 204 106 224 98 250 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 130 142 C 160 122 220 118 262 136 M 120 170 C 150 150 200 146 240 152" stroke={HL} strokeWidth={4} fill="none" opacity={0.8} strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <path d="M 100 236 C 92 156 136 100 202 100 C 268 100 310 156 300 236 C 296 212 290 196 282 186 C 270 170 250 160 230 158 C 196 154 160 160 134 176 C 118 190 106 210 100 236 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          {/* the forelock: a single curl down the middle of the forehead */}
          <path d="M 196 156 C 176 170 172 192 186 204 C 196 212 208 204 204 194 C 200 186 190 190 192 196" fill="none" stroke={HAIR} strokeWidth={9} strokeLinecap="round" />
          <path d="M 222 158 C 214 172 214 184 220 194" fill="none" stroke={HAIR} strokeWidth={7} strokeLinecap="round" />
          <path d="M 140 130 C 170 114 230 112 266 130" stroke={HL} strokeWidth={4} fill="none" opacity={0.7} strokeLinecap="round" />
        </g>
      )}
      <Brow color={HAIR} y={232} dx={42} w={7} tilt={mood === "stern" ? 7 : 1} len={27} arch={mood === "scared" ? 10 : 5} />
      <Eyes open={open} px={look * 4} iris="#5c7088" y={264} dx={42} rx={14} bags={age === "old"} mood={mood} />
      <Nose skin={SKIN} y={262} long={6} w={0.9} />
      <Mouth m={cl(talk)} y={348} w={age === "boy" ? 16 : 19} mood={mood} lip="#c07a6a" />
      {/* small cleft chin */}
      {age !== "boy" && <path d={`M 196 ${full ? 392 : 384} q 4 6 8 0`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.45} />}
      {hat === "bicorne" && <Bicorne y={age === "young" ? 4 : 0} gold={age === "young"} />}
      {hat === "laurel" && <Laurel />}
      {hat === "straw" && (
        <g>
          <ellipse cx={200} cy={176} rx={176} ry={36} fill="#e2c98a" stroke={INK} strokeWidth={LINE} />
          <path d="M 120 176 C 120 110 150 86 200 86 C 250 86 280 110 280 176 Z" fill="#e8d296" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 122 160 H 278" stroke="#2a2a2a" strokeWidth={12} />
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${44 + i * 28} ${170 + Math.abs(5.5 - i) * 2} l 10 6`} stroke="#b89a5a" strokeWidth={2} />)}
        </g>
      )}
    </g>
  );
};

// Napoleon Bonaparte ---------------------------------------------------------------------------------------------------
export const Napoleon: React.FC<Base & { variant?: "cadet" | "general" | "emperor" | "campaign" | "exile"; mood?: Mood; hat?: boolean }> = ({ variant = "campaign", mood = "neutral", hat = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#f0d2b2";
  const open = 10 * (1 - cl(blink));
  const v = variant;
  const age = v === "cadet" ? "boy" : v === "general" ? "young" : v === "exile" ? "old" : "prime";
  const headHat = !hat ? undefined : v === "general" || v === "campaign" ? "bicorne" : v === "emperor" ? "laurel" : v === "exile" ? "straw" : undefined;
  return (
    <Box height={height}>
      {v === "cadet" && (
        <g>
          <Legs color="#e8e2d2" shoe="#1a1612" slim />
          <path d={torsoPath(true)} fill="#24346a" stroke={INK} strokeWidth={LINE} />
          <path d="M 176 400 L 200 470 L 224 400 Z" fill="#f2eee4" stroke={INK} strokeWidth={3} />
          <path d="M 160 396 L 176 400 L 200 440 L 224 400 L 240 396 L 236 420 L 200 452 L 164 420 Z" fill="#c4242e" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          {[500, 540, 580, 620].map((y) => <circle key={y} cx={186} cy={y} r={5} fill="#e8d48a" stroke={INK} strokeWidth={1.5} />)}
          {[500, 540, 580, 620].map((y) => <circle key={y} cx={214} cy={y} r={5} fill="#e8d48a" stroke={INK} strokeWidth={1.5} />)}
          <Arms color="#24346a" skin={SKIN} wave={wave} slim cuff="#c4242e" />
        </g>
      )}
      {v === "general" && (
        <g>
          <Legs color="#ece6d4" slim />
          <Boots />
          <path d={torsoPath(true)} fill="#1f2f5c" stroke={INK} strokeWidth={LINE} />
          {/* white waistcoat and cravat */}
          <path d="M 180 404 L 200 500 L 220 404 Z" fill="#f4f0e6" stroke={INK} strokeWidth={3} />
          {/* standing red collar with gold oak-leaf embroidery */}
          <path d="M 158 394 L 182 404 L 200 432 L 218 404 L 242 394 L 238 416 L 200 448 L 162 416 Z" fill="#b81e28" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M 168 408 q 8 -6 14 2 M 218 410 q 6 -8 14 -2" stroke="#e2bc52" strokeWidth={3} fill="none" />
          <path d="M 166 410 L 186 520 M 234 410 L 214 520" stroke="#e2bc52" strokeWidth={5} />
          {/* tricolour sash at the waist */}
          <path d="M 112 596 Q 200 612 288 596 L 290 620 Q 200 636 110 620 Z" fill="#f4f2ea" stroke={INK} strokeWidth={3} />
          <path d="M 112 596 Q 200 612 288 596 L 289 604 Q 200 620 111 604 Z" fill="#1f3a8a" />
          <path d="M 110 614 Q 200 630 290 614 L 290 620 Q 200 636 110 620 Z" fill="#c8202e" />
          {/* gold epaulettes */}
          {[118, 282].map((x) => <g key={x}><ellipse cx={x} cy={420} rx={34} ry={14} fill="#e2bc52" stroke={INK} strokeWidth={3} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${x - 26 + i * 10} 430 v 18`} stroke="#c89a32" strokeWidth={4} />)}</g>)}
          <Arms color="#1f2f5c" skin={SKIN} wave={wave} slim cuff="#b81e28" />
        </g>
      )}
      {v === "emperor" && (
        <g>
          {/* crimson velvet mantle, spread wide, sown with gold bees, lined with ermine */}
          <path d="M 120 410 C 70 500 40 640 30 770 L 370 770 C 360 640 330 500 280 410 Z" fill="#9a1422" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <clipPath id="napMantle"><path d="M 120 410 C 70 500 40 640 30 770 L 370 770 C 360 640 330 500 280 410 Z" /></clipPath>
          <g clipPath="url(#napMantle)">{Array.from({ length: 22 }, (_, i) => { const x = 60 + (i * 67) % 290, y = 480 + Math.floor(i / 5) * 64 + (i % 2) * 18; return <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={5} ry={7} fill="#e8c050" /><ellipse cx={-6} cy={-3} rx={5} ry={3} fill="#f4e0a0" /><ellipse cx={6} cy={-3} rx={5} ry={3} fill="#f4e0a0" /></g>; })}</g>
          <path d="M 152 410 C 136 520 128 650 128 770 L 108 770 C 110 650 118 520 136 410 Z" fill="#f6f2ea" stroke={INK} strokeWidth={3} />
          <path d="M 248 410 C 264 520 272 650 272 770 L 292 770 C 290 650 282 520 264 410 Z" fill="#f6f2ea" stroke={INK} strokeWidth={3} />
          {/* white satin robe embroidered in gold */}
          <path d="M 152 410 C 142 520 138 650 140 770 L 260 770 C 262 650 258 520 248 410 Z" fill="#f2ecda" stroke={INK} strokeWidth={4} />
          <path d="M 150 560 H 250 M 146 700 H 254" stroke="#d8b04a" strokeWidth={6} />
          {/* ermine cape over the shoulders */}
          <path d="M 96 470 C 100 420 150 396 200 396 C 250 396 300 420 304 470 C 260 490 140 490 96 470 Z" fill="#f8f6f0" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${116 + i * 21} ${452 + (i % 2) * 14} v 10`} stroke="#121212" strokeWidth={5} strokeLinecap="round" />)}
          {/* lace jabot */}
          <path d="M 184 404 L 200 456 L 216 404 Z" fill="#fff" stroke={INK} strokeWidth={2.5} />
          <Arms color="#f2ecda" skin={SKIN} wave={wave} slim cuff="#d8b04a" />
        </g>
      )}
      {v === "campaign" && (
        <g>
          <Legs color="#f0ece0" />
          <Boots />
          {/* grey greatcoat, open over the green chasseur coat and the white waistcoat */}
          <path d={torsoPath(false)} fill="#86888a" stroke={INK} strokeWidth={LINE} />
          <path d="M 160 400 L 140 676 L 260 676 L 240 400 Z" fill="#2c4a34" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 180 404 L 172 676 L 228 676 L 220 404 Z" fill="#f4f0e4" stroke={INK} strokeWidth={3} />
          {[470, 520, 570, 620].map((y) => <circle key={y} cx={200} cy={y} r={4} fill="#d8c070" stroke={INK} strokeWidth={1.5} />)}
          <path d="M 166 394 L 186 404 L 200 428 L 214 404 L 234 394 L 230 414 L 200 440 L 170 414 Z" fill="#b81e28" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          {/* the greatcoat's wide lapels */}
          <path d="M 156 398 L 120 470 L 150 476 L 162 676" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 244 398 L 280 470 L 250 476 L 238 676" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {/* the Legion of Honour star */}
          <circle cx={152} cy={520} r={10} fill="#f2f2f2" stroke={INK} strokeWidth={2} /><path d="M 146 506 v -8 h 12 v 8" fill="#c8202e" stroke={INK} strokeWidth={1.5} />
          <Arms color="#86888a" skin={SKIN} wave={wave} />
        </g>
      )}
      {v === "exile" && (
        <g>
          <Legs color="#e6dec8" shoe="#2a2420" />
          <path d={torsoPath(false, true)} fill="#ece6d6" stroke={INK} strokeWidth={LINE} />
          <path d="M 170 400 L 200 452 L 230 400" fill="#f0d2b2" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 200 452 L 200 676" stroke={INK} strokeWidth={3} opacity={0.4} />
          {[490, 540, 590].map((y) => <circle key={y} cx={210} cy={y} r={5} fill="#c8b890" stroke={INK} strokeWidth={1.5} />)}
          <path d="M 120 610 Q 200 630 280 610" stroke="#c8bea6" strokeWidth={4} fill="none" />
          <Arms color="#ece6d6" skin={SKIN} wave={wave} />
        </g>
      )}
      <NapHead age={age} mood={mood} open={open} look={look} talk={talk} hat={headHat} />
    </Box>
  );
};

// generic face (soldiers, classmates, rioters) --------------------------------------------------------------------------
const SKINS: [string, string][] = [["#eccaa8", "#d0a884"], ["#d8aa82", "#ba8a64"], ["#f2d6bc", "#d8b496"], ["#c0906a", "#a0724e"]];
const HAIRS = ["#2a1e16", "#6a4a2a", "#a8742e", "#1a1614", "#8a6a4a"];
const Face: React.FC<{ seed: number; mood: Mood; open: number; look: number; talk: number; moustache?: boolean; young?: boolean; hair?: boolean; long?: boolean }> = ({ seed, mood, open, look, talk, moustache, young, hair = true, long }) => {
  const [SK, SH] = SKINS[seed % SKINS.length];
  const HR = HAIRS[(seed * 3 + 1) % HAIRS.length];
  const w = young ? 84 : 90 + (seed % 3) * 6;
  return (
    <g>
      <Neck shade={SH} w={young ? 22 : 28} />
      <Ears skin={SK} dx={w + 4} y={278} />
      <path d={`M 200 128 C ${200 + w * 0.8} 128 ${200 + w} 176 ${200 + w} 240 C ${200 + w} 310 ${200 + w * 0.8} 354 ${200 + w * 0.6} 380 C ${200 + w * 0.4} 400 ${200 + w * 0.2} 406 200 406 C ${200 - w * 0.2} 406 ${200 - w * 0.4} 400 ${200 - w * 0.6} 380 C ${200 - w * 0.8} 354 ${200 - w} 310 ${200 - w} 240 C ${200 - w} 176 ${200 - w * 0.8} 128 200 128 Z`} fill={SK} stroke={INK} strokeWidth={LINE} />
      {hair && <path d={`M ${200 - w - 4} 244 C ${200 - w - 12} 160 ${200 - w * 0.4} 108 200 108 C ${200 + w * 0.5} 108 ${200 + w + 12} 160 ${200 + w + 4} 244 C ${200 + w - 6} 214 ${200 + w - 14} 196 ${200 + w - 26} 186 C ${200 + w * 0.2} 176 ${200 - w * 0.3} 170 ${200 - w + 20} 188 C ${200 - w + 8} 204 ${200 - w} 222 ${200 - w - 4} 244 Z`} fill={HR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {hair && long && <path d={`M ${200 - w - 4} 244 C ${200 - w - 10} 300 ${200 - w} 350 ${200 - w + 16} 380 L ${200 - w + 20} 300 Z M ${200 + w + 4} 244 C ${200 + w + 10} 300 ${200 + w} 350 ${200 + w - 16} 380 L ${200 + w - 20} 300 Z`} fill={HR} stroke={INK} strokeWidth={4} />}
      {!young && seed % 2 === 0 && <path d={`M ${200 - w + 2} 250 L ${200 - w + 8} 320 L ${200 - w + 20} 316 L ${200 - w + 16} 250 Z M ${200 + w - 2} 250 L ${200 + w - 8} 320 L ${200 + w - 20} 316 L ${200 + w - 16} 250 Z`} fill={HR} />}
      <Brow color={HR} y={236} dx={40} w={7} tilt={mood === "stern" ? 7 : 2} len={24} arch={5} />
      <Eyes open={open} px={look * 4} iris={["#4a3424", "#4a6a8a", "#3a5a3a", "#2a2018"][seed % 4]} y={266} dx={40} rx={13} mood={mood} />
      <Nose skin={SK} y={264} long={(seed % 3) * 3} w={1 + (seed % 2) * 0.8} />
      {young && <g fill="#c8805a" opacity={0.5}>{[[148, 306], [158, 316], [140, 318], [252, 306], [242, 316], [260, 318]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} />)}</g>}
      <Mouth m={cl(talk)} y={354} w={18} mood={mood} />
      {moustache && <path d="M 158 340 C 170 326 190 326 200 334 C 210 326 230 326 242 340 C 232 346 216 342 200 340 C 184 342 168 346 158 340 Z" fill={HR} stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
    </g>
  );
};
const Musket: React.FC<{ x?: number }> = ({ x = 330 }) => (
  <g>
    <path d={`M ${x} 330 L ${x} 700`} stroke="#8a8e94" strokeWidth={8} />
    <path d={`M ${x} 230 L ${x} 330`} stroke="#b8bcc4" strokeWidth={4} />
    <path d={`M ${x - 6} 520 L ${x - 8} 740 L ${x + 10} 760 L ${x + 10} 520 Z`} fill="#6a4426" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d={`M ${x - 5} 420 h 12 M ${x - 5} 470 h 12`} stroke="#c8a040" strokeWidth={4} />
  </g>
);

// French soldier ---------------------------------------------------------------------------------------------------------
export const Soldier: React.FC<Base & { kind?: "line" | "guard" | "ragged"; seed?: number; mood?: Mood; musket?: boolean; shako?: boolean }> = ({ kind = "line", seed = 0, mood = "stern", musket = true, shako = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[seed % SKINS.length];
  const open = 10 * (1 - cl(blink));
  const rag = kind === "ragged";
  return (
    <Box height={height}>
      {rag ? (
        <g>
          <Legs color="#6a5a48" shoe="#3a3028" />
          <path d="M 150 700 l 10 -10 l 8 12 M 236 706 l 8 -12 l 10 10" stroke="#e8e8ec" strokeWidth={6} />
          <path d={torsoPath(false, true)} fill="#7a6a5a" stroke={INK} strokeWidth={LINE} />
          <path d="M 100 660 l 16 -30 l 14 30 l 16 -26 l 12 28 M 230 662 l 14 -30 l 16 30 l 14 -24 l 14 26" fill="none" stroke={INK} strokeWidth={3} />
          <path d="M 140 520 l 20 18 M 250 560 l -16 22" stroke="#4a3e32" strokeWidth={4} />
          {/* a blanket round the shoulders, snow on it */}
          <path d="M 88 470 C 100 410 150 392 200 392 C 250 392 300 410 312 470 C 260 500 140 500 88 470 Z" fill="#8a3a2a" stroke={INK} strokeWidth={4} />
          <path d="M 100 452 C 140 430 260 430 300 452" stroke="#f4f6f8" strokeWidth={10} strokeLinecap="round" opacity={0.9} />
          <Arms color="#7a6a5a" skin={SK} wave={wave} cuff="#e8e8ec" />
        </g>
      ) : (
        <g>
          <Legs color="#f0ece2" />
          {/* black gaiters */}
          {[[166, 156], [234, 246]].map(([x, fx]) => <g key={x}><path d={`M ${x - 13} 716 L ${x + 13} 716 L ${x + 12} 762 L ${x - 12} 762 Z`} fill="#1a1a1a" /><ellipse cx={fx} cy={766} rx={24} ry={10} fill="#111" stroke={INK} strokeWidth={2} /></g>)}
          <path d={torsoPath(false)} fill="#1e2c5c" stroke={INK} strokeWidth={LINE} />
          {/* white plastron lapels, red collar */}
          <path d="M 162 404 L 150 560 L 250 560 L 238 404 Z" fill="#f2efe6" stroke={INK} strokeWidth={3} />
          {[440, 480, 520].map((y) => <g key={y}><circle cx={166} cy={y} r={4} fill="#c8a040" /><circle cx={234} cy={y} r={4} fill="#c8a040" /></g>)}
          <path d="M 164 396 L 200 420 L 236 396 L 232 412 L 200 434 L 168 412 Z" fill="#c4242e" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          {/* white crossbelts */}
          <path d="M 112 430 L 288 640 M 288 430 L 112 640" stroke="#f6f4ee" strokeWidth={18} />
          <path d="M 112 430 L 288 640 M 288 430 L 112 640" stroke={INK} strokeWidth={2} opacity={0.3} />
          <circle cx={200} cy={535} r={10} fill="#c8a040" stroke={INK} strokeWidth={2} />
          {/* epaulettes: red for the Guard grenadier, blue straps for the line */}
          {[116, 284].map((x) => <ellipse key={x} cx={x} cy={422} rx={28} ry={11} fill={kind === "guard" ? "#c4242e" : "#1e2c5c"} stroke={INK} strokeWidth={3} />)}
          <Arms color="#1e2c5c" skin={SK} wave={wave} cuff="#c4242e" />
        </g>
      )}
      {musket && !rag && <Musket />}
      <Face seed={seed} mood={rag ? "scared" : mood} open={rag ? open * 0.7 : open} look={look} talk={talk} moustache={kind === "guard" || seed % 3 === 1} />
      {rag && (
        <g>
          {/* a scarf tied over the head and under the chin, frost on the brows */}
          <path d="M 98 250 C 90 150 140 104 200 104 C 260 104 310 150 302 250 L 290 380 C 270 300 270 220 200 180 C 130 220 130 300 110 380 Z" fill="#5a4a6a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 120 380 Q 200 430 280 380 L 284 410 Q 200 456 116 410 Z" fill="#5a4a6a" stroke={INK} strokeWidth={4} />
          <path d="M 150 226 h 30 M 220 226 h 30" stroke="#f4f6f8" strokeWidth={4} opacity={0.8} />
        </g>
      )}
      {kind === "line" && shako && (
        <g>
          {/* shako: black felt, brass eagle plate, tricolour cockade, red pompom, chin scales */}
          <path d="M 132 196 L 122 70 L 278 70 L 268 196 Z" fill="#16161a" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 124 84 H 276" stroke="#3a3a40" strokeWidth={8} />
          <path d="M 120 196 C 160 214 240 214 280 196 L 286 210 C 240 232 160 232 114 210 Z" fill="#0e0e10" stroke={INK} strokeWidth={4} />
          <path d="M 180 120 L 220 120 L 226 176 L 200 190 L 174 176 Z" fill="#d8b04a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <Cockade x={200} y={92} r={14} />
          <ellipse cx={200} cy={56} rx={18} ry={22} fill="#c4242e" stroke={INK} strokeWidth={3} />
        </g>
      )}
      {kind === "guard" && (
        <g>
          {/* Old Guard bearskin with red plume and white cords */}
          <path d="M 116 210 C 96 120 120 20 200 14 C 280 20 304 120 284 210 C 240 196 160 196 116 210 Z" fill="#141214" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${130 + i * 11} ${40 + Math.abs(6.5 - i) * 8} q 4 30 0 60`} stroke="#2e2a30" strokeWidth={3} fill="none" />)}
          <path d="M 270 160 C 274 110 270 60 262 20" stroke="#c4242e" strokeWidth={16} strokeLinecap="round" fill="none" />
          <path d="M 130 170 Q 200 200 270 170" stroke="#f4f2ea" strokeWidth={5} fill="none" />
          <circle cx={200} cy={176} r={12} fill="#d8b04a" stroke={INK} strokeWidth={2} />
        </g>
      )}
    </Box>
  );
};

// a schoolboy at Brienne who mocks him -------------------------------------------------------------------------------------
export const Classmate: React.FC<Base & { seed?: number; mood?: Mood }> = ({ seed = 0, mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[(seed + 2) % SKINS.length];
  const open = 10 * (1 - cl(blink));
  const coat = ["#24346a", "#2a3a72", "#1e2c5c"][seed % 3];
  return (
    <Box height={height}>
      <Legs color="#e8e2d2" shoe="#1a1612" slim />
      <path d={torsoPath(true)} fill={coat} stroke={INK} strokeWidth={LINE} />
      <path d="M 176 400 L 200 470 L 224 400 Z" fill="#f2eee4" stroke={INK} strokeWidth={3} />
      <path d="M 162 396 L 200 428 L 238 396 L 234 414 L 200 444 L 166 414 Z" fill="#c4242e" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {[500, 550, 600].map((y) => <circle key={y} cx={200} cy={y} r={5} fill="#e8d48a" stroke={INK} strokeWidth={1.5} />)}
      <Arms color={coat} skin={SK} wave={wave} slim cuff="#c4242e" />
      <Face seed={seed + 2} mood={mood} open={open} look={look} talk={talk} young />
      {/* a powdered queue tied with a black ribbon */}
      <path d="M 280 220 C 300 260 300 300 290 330" stroke={HAIRS[((seed + 2) * 3 + 1) % HAIRS.length]} strokeWidth={14} strokeLinecap="round" fill="none" />
      <path d="M 284 250 l 16 -6 l -4 14 Z" fill="#111" />
    </Box>
  );
};

// a 1795 royalist rioter (a "muscadin") --------------------------------------------------------------------------------------
export const Royalist: React.FC<Base & { seed?: number; mood?: Mood; club?: boolean }> = ({ seed = 0, mood = "stern", club = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[(seed + 1) % SKINS.length];
  const open = 10 * (1 - cl(blink));
  const coat = ["#3a5a3a", "#6a4a7a", "#7a5a32", "#4a4a5a"][seed % 4];
  return (
    <Box height={height}>
      <Legs color={["#e8dcc0", "#d8c8a0", "#c8b898"][seed % 3]} />
      <Boots color="#2a2018" />
      <path d={torsoPath(false)} fill={coat} stroke={INK} strokeWidth={LINE} />
      {seed % 2 === 0 && <g clipPath="url(#rySt)"><clipPath id="rySt"><path d={torsoPath(false)} /></clipPath>{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${100 + i * 24} 390 V 680`} stroke="#000" strokeWidth={6} opacity={0.15} />)}</g>}
      {/* the huge muslin cravat up to the chin, and a white royalist cockade on the lapel */}
      <path d="M 150 370 C 160 420 240 420 250 370 L 256 410 C 240 450 160 450 144 410 Z" fill="#f8f6f0" stroke={INK} strokeWidth={4} />
      <path d="M 170 410 L 150 520 L 186 500 L 200 600 L 214 500 L 250 520 L 230 410" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <Cockade x={150} y={470} r={11} white />
      <Arms color={coat} skin={SK} wave={wave} />
      {club && <path d="M 330 600 L 360 430" stroke="#6a4426" strokeWidth={16} strokeLinecap="round" />}
      <Face seed={seed + 1} mood={mood} open={open} look={look} talk={talk} long moustache={seed % 3 === 2} />
      {/* round hat with a tall crown */}
      <path d="M 128 186 L 136 76 C 170 66 230 66 264 76 L 272 186 Z" fill="#1e1a1a" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <ellipse cx={200} cy={190} rx={118} ry={20} fill="#1e1a1a" stroke={INK} strokeWidth={4} />
      <path d="M 134 166 H 266" stroke="#5a4a3a" strokeWidth={10} />
    </Box>
  );
};

// Pope Pius VII -----------------------------------------------------------------------------------------------------------------
export const Pope: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SK = "#e8c8a6", SH = "#c8a684", HR = "#2e2420";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      {/* white cassock to the floor */}
      <path d="M 120 420 C 100 540 96 680 100 766 L 300 766 C 304 680 300 540 280 420 Z" fill="#f6f4ee" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 200 470 V 766" stroke={INK} strokeWidth={2.5} opacity={0.3} />
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={200} cy={500 + i * 32} r={3.5} fill="#d8d4c8" stroke={INK} strokeWidth={1} />)}
      <path d="M 120 610 Q 200 626 280 610 L 280 630 Q 200 646 120 630 Z" fill="#f0ece2" stroke={INK} strokeWidth={3} />
      <Arms color="#f6f4ee" skin={SK} wave={wave} slim />
      {/* red mozzetta and the gold pectoral cross */}
      <path d="M 96 480 C 96 420 150 392 200 392 C 250 392 304 420 304 480 C 260 506 140 506 96 480 Z" fill="#b01a28" stroke={INK} strokeWidth={4} />
      <path d="M 200 430 Q 186 470 200 500" stroke="#d8b04a" strokeWidth={3} fill="none" />
      <path d="M 200 500 V 556 M 184 516 H 216" stroke="#d8b04a" strokeWidth={8} strokeLinecap="round" />
      <Neck shade={SH} w={22} />
      <Ears skin={SK} dx={84} y={276} />
      {/* a thin, long old face with hollow cheeks */}
      <path d="M 200 130 C 258 130 284 176 284 240 C 284 312 274 356 250 384 C 236 400 218 408 200 408 C 182 408 164 400 150 384 C 126 356 116 312 116 240 C 116 176 142 130 200 130 Z" fill={SK} stroke={INK} strokeWidth={LINE} />
      <path d="M 140 300 Q 150 336 162 350 M 260 300 Q 250 336 238 350" stroke={SH} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <path d="M 116 240 C 112 190 130 156 150 146 C 140 180 132 210 128 248 Z M 284 240 C 288 190 270 156 250 146 C 260 180 268 210 272 248 Z" fill={HR} stroke={INK} strokeWidth={3} />
      <Brow color={HR} y={238} dx={38} w={6} tilt={-2} len={22} arch={6} />
      <Eyes open={open} px={look * 4} iris="#3a2a20" y={266} dx={38} rx={12} bags mood={mood} />
      <Nose skin={SK} y={264} long={10} w={0.8} />
      <Mouth m={cl(talk)} y={356} w={16} mood={mood} />
      {/* white zucchetto */}
      <path d="M 136 168 C 150 128 250 128 264 168 C 230 156 170 156 136 168 Z" fill="#fbfaf6" stroke={INK} strokeWidth={4} />
    </Box>
  );
};

// King Louis XVIII ----------------------------------------------------------------------------------------------------------------
export const KingLouis: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SK = "#f2d0b4", SH = "#d8ac8c", WIG = "#e6e2da";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#f0ece2" shoe="#1a1a1a" />
      {/* very stout: a wide round body in a dark blue coat */}
      <path d="M 200 392 C 330 392 360 500 352 590 C 346 660 290 690 200 690 C 110 690 54 660 48 590 C 40 500 70 392 200 392 Z" fill="#1e2a52" stroke={INK} strokeWidth={LINE} />
      <path d="M 176 400 L 166 690 M 224 400 L 234 690" stroke={INK} strokeWidth={3} opacity={0.4} />
      <path d="M 176 400 C 160 520 170 640 200 690 C 230 640 240 520 224 400 Z" fill="#f2eee4" stroke={INK} strokeWidth={3} />
      {/* the blue sash of the Order of the Holy Spirit, over the right shoulder, and its silver star */}
      <path d="M 92 450 L 124 420 L 330 640 L 296 666 Z" fill="#4a8ad0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <polygon points={Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8, r = i % 2 ? 12 : 30; return `${116 + Math.cos(a) * r},${540 + Math.sin(a) * r}`; }).join(" ")} fill="#e8eaee" stroke={INK} strokeWidth={2.5} />
      {[106, 294].map((x) => <g key={x}><ellipse cx={x} cy={426} rx={36} ry={14} fill="#d8b04a" stroke={INK} strokeWidth={3} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${x - 26 + i * 10} 436 v 16`} stroke="#b8902a" strokeWidth={4} />)}</g>)}
      <g>
        <path d="M 322 480 Q 346 550 330 616" stroke="#1e2a52" strokeWidth={30} fill="none" strokeLinecap="round" />
        <circle cx={330} cy={622} r={14} fill={SK} stroke={INK} strokeWidth={4} />
        <g transform={`rotate(${wave * 150} 78 480)`}><path d="M 78 480 Q 54 550 70 616" stroke="#1e2a52" strokeWidth={30} fill="none" strokeLinecap="round" /><circle cx={70} cy={622} r={14} fill={SK} stroke={INK} strokeWidth={4} /></g>
      </g>
      <Neck shade={SH} w={36} />
      {/* powdered hair rolled over the ears, tied back */}
      <path d="M 92 220 C 80 280 90 330 108 350 L 130 300 Z M 308 220 C 320 280 310 330 292 350 L 270 300 Z" fill={WIG} stroke={INK} strokeWidth={4} />
      {/* a round face with heavy jowls and a double chin */}
      <path d="M 200 128 C 274 128 310 176 312 244 C 314 316 304 366 272 396 C 252 414 228 424 200 424 C 172 424 148 414 128 396 C 96 366 86 316 88 244 C 90 176 126 128 200 128 Z" fill={SK} stroke={INK} strokeWidth={LINE} />
      <path d="M 140 396 C 160 432 240 432 260 396" stroke={SH} strokeWidth={4} fill="none" />
      <path d="M 120 320 Q 130 360 150 380 M 280 320 Q 270 360 250 380" stroke={SH} strokeWidth={3.5} fill="none" />
      <path d="M 88 238 C 80 160 130 112 200 112 C 270 112 320 160 312 238 C 300 200 280 180 260 172 C 230 164 170 164 140 172 C 120 180 100 200 88 238 Z" fill={WIG} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[[104, 236], [296, 236], [102, 274], [298, 274]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={16} ry={14} fill={WIG} stroke={INK} strokeWidth={3} />)}
      <Brow color="#a8a098" y={238} dx={44} w={6} tilt={0} len={24} arch={4} />
      <Eyes open={open * 0.8} px={look * 4} iris="#4a6a9a" y={268} dx={44} rx={13} lid={1} bags mood={mood} />
      <Nose skin={SK} y={268} long={8} w={1.6} />
      <Mouth m={cl(talk)} y={362} w={18} mood={mood} lip="#c47a6a" />
    </Box>
  );
};

// the Waterloo allies ------------------------------------------------------------------------------------------------------------
export const Redcoat: React.FC<Base & { seed?: number; mood?: Mood }> = ({ seed = 0, mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[(seed + 2) % SKINS.length];
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#5a5e66" shoe="#111" />
      <path d={torsoPath(false)} fill="#b8202e" stroke={INK} strokeWidth={LINE} />
      {[440, 480, 520, 560, 600].map((y) => <g key={y}><path d={`M 176 ${y} h -16 M 224 ${y} h 16`} stroke="#f4f2ea" strokeWidth={5} /><circle cx={182} cy={y} r={4} fill="#d8d8d8" /><circle cx={218} cy={y} r={4} fill="#d8d8d8" /></g>)}
      <path d="M 164 396 L 200 418 L 236 396 L 232 414 L 200 434 L 168 414 Z" fill="#f2d040" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M 112 430 L 288 640 M 288 430 L 112 640" stroke="#f6f4ee" strokeWidth={18} />
      <circle cx={200} cy={535} r={10} fill="#d8d8d8" stroke={INK} strokeWidth={2} />
      <Arms color="#b8202e" skin={SK} wave={wave} cuff="#f2d040" />
      <Musket />
      <Face seed={seed + 2} mood={mood} open={open} look={look} talk={talk} moustache={seed % 2 === 1} />
      {/* the "Belgic" shako with its tall false front, brass plate and white plume */}
      <path d="M 134 196 L 130 96 L 150 56 L 250 56 L 270 96 L 266 196 Z" fill="#16161a" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 120 196 C 160 214 240 214 280 196 L 286 210 C 240 232 160 232 114 210 Z" fill="#0e0e10" stroke={INK} strokeWidth={4} />
      <path d="M 184 120 h 32 v 44 l -16 10 l -16 -10 Z" fill="#d8b04a" stroke={INK} strokeWidth={3} />
      <path d="M 252 130 C 262 90 262 50 250 20" stroke="#f4f2ea" strokeWidth={14} strokeLinecap="round" fill="none" />
    </Box>
  );
};
export const Prussian: React.FC<Base & { seed?: number; mood?: Mood }> = ({ seed = 0, mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[(seed + 3) % SKINS.length];
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#6a6e74" shoe="#111" />
      <path d={torsoPath(false)} fill="#1a2238" stroke={INK} strokeWidth={LINE} />
      {[440, 490, 540, 590, 640].map((y) => <circle key={y} cx={200} cy={y} r={5} fill="#d8b04a" stroke={INK} strokeWidth={1.5} />)}
      <path d="M 164 396 L 200 418 L 236 396 L 232 414 L 200 434 L 168 414 Z" fill="#c4242e" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M 112 430 L 288 640" stroke="#f6f4ee" strokeWidth={18} />
      <path d="M 112 600 Q 200 620 288 600" stroke="#1a1a1a" strokeWidth={14} fill="none" />
      <Arms color="#1a2238" skin={SK} wave={wave} cuff="#c4242e" />
      <Musket />
      <Face seed={seed + 3} mood={mood} open={open} look={look} talk={talk} moustache={seed % 2 === 0} />
      {/* shako under a black oilskin cover */}
      <path d="M 134 196 L 128 84 C 160 72 240 72 272 84 L 266 196 Z" fill="#101012" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 120 196 C 160 214 240 214 280 196 L 286 210 C 240 232 160 232 114 210 Z" fill="#0a0a0c" stroke={INK} strokeWidth={4} />
      <circle cx={200} cy={108} r={11} fill="#f4f2ea" stroke={INK} strokeWidth={3} /><circle cx={200} cy={108} r={5} fill="#111" />
    </Box>
  );
};

// flags ---------------------------------------------------------------------------------------------------------------------------
const wav = (w: number, t: number) => (x: number) => Math.sin(t * 3 + x / 50) * (x / w) * 8;
const strip = (x0: number, x1: number, h: number, k: (x: number) => number) => {
  const xs = Array.from({ length: 5 }, (_, i) => x0 + ((x1 - x0) * i) / 4);
  return `M ${xs.map((x) => `${x} ${k(x)}`).join(" L ")} L ${xs.slice().reverse().map((x) => `${x} ${h + k(x)}`).join(" L ")} Z`;
};
export const Tricolore: React.FC<{ w: number; t?: number; pole?: boolean; eagle?: boolean }> = ({ w, t = 0, pole = true, eagle }) => {
  const h = w * (2 / 3), k = wav(w, t);
  return (
    <g>
      {pole && <path d={`M 0 -10 V ${h * 3}`} stroke="#6a5a44" strokeWidth={Math.max(4, w / 30)} strokeLinecap="round" />}
      {pole && eagle && <g transform="translate(0 -30)"><path d="M -22 10 C -18 -10 -6 -20 0 -24 C 6 -20 18 -10 22 10 L 10 4 L 0 16 L -10 4 Z" fill="#d8b04a" stroke={INK} strokeWidth={2.5} /></g>}
      <path d={strip(0, w / 3, h, k)} fill="#1f3a8a" />
      <path d={strip(w / 3, (2 * w) / 3, h, k)} fill="#f4f2ea" />
      <path d={strip((2 * w) / 3, w, h, k)} fill="#c8202e" />
      <path d={strip(0, w, h, k)} fill="none" stroke={INK} strokeWidth={Math.max(2, w / 70)} strokeLinejoin="round" />
    </g>
  );
};
const lily = (x: number, y: number, s: number) => `M ${x} ${y - 14 * s} C ${x + 6 * s} ${y - 6 * s} ${x + 6 * s} ${y + 2 * s} ${x} ${y + 6 * s} C ${x - 6 * s} ${y + 2 * s} ${x - 6 * s} ${y - 6 * s} ${x} ${y - 14 * s} Z M ${x - 2 * s} ${y + 2 * s} C ${x - 10 * s} ${y - 8 * s} ${x - 16 * s} ${y} ${x - 10 * s} ${y + 8 * s} Z M ${x + 2 * s} ${y + 2 * s} C ${x + 10 * s} ${y - 8 * s} ${x + 16 * s} ${y} ${x + 10 * s} ${y + 8 * s} Z M ${x - 10 * s} ${y + 8 * s} H ${x + 10 * s}`;
export const RoyalFlag: React.FC<{ w: number; t?: number; pole?: boolean }> = ({ w, t = 0, pole = true }) => {
  const h = w * (2 / 3), k = wav(w, t);
  return (
    <g>
      {pole && <path d={`M 0 -10 V ${h * 3}`} stroke="#6a5a44" strokeWidth={Math.max(4, w / 30)} strokeLinecap="round" />}
      <path d={strip(0, w, h, k)} fill="#f6f4ec" stroke={INK} strokeWidth={Math.max(2, w / 70)} strokeLinejoin="round" />
      {[[0.3, 0.35], [0.7, 0.35], [0.5, 0.7]].map(([fx, fy], i) => <path key={i} d={lily(w * fx, h * fy + k(w * fx), w / 120)} fill="#d8b04a" stroke={INK} strokeWidth={1.5} />)}
    </g>
  );
};
