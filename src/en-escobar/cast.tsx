import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, Suit, torsoPath } from "../en-ceausescu/_ref/SyriaCast";
import { Boots, Box, Ears, Face, Neck, Nose, RifleAK, SKINS, type Mood } from "../en-prigozhin/cast";

// Cast for the English Escobar video (new: no Persian version). Same rig as the other videos: a 400x800 box, feet at
// y≈766, ink outlines; every character takes blink/talk/look/wave/height.
//   Escobar — tanned skin; full, round face that gets heavier with the years; thick dark wavy hair; a thick black
//             moustache from the late 1970s on; brown eyes under heavy lids.
//             variant "young"    — 1970s petty thief: slim, no moustache, longer hair, patterned open-collar shirt;
//                     "boss"     — 1980s cartel boss: moustache, white polo shirt, gold watch, jeans;
//                     "congress" — 1982: grey suit and tie;
//                     "prison"   — 1991–92, La Catedral: navy windbreaker over a polo;
//                     "fugitive" — 1993: heavy, full dark beard, blue polo shirt untucked, jeans, barefoot.
//   Minister  — the justice minister (Rodrigo Lara Bonilla, 1984): young, dark suit (drawn generic, no likeness claim).
//   Police    — Colombian National Police: olive uniform, green kepi. SearchBloc — helmet, black vest, rifle.
//   DEA       — an American agent: navy windbreaker with yellow "DEA", cap. Sicario — a hitman: cap, sunglasses, pistol.
//   Villager  — the poor of Medellín's slums (seed). ColombiaFlag — yellow (top half), blue, red.
const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
const cl = (v: number) => Math.min(1, Math.max(0, v));

const EscHead: React.FC<{ age: "young" | "mid" | "heavy"; mood: Mood; open: number; look: number; talk: number; moustache?: boolean; beard?: boolean }> = ({ age, mood, open, look, talk, moustache, beard }) => {
  const SKIN = "#dcaa80", SHADE = "#bb8862", HAIR = "#1c1410";
  const w = age === "young" ? 86 : age === "mid" ? 96 : 104;
  const jow = age === "heavy" ? 1.08 : age === "mid" ? 1.03 : 0.96;
  const face = `M 200 120 C ${200 + w * 0.86} 120 ${200 + w} 168 ${200 + w} 236 C ${200 + w * jow} 300 ${200 + w * jow * 0.96} 350 ${200 + w * 0.76} 382 C ${200 + w * 0.56} 408 ${200 + w * 0.3} 416 200 416 C ${200 - w * 0.3} 416 ${200 - w * 0.56} 408 ${200 - w * 0.76} 382 C ${200 - w * jow * 0.96} 350 ${200 - w * jow} 300 ${200 - w} 236 C ${200 - w} 168 ${200 - w * 0.86} 120 200 120 Z`;
  const stern = mood === "stern";
  // thick wavy hair: a dome with curly bumps along the top and a side part
  const bumps = Array.from({ length: 7 }, (_, i) => { const a = Math.PI * (0.08 + i * 0.14); return [200 - Math.cos(a) * (w + 4), 214 - Math.sin(a) * (w * 0.98)]; });
  return (
    <g>
      <Neck shade={SHADE} w={age === "young" ? 26 : 34} />
      <Ears skin={SKIN} dx={w + 2} y={272} out={4} />
      <path d={face} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <g fill={HAIR} stroke={INK} strokeWidth={4.5} strokeLinejoin="round">
        <path d={`M ${200 - w - 6} ${age === "young" ? 270 : 244} C ${200 - w - 14} 150 ${200 - w * 0.4} 96 200 96 C ${200 + w * 0.4} 96 ${200 + w + 14} 150 ${200 + w + 6} ${age === "young" ? 270 : 244} C ${200 + w - 4} 206 ${200 + w - 14} 186 ${200 + w - 30} 178 C ${200 + 30} 160 ${200 - 20} 170 ${200 - w + 34} 176 C ${200 - w + 14} 188 ${200 - w + 2} 210 ${200 - w - 6} ${age === "young" ? 270 : 244} Z`} />
        {bumps.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={22} />)}
      </g>
      <path d={`M ${200 - w * 0.86} 150 Q 200 100 ${200 + w * 0.86} 150`} fill={HAIR} stroke="none" />
      <path d="M 150 132 Q 176 120 196 132" stroke="#3a2a20" strokeWidth={3} fill="none" opacity={0.7} />
      <Brow color={HAIR} y={238} dx={40} w={9} tilt={stern ? 9 : 1} len={27} arch={mood === "scared" ? 12 : 5} />
      <Eyes open={open} px={look * 4} iris="#3a2414" y={264} dx={40} rx={14} lid={0.45} bags={age !== "young"} mood={mood} />
      <Nose skin={SKIN} y={262} long={4} w={1.5} />
      {age !== "young" && <path d="M 168 324 Q 156 346 164 372 M 232 324 Q 244 346 236 372" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />}
      {age === "heavy" && <path d={`M ${200 - w * 0.6} 392 Q 200 436 ${200 + w * 0.6} 392`} stroke={SHADE} strokeWidth={3} fill="none" opacity={0.6} />}
      {beard && <path d={`M ${200 - w + 2} 286 C ${200 - w + 4} 370 ${200 - 50} 432 200 434 C ${200 + 50} 432 ${200 + w - 4} 370 ${200 + w - 2} 286 C ${200 + w - 20} 330 ${200 + 50} 350 ${200 + 30} 352 C ${200 + 14} 346 ${200 - 14} 346 ${200 - 30} 352 C ${200 - 50} 350 ${200 - w + 20} 330 ${200 - w + 2} 286 Z`} fill={HAIR} opacity={0.95} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />}
      <Mouth m={cl(talk)} y={364} w={20} mood={mood} />
      {moustache && <path d="M 152 352 C 160 330 186 326 200 336 C 214 326 240 330 248 352 C 240 358 226 350 214 350 C 208 348 204 348 200 350 C 196 348 192 348 186 350 C 174 350 160 358 152 352 Z" fill={HAIR} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />}
    </g>
  );
};

// Pablo Escobar -----------------------------------------------------------------------------------------------------------
export const Escobar: React.FC<Base & { variant?: "young" | "boss" | "congress" | "prison" | "fugitive"; mood?: Mood }> = ({ variant = "boss", mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#dcaa80";
  const open = 10 * (1 - cl(blink));
  const v = variant;
  const Polo: React.FC<{ c: string; broad?: boolean }> = ({ c, broad }) => (
    <g>
      <path d={torsoPath(false, broad)} fill={c} stroke={INK} strokeWidth={LINE} />
      <path d="M 168 398 L 200 420 L 232 398 L 238 414 L 200 440 L 162 414 Z" fill={c} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 200 420 V 476" stroke={INK} strokeWidth={3} />
      {[440, 462].map((y) => <circle key={y} cx={206} cy={y} r={3.5} fill={INK} />)}
    </g>
  );
  return (
    <Box height={height}>
      {v === "young" && (
        <g>
          <Legs color="#4a5a7c" shoe="#3a2a1e" slim />
          <path d={torsoPath(true)} fill="#c8743a" stroke={INK} strokeWidth={LINE} />
          <defs><clipPath id="escY"><path d={torsoPath(true)} /></clipPath></defs>
          <g clipPath="url(#escY)">{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={110 + (i % 4) * 60 + (Math.floor(i / 4) % 2) * 30} cy={450 + Math.floor(i / 4) * 70} r={14} fill="#e8b04a" opacity={0.8} />)}</g>
          <path d="M 170 400 L 200 456 L 230 400" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 170 400 L 150 432 L 196 450 M 230 400 L 250 432 L 204 450" fill="none" stroke={INK} strokeWidth={4} />
          <Arms color="#c8743a" skin={SKIN} wave={wave} slim />
        </g>
      )}
      {v === "boss" && (
        <g>
          <Legs color="#3e4e6e" shoe="#5a3a22" />
          <Polo c="#f2efe6" broad />
          <Arms color="#f2efe6" skin={SKIN} wave={wave} />
          <rect x={86} y={620} width={20} height={14} rx={4} fill="#e8c040" stroke={INK} strokeWidth={2.5} />
        </g>
      )}
      {v === "congress" && (
        <g>
          <Legs color="#4a4e58" />
          <Suit jacket="#5a5e68" lapel="#4a4e58" tie="#7a1f2e" broad />
          <Arms color="#5a5e68" skin={SKIN} wave={wave} cuff="#f4f4f0" />
        </g>
      )}
      {v === "prison" && (
        <g>
          <Legs color="#3e4e6e" shoe="#f2f0ea" />
          <path d={torsoPath(false, true)} fill="#22304a" stroke={INK} strokeWidth={LINE} />
          <path d="M 172 398 L 200 430 L 228 398 Z" fill="#f2efe6" stroke={INK} strokeWidth={3.5} />
          <path d="M 200 430 V 676" stroke="#c8c8c8" strokeWidth={4} />
          <path d="M 160 400 L 150 430 L 190 420 M 240 400 L 250 430 L 210 420" fill="#2a3a56" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <Arms color="#22304a" skin={SKIN} wave={wave} />
        </g>
      )}
      {v === "fugitive" && (
        <g>
          <Legs color="#3e4e6e" shoe={SKIN} />
          <Polo c="#3a6aaa" broad />
          <Arms color="#3a6aaa" skin={SKIN} wave={wave} />
        </g>
      )}
      <EscHead age={v === "young" ? "young" : v === "fugitive" || v === "prison" ? "heavy" : "mid"} mood={mood} open={open} look={look} talk={talk} moustache={v !== "young"} beard={v === "fugitive"} />
    </Box>
  );
};

// the justice minister (1984) ----------------------------------------------------------------------------------------------
export const Minister: React.FC<Base & { mood?: Mood }> = ({ mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[0];
  return (
    <Box height={height}>
      <Legs color="#1e2230" />
      <Suit jacket="#22283a" lapel="#1a1e2c" tie="#1f3a7a" slim />
      <Arms color="#22283a" skin={SK} wave={wave} cuff="#f4f4f0" slim />
      <Face seed={8} mood={mood} open={10 * (1 - cl(blink))} look={look} talk={talk} />
    </Box>
  );
};

// Colombian National Police officer ----------------------------------------------------------------------------------------
export const Police: React.FC<Base & { seed?: number; mood?: Mood }> = ({ seed = 0, mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[(seed + 2) % SKINS.length];
  const G = "#4e5c3a";
  return (
    <Box height={height}>
      <Legs color={G} shoe="#121212" />
      <Boots color="#141414" />
      <path d={torsoPath()} fill={G} stroke={INK} strokeWidth={LINE} />
      <path d="M 176 398 L 200 432 L 224 398" fill="#3e4a2e" stroke={INK} strokeWidth={4} />
      <path d="M 112 470 Q 160 500 190 470" stroke="#f2f0ea" strokeWidth={5} fill="none" />
      <path d="M 120 600 H 280" stroke="#2a2a20" strokeWidth={14} />
      <path d="M 236 448 l 14 -8 l 14 8 l -4 18 h -20 Z" fill="#e8c040" stroke={INK} strokeWidth={2.5} />
      <Arms color={G} skin={SK} wave={wave} />
      <Face seed={seed + 2} mood={mood} open={10 * (1 - cl(blink))} look={look} talk={talk} moustache={seed % 2 === 0} />
      {/* green kepi */}
      <path d="M 112 196 C 112 128 288 128 288 196 Z" fill={G} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 106 196 H 294 L 300 214 H 100 Z" fill="#2a3020" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={200} cy={170} r={11} fill="#e8c040" stroke={INK} strokeWidth={2.5} />
    </Box>
  );
};

// Search Bloc commando -----------------------------------------------------------------------------------------------------
export const SearchBloc: React.FC<Base & { seed?: number; mood?: Mood; rifle?: boolean }> = ({ seed = 0, mood = "stern", rifle = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[(seed + 1) % SKINS.length];
  return (
    <Box height={height}>
      <Legs color="#3a4430" shoe="#121212" />
      <Boots color="#141414" />
      <path d={torsoPath(false, true)} fill="#3a4430" stroke={INK} strokeWidth={LINE} />
      <path d="M 122 436 L 278 436 L 284 640 L 116 640 Z" fill="#1c1c1e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {[0, 1, 2].map((i) => <rect key={i} x={134 + i * 46} y={556} width={38} height={62} rx={6} fill="#2a2a2c" stroke={INK} strokeWidth={3} />)}
      <rect x={150} y={470} width={100} height={30} rx={4} fill="#1c1c1e" /><text x={200} y={493} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={22} fill="#e8e4d8">POLICÍA</text>
      <Arms color="#3a4430" skin={SK} wave={wave} />
      {rifle && <RifleAK x={150} y={580} rot={-20} />}
      <Face seed={seed + 1} mood={mood} open={10 * (1 - cl(blink))} look={look} talk={talk} hair="none" moustache={seed % 2 === 1} />
      <path d="M 104 236 C 100 120 300 120 296 236 L 280 236 C 276 160 124 160 120 236 Z" fill="#2a3022" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 104 236 C 100 120 300 120 296 236 C 250 196 150 196 104 236 Z" fill="#323a28" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
    </Box>
  );
};

// DEA agent ----------------------------------------------------------------------------------------------------------------
export const DEA: React.FC<Base & { seed?: number; mood?: Mood }> = ({ seed = 1, mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[seed % SKINS.length];
  return (
    <Box height={height}>
      <Legs color="#4a4a42" shoe="#3a2a1e" />
      <path d={torsoPath()} fill="#1e2a4a" stroke={INK} strokeWidth={LINE} />
      <path d="M 176 398 L 200 428 L 224 398" fill="#e8e4d8" stroke={INK} strokeWidth={3.5} />
      <path d="M 200 428 V 676" stroke="#141c34" strokeWidth={4} />
      <text x={248} y={500} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={40} fill="#f0c400">DEA</text>
      <Arms color="#1e2a4a" skin={SK} wave={wave} />
      <Face seed={seed} mood={mood} open={10 * (1 - cl(blink))} look={look} talk={talk} />
      <path d="M 116 196 C 116 128 284 128 284 196 Z" fill="#1e2a4a" stroke={INK} strokeWidth={LINE} />
      <path d="M 200 196 H 314 Q 300 214 200 214 Z" fill="#141c34" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <text x={200} y={178} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={26} fill="#f0c400">DEA</text>
    </Box>
  );
};

// a sicario (hitman) ------------------------------------------------------------------------------------------------------
export const Sicario: React.FC<Base & { seed?: number; gun?: boolean }> = ({ seed = 0, gun = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[(seed + 2) % SKINS.length];
  return (
    <Box height={height}>
      <Legs color="#2a2a30" shoe="#f2f0ea" slim />
      <path d={torsoPath(true)} fill="#3a2a22" stroke={INK} strokeWidth={LINE} />
      <path d="M 174 400 L 200 440 L 226 400 Z" fill="#e8e4d8" stroke={INK} strokeWidth={3.5} />
      <path d="M 166 400 L 154 450 L 192 434 M 234 400 L 246 450 L 208 434" fill="none" stroke={INK} strokeWidth={4} />
      <Arms color="#3a2a22" skin={SK} wave={wave} slim />
      {gun && <g transform="translate(300 600) rotate(-10)"><path d="M -6 -10 H 52 V 6 H 12 L 8 30 H -6 Z" fill="#1a1a1c" stroke={INK} strokeWidth={3} strokeLinejoin="round" /></g>}
      <Face seed={seed + 2} mood="stern" open={10 * (1 - cl(blink))} look={look} talk={talk} />
      {/* sunglasses and a cap */}
      <path d="M 140 254 H 260 L 256 282 Q 236 292 214 282 L 206 264 H 194 L 186 282 Q 164 292 144 282 Z" fill="#141416" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M 114 200 C 114 124 286 124 286 200 Z" fill="#a8241e" stroke={INK} strokeWidth={LINE} />
      <path d="M 200 200 H 316 Q 300 220 200 218 Z" fill="#7a1a16" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    </Box>
  );
};

// the poor of Medellín ----------------------------------------------------------------------------------------------------
export const Villager: React.FC<Base & { seed?: number; mood?: Mood; kind?: "man" | "woman" | "kid" }> = ({ seed = 0, mood = "smile", kind = "man", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const [SK] = SKINS[(seed + 2) % SKINS.length];
  const top = ["#e8c050", "#c84a3a", "#4a8ab8", "#6aa060", "#f2efe6"][seed % 5];
  const h = kind === "kid" ? height * 0.66 : height;
  return (
    <Box height={h}>
      <Legs color={kind === "woman" ? "#7a4a6a" : "#5a5a52"} shoe="#5a3a22" slim={kind !== "man"} />
      <path d={torsoPath(kind !== "man")} fill={top} stroke={INK} strokeWidth={LINE} />
      <path d="M 176 400 Q 200 424 224 400" fill="none" stroke={INK} strokeWidth={4} />
      <Arms color={top} skin={SK} wave={wave} slim={kind !== "man"} />
      <Face seed={seed + 2} mood={mood} open={10 * (1 - cl(blink))} look={look} talk={talk} hair={kind === "woman" ? "long" : "short"} moustache={kind === "man" && seed % 2 === 0} />
    </Box>
  );
};

export const ColombiaFlag: React.FC<{ w: number; t?: number; pole?: boolean }> = ({ w, t = 0, pole = true }) => {
  const h = w * 0.66;
  const wv = (x: number) => Math.sin(t * 3 + x / 60) * (x / w) * 10;
  const band = (y0: number, y1: number) => `M 0 ${y0} C ${w * 0.33} ${y0 + wv(w * 0.33)} ${w * 0.66} ${y0 + wv(w * 0.66)} ${w} ${y0 + wv(w)} L ${w} ${y1 + wv(w)} C ${w * 0.66} ${y1 + wv(w * 0.66)} ${w * 0.33} ${y1 + wv(w * 0.33)} 0 ${y1} Z`;
  return (
    <svg width={w + (pole ? 30 : 0)} height={h + 40} viewBox={`${pole ? -30 : 0} -20 ${w + (pole ? 30 : 0)} ${h + 40}`} style={{ overflow: "visible" }}>
      {pole && <path d={`M -12 -20 V ${h * 2.2}`} stroke="#5a4a3a" strokeWidth={12} strokeLinecap="round" />}
      <path d={band(0, h / 2)} fill="#fcd116" />
      <path d={band(h / 2, h * 0.75)} fill="#003893" />
      <path d={band(h * 0.75, h)} fill="#ce1126" />
      <path d={band(0, h)} fill="none" stroke={INK} strokeWidth={4} />
    </svg>
  );
};
