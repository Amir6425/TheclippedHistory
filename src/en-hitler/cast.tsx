import React from "react";

// Cast for the English Hitler video (inspired by the Persian V07 cast, not copied). Same 400x800 rig box and line style.
//   Real people keep their faces and likeness; only the clothes are new:
//     Hitler "young"   Vienna 1908–13: worn brown-grey overcoat, knitted grey scarf, bowler hat, a sketch portfolio under the arm
//            "soldier" 1914–18: grey-green tunic with a dispatch runner's satchel strap, M1916 steel helmet, Iron Cross ribbon
//            "speaker" 1920s: dark double-breasted suit, white shirt and dark tie, the plain red armband (no emblem)
//            "leader"  1939–44: double-breasted field-grey greatcoat with dark-green lapels, Iron Cross; peaked cap with silver cord
//            "bunker"  April 1945: plain dark tunic, collar open, no belt; grey, sagging face
//     EvaBraun   coral summer dress with small white flowers and a white collar; "dark" = the black silk dress of the wedding
//     Stauffenberg  the light summer tunic he wore on 20 July 1944, eye patch, the briefcase with the bomb
//   GermanSoldier, RedSoldier, Professor — minor characters: new faces and new clothes.
//     GermanSoldier  long greatcoat, helmet with a net cover, own face per seed
//     RedSoldier     quilted telogreika, SSh-40 helmet with a red star, PPSh with the drum, own face per seed
//     Professor      clean-shaven examiner: grey side-whiskers, monocle, bow tie, grey frock coat

const INK = "#1d1512";
const LINE = 6;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
type Common = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };

// shared parts ────────────────────────────────────────────────────────────────────────────────────────────────
const Torso: React.FC<{ fill: string; long?: boolean; stoop?: boolean }> = ({ fill, long, stoop }) => (
  <path d={long
    ? "M 200 392 C 296 392 316 480 316 570 L 326 772 L 74 772 L 84 570 C 84 480 104 392 200 392 Z"
    : `M 200 ${stoop ? 404 : 396} C 292 ${stoop ? 404 : 396} 312 480 310 566 C 308 620 302 650 294 668 L 106 668 C 98 650 92 620 90 566 C 88 480 108 ${stoop ? 404 : 396} 200 ${stoop ? 404 : 396} Z`}
    fill={fill} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
);
const Legs: React.FC<{ color: string; boots?: boolean }> = ({ color, boots }) => (
  <g>
    <path d="M 168 650 L 162 760 M 232 650 L 238 760" stroke={color} strokeWidth={30} strokeLinecap="round" />
    {boots && <path d="M 162 700 L 162 760 M 238 700 L 238 760" stroke="#16130f" strokeWidth={34} strokeLinecap="round" />}
    <g fill="#16130f"><ellipse cx={156} cy={768} rx={26} ry={9} /><ellipse cx={244} cy={768} rx={26} ry={9} /></g>
  </g>
);
const Arm: React.FC<{ side: "l" | "r"; color: string; skin: string; wave?: number; salute?: boolean }> = ({ side, color, skin, wave = 0 }) => {
  const l = side === "l";
  const sx = l ? 104 : 296, hx = l ? 88 : 312;
  const d = `M ${sx} 470 Q ${l ? 78 : 322} 540 ${hx} 612`;
  return (
    <g transform={l ? `rotate(${wave * 150} ${sx} 470)` : undefined}>
      <path d={d} stroke={color} strokeWidth={28} fill="none" strokeLinecap="round" />
      <path d={d} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.4} />
      <circle cx={hx} cy={620} r={13} fill={skin} stroke={INK} strokeWidth={4} />
    </g>
  );
};
const IronCross: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -4 -16 L 4 -16 L 6 -6 L 16 -4 L 16 4 L 6 6 L 4 16 L -4 16 L -6 6 L -16 4 L -16 -4 L -6 -6 Z" fill="#1a1a1a" stroke="#d8d8d8" strokeWidth={2} />
  </g>
);
const Eyes: React.FC<{ open: number; px: number; iris: string; y?: number; bags?: boolean; stare?: boolean; patch?: "l" }> = ({ open, px, iris, y = 262, bags, stare, patch }) => (
  <g>
    {[160, 240].map((x) => {
      if (patch === "l" && x === 240) return null;
      return open > 2 ? (
        <g key={x}>
          <ellipse cx={x} cy={y} rx={15} ry={open * (stare ? 0.68 : 0.58)} fill="#f8f2e8" stroke={INK} strokeWidth={3} />
          <circle cx={x + px} cy={y + 1} r={Math.min(7, open * 0.55)} fill={iris} />
          <circle cx={x + px} cy={y + 1} r={Math.min(3.4, open * 0.3)} fill="#111" />
          <circle cx={x + px + 2.5} cy={y - 2} r={2} fill="#fff" />
          {bags && <path d={`M ${x - 14} ${y + 14} Q ${x} ${y + 22} ${x + 14} ${y + 14}`} stroke="#8a6a5a" strokeWidth={3} fill="none" />}
        </g>
      ) : <path key={x} d={`M ${x - 15} ${y + 1} Q ${x} ${y + 6} ${x + 15} ${y + 1}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />;
    })}
    {patch === "l" && (
      <g>
        <path d="M 120 214 L 290 296" stroke="#111" strokeWidth={5} />
        <ellipse cx={240} cy={262} rx={24} ry={20} fill="#111" stroke={INK} strokeWidth={3} />
      </g>
    )}
  </g>
);
const Mouth: React.FC<{ m: number; y: number; smile?: boolean; frown?: boolean; lip?: string }> = ({ m, y, smile, frown, lip = INK }) => m > 0.05
  ? <ellipse cx={200} cy={y + m * 3} rx={13} ry={3 + m * 10} fill="#4a1914" stroke={INK} strokeWidth={3} />
  : smile ? <path d={`M 178 ${y - 4} Q 200 ${y + 14} 222 ${y - 4}`} stroke={lip} strokeWidth={4} fill="none" strokeLinecap="round" />
  : <path d={`M 184 ${y} Q 200 ${y + (frown ? -4 : 2)} 216 ${y}`} stroke={lip} strokeWidth={4} fill="none" strokeLinecap="round" />;

// ── Adolf Hitler ─────────────────────────────────────────────────────────────────────────────────────────────
export type HitlerVariant = "young" | "soldier" | "speaker" | "leader" | "bunker";
export const Hitler: React.FC<Common & { variant?: HitlerVariant; mood?: "neutral" | "angry" | "smug" | "tired"; cap?: boolean; fist?: number }> = ({
  variant = "leader", mood = "neutral", cap = false, fist = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800,
}) => {
  const bunker = variant === "bunker";
  const SKIN = bunker ? "#d8c0ac" : "#e6c0a0", SHADE = bunker ? "#b49c88" : "#c99a7a";
  const open = 12 * (1 - clamp(blink));
  const m = clamp(talk);
  const px = look * 4;
  const angry = mood === "angry";
  const coat = variant === "young" ? "#5a4c3e" : variant === "speaker" ? "#2e3038" : variant === "soldier" ? "#6c7462" : variant === "leader" ? "#5e6252" : "#3e4038";
  const bigMoustache = false; // every variant wears the famous short toothbrush moustache
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color={variant === "young" ? "#3a342c" : variant === "speaker" ? "#2e3038" : variant === "bunker" ? "#2e302a" : "#4a4e40"} boots={variant !== "young" && variant !== "speaker"} />
      <Arm side="r" color={coat} skin={SKIN} />
      {variant === "young" ? <Torso fill={coat} long /> : <Torso fill={coat} stoop={bunker} />}
      {/* clothing details */}
      {variant === "young" && (
        <g>
          <path d="M 168 400 L 200 462 L 232 400 Z" fill="#d8d0bc" stroke={INK} strokeWidth={4} />
          {/* worn overcoat: lapels, patched pocket, frayed hem */}
          <path d="M 150 400 L 194 500 L 176 772 M 250 400 L 206 500 L 224 772" stroke="#3e342a" strokeWidth={5} fill="none" />
          <rect x={232} y={600} width={54} height={44} rx={4} fill="#6a5a48" stroke={INK} strokeWidth={3} />
          <path d="M 240 612 l 10 8 M 262 610 l 12 10" stroke="#3e342a" strokeWidth={3} />
          <path d="M 86 760 l 10 -12 l 10 12 l 10 -12 M 290 760 l 10 -12 l 10 12" stroke="#3e342a" strokeWidth={3} fill="none" />
          {/* knitted grey scarf */}
          <path d="M 160 392 Q 200 418 240 392 L 244 412 Q 200 440 156 412 Z" fill="#8a8c90" stroke={INK} strokeWidth={4} />
          <path d="M 222 414 L 238 520 L 214 524 L 206 420 Z" fill="#8a8c90" stroke={INK} strokeWidth={4} />
          {[440, 470, 500].map((y) => <path key={y} d={`M 212 ${y} l 22 -2`} stroke="#6a6c70" strokeWidth={3} />)}
          {/* flat sketch portfolio tied with a string */}
          <g transform="rotate(-12 300 600)"><rect x={278} y={520} width={60} height={150} rx={4} fill="#3a5a6a" stroke={INK} strokeWidth={4} /><path d="M 278 594 H 338" stroke="#e8dcc0" strokeWidth={4} /><rect x={286} y={530} width={40} height={30} fill="#efe6cf" stroke={INK} strokeWidth={2} /></g>
        </g>
      )}
      {variant === "soldier" && (
        <g>
          {/* grey-green tunic with a stand collar, hidden buttons, two skirt pockets */}
          <path d="M 156 398 L 200 414 L 244 398 L 240 424 L 200 436 L 160 424 Z" fill="#5a624e" stroke={INK} strokeWidth={4} />
          <path d="M 200 436 V 668" stroke="#4e5644" strokeWidth={4} />
          {[124, 226].map((x) => <rect key={x} x={x} y={612} width={50} height={44} rx={4} fill="#626a56" stroke={INK} strokeWidth={3} />)}
          <path d="M 100 600 H 300" stroke="#4a3a28" strokeWidth={12} />
          {/* dispatch runner: satchel strap across the chest */}
          <path d="M 244 402 L 130 600" stroke="#7a5a36" strokeWidth={12} />
          {/* Iron Cross 2nd class: the black-white-red ribbon through the buttonhole */}
          <path d="M 200 470 l -14 -10 l 0 20 Z M 200 470 l 14 -10 l 0 20 Z" fill="#111" stroke="#f2efe6" strokeWidth={2} />
          <path d="M 196 470 h 8" stroke="#c4161c" strokeWidth={4} />
        </g>
      )}
      {variant === "speaker" && (
        <g>
          {/* dark double-breasted suit, white shirt, dark tie */}
          <path d="M 166 400 L 200 456 L 234 400 Z" fill="#f2efe6" stroke={INK} strokeWidth={4} />
          <path d="M 194 414 L 206 414 L 209 470 L 200 482 L 191 470 Z" fill="#5a1e24" stroke={INK} strokeWidth={3} />
          <path d="M 150 400 L 194 500 L 214 668 M 250 400 L 206 500" stroke="#1e2026" strokeWidth={5} fill="none" />
          {[[226, 520], [226, 580], [176, 520], [176, 580]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={6} fill="#1a1a1e" stroke="#5a5c66" strokeWidth={2} />)}
          <path d="M 240 440 l 22 -4" stroke="#f2efe6" strokeWidth={6} />
        </g>
      )}
      {variant === "leader" && (
        <g>
          {/* double-breasted greatcoat: wide dark-green lapels, two rows of buttons, belt */}
          <path d="M 166 400 L 200 452 L 234 400 Z" fill="#f2efe6" stroke={INK} strokeWidth={4} />
          <path d="M 194 412 L 206 412 L 208 452 L 200 460 L 192 452 Z" fill="#2a2a2a" />
          <path d="M 150 398 L 200 470 L 176 520 L 132 430 Z M 250 398 L 200 470 L 224 520 L 268 430 Z" fill="#3e4a3a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {[540, 600].map((y) => [172, 228].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r={7} fill="#a8a488" stroke={INK} strokeWidth={2} />))}
          <IronCross x={232} y={500} s={0.85} />
          <path d="M 96 620 H 304" stroke="#2a2018" strokeWidth={13} />
          <rect x={186} y={610} width={28} height={22} rx={3} fill="#a8a488" stroke={INK} strokeWidth={3} />
        </g>
      )}
      {bunker && (
        <g>
          {/* plain dark tunic, collar open, no belt, sagging */}
          <path d="M 168 404 L 200 458 L 232 404 Z" fill="#c8c4b8" stroke={INK} strokeWidth={4} />
          <path d="M 152 404 L 196 470 L 196 668 M 248 404 L 204 470" stroke="#2a2c26" strokeWidth={5} fill="none" />
          {[500, 560, 620].map((y) => <circle key={y} cx={208} cy={y} r={5} fill="#6a6a60" stroke={INK} strokeWidth={2} />)}
          <IronCross x={150} y={516} s={0.8} />
        </g>
      )}
      {/* armband on the raised arm (speaker): plain red band with a white disc, no emblem */}
      <g transform={`rotate(${wave * 150} 104 470)`}>
        <path d="M 104 470 Q 78 540 88 612" stroke={coat} strokeWidth={28} fill="none" strokeLinecap="round" />
        {variant === "speaker" && <g><path d="M 86 520 L 112 516" stroke="#c4161c" strokeWidth={30} /><circle cx={99} cy={518} r={9} fill="#fff" /></g>}
        <circle cx={88} cy={620} r={fist > 0.5 ? 16 : 13} fill={SKIN} stroke={INK} strokeWidth={4} />
      </g>

      {/* neck */}
      <path d="M 178 360 L 178 402 L 222 402 L 222 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {/* ears */}
      <ellipse cx={108} cy={272} rx={16} ry={27} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={292} cy={272} rx={16} ry={27} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* head: oval, full lower face */}
      <path d={`M 200 136 C 262 136 290 182 290 248 C 290 306 280 348 260 374 C 244 396 224 ${bunker ? 410 : 404} 200 ${bunker ? 410 : 404} C 176 ${bunker ? 410 : 404} 156 396 140 374 C 120 348 110 306 110 248 C 110 182 138 136 200 136 Z`}
        fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {bunker && <path d="M 140 330 Q 150 360 172 372 M 260 330 Q 250 360 228 372" stroke={SHADE} strokeWidth={4} fill="none" strokeLinecap="round" />}
      {/* hair: parted on his right (viewer's left), forelock combed down across the forehead to the viewer's right */}
      {variant !== "young" && variant !== "soldier" && !cap && (
        <g>
          <path d="M 112 230 C 104 162 142 122 200 120 C 262 122 298 162 290 232 C 284 214 278 200 270 190 C 240 206 200 222 150 228 C 136 214 128 206 124 196 C 118 208 114 218 112 230 Z"
            fill={bunker ? "#4a3e36" : "#2a1e16"} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 150 228 C 200 222 250 210 272 188 C 276 214 268 236 256 248 C 230 240 196 236 150 228 Z" fill={bunker ? "#4a3e36" : "#2a1e16"} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 146 150 L 150 210" stroke="#f0d8c0" strokeWidth={3} opacity={0.5} />
        </g>
      )}
      {variant === "young" && (
        <g>
          <path d="M 112 232 C 106 166 144 128 200 126 C 258 128 294 166 288 232 C 270 210 240 204 200 206 C 160 204 130 212 112 232 Z" fill="#2a1e16" stroke={INK} strokeWidth={5} />
          {/* bowler hat */}
          <path d="M 84 196 C 120 182 280 182 316 196 C 300 210 100 210 84 196 Z" fill="#26221e" stroke={INK} strokeWidth={5} />
          <path d="M 126 192 C 122 132 156 104 200 104 C 244 104 278 132 274 192 Z" fill="#2e2a24" stroke={INK} strokeWidth={5} />
          <path d="M 128 180 H 272" stroke="#4a3c2e" strokeWidth={8} />
          <path d="M 160 130 q 20 -14 50 -10" stroke="#4a443c" strokeWidth={4} fill="none" />
        </g>
      )}
      {variant === "soldier" && (
        <g>
          <path d="M 112 232 C 106 170 140 140 200 140 C 260 140 294 170 288 232 C 270 216 240 210 200 210 C 160 210 130 216 112 232 Z" fill="#2a1e16" stroke={INK} strokeWidth={5} />
          {/* M1916 steel helmet: deep skirt, side lugs */}
          <path d="M 96 236 C 88 140 140 96 200 96 C 260 96 312 140 304 236 C 296 226 290 220 284 218 L 286 196 C 276 212 124 212 114 196 L 116 218 C 110 220 104 226 96 236 Z" fill="#5e6658" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 116 198 C 170 212 230 212 284 198" stroke="#454c40" strokeWidth={5} fill="none" />
          {[110, 290].map((x) => <circle key={x} cx={x} cy={186} r={8} fill="#4a5244" stroke={INK} strokeWidth={3} />)}
          <path d="M 150 120 q 30 -12 70 -6" stroke="#7a8270" strokeWidth={5} fill="none" />
        </g>
      )}
      {cap && (variant === "leader" || bunker) && (
        <g>
          <path d="M 90 186 C 90 120 140 92 200 92 C 260 92 310 120 310 186 Z" fill="#5e6252" stroke={INK} strokeWidth={5} />
          <rect x={112} y={176} width={176} height={30} fill="#2e3a2c" stroke={INK} strokeWidth={4} />
          <path d="M 120 206 Q 200 236 280 206 L 284 214 Q 200 248 116 214 Z" fill="#141414" stroke={INK} strokeWidth={4} />
          <path d="M 120 186 Q 200 196 280 186" stroke="#d8d8d8" strokeWidth={5} fill="none" />
          <circle cx={200} cy={150} r={10} fill="#c8c8c8" stroke={INK} strokeWidth={3} />
        </g>
      )}
      {/* brows */}
      <path d={`M 136 ${238 + (angry ? 2 : 0)} Q 160 ${228 + (angry ? 8 : 0)} 186 ${236 + (angry ? 10 : 0)}`} stroke={bunker ? "#5a4e46" : "#2a1e16"} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M 264 ${238 + (angry ? 2 : 0)} Q 240 ${228 + (angry ? 8 : 0)} 214 ${236 + (angry ? 10 : 0)}`} stroke={bunker ? "#5a4e46" : "#2a1e16"} strokeWidth={9} fill="none" strokeLinecap="round" />
      <Eyes open={mood === "tired" || bunker ? open * 0.75 : open} px={px} iris="#5a8ab8" bags={bunker || mood === "tired"} stare={angry} />
      {/* nose: straight, fleshy at the tip */}
      <path d="M 196 268 C 196 290 190 306 182 318 C 190 334 212 334 220 318 C 212 306 206 290 206 270" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 184 320 q 7 5 12 0 M 206 320 q 5 5 12 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* moustache: the square toothbrush (wider and bushier in Vienna and the trenches) */}
      {bigMoustache
        ? <path d="M 150 344 C 170 330 190 332 200 338 C 210 332 230 330 250 344 C 236 356 214 354 200 350 C 186 354 164 356 150 344 Z" fill="#2a1e16" stroke={INK} strokeWidth={3} />
        : <rect x={180} y={331} width={40} height={20} rx={3} fill={bunker ? "#4a3e36" : "#1e1410"} stroke={INK} strokeWidth={3} />}
      <path d="M 158 334 Q 150 356 164 376 M 242 334 Q 250 356 236 376" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={bunker ? 1 : 0.6} />
      <Mouth m={m} y={366} frown={angry || bunker} smile={mood === "smug" && m < 0.05} />
    </svg>
  );
};

// ── Eva Braun ────────────────────────────────────────────────────────────────────────────────────────────────
export const EvaBraun: React.FC<Common & { dark?: boolean; mood?: "smile" | "sad" }> = ({ dark, mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#f0ccb0", SHADE = "#d4a888";
  const open = 12 * (1 - clamp(blink));
  const dress = dark ? "#16161c" : "#d0644e";
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <g fill="#2a1a12"><ellipse cx={164} cy={768} rx={20} ry={8} /><ellipse cx={236} cy={768} rx={20} ry={8} /></g>
      <path d="M 172 700 L 168 762 M 228 700 L 232 762" stroke={SKIN} strokeWidth={18} strokeLinecap="round" />
      <path d="M 296 470 Q 318 540 306 610" stroke={dress} strokeWidth={24} fill="none" strokeLinecap="round" />
      <circle cx={306} cy={618} r={12} fill={SKIN} stroke={INK} strokeWidth={4} />
      <path d="M 200 392 C 280 392 300 470 296 540 L 330 712 L 70 712 L 104 540 C 100 470 120 392 200 392 Z" fill={dress} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      {!dark && Array.from({ length: 12 }, (_, i) => { const x = 130 + (i * 61) % 150, y = 470 + (i * 83) % 220; return <g key={i} fill="#fbf6ec">{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={x} cy={y - 6} rx={3.2} ry={5.5} transform={`rotate(${r} ${x} ${y})`} />)}<circle cx={x} cy={y} r={2.6} fill="#f2c24a" /></g>; })}
      {dark ? <path d="M 168 396 L 200 426 L 232 396" fill="none" stroke="#3a3a44" strokeWidth={4} /> : <path d="M 156 394 Q 178 430 200 420 Q 222 430 244 394 L 232 392 Q 200 410 168 392 Z" fill="#fbf6ec" stroke={INK} strokeWidth={4} />}
      <path d="M 104 540 H 296" stroke={dark ? "#2e2e36" : "#fbf6ec"} strokeWidth={10} />
      <g transform={`rotate(${wave * 150} 104 470)`}>
        <path d="M 104 470 Q 82 540 94 610" stroke={dress} strokeWidth={24} fill="none" strokeLinecap="round" />
        <circle cx={94} cy={618} r={12} fill={SKIN} stroke={INK} strokeWidth={4} />
      </g>
      <path d="M 180 360 L 180 400 L 220 400 L 220 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {/* blonde waves behind */}
      <path d="M 100 250 C 90 150 150 112 200 112 C 260 112 312 150 300 250 C 316 300 312 360 290 392 C 270 370 250 360 240 340 L 160 340 C 150 360 130 370 110 392 C 88 360 84 300 100 250 Z" fill="#e2c070" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 200 140 C 258 140 282 184 282 246 C 282 302 272 340 254 362 C 240 380 222 388 200 388 C 178 388 160 380 146 362 C 128 340 118 302 118 246 C 118 184 142 140 200 140 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* front waves, parted on the side */}
      <path d="M 116 236 C 110 170 150 128 200 128 C 252 128 290 170 284 236 C 276 200 256 176 226 166 C 230 186 210 196 190 192 C 170 200 150 196 146 180 C 130 194 120 212 116 236 Z" fill="#e8c878" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 150 170 q 20 -16 40 0 M 220 158 q 24 -8 44 14" stroke="#c8a050" strokeWidth={4} fill="none" />
      <path d="M 138 236 Q 160 226 184 234 M 262 236 Q 240 226 216 234" stroke="#a88a50" strokeWidth={6} fill="none" strokeLinecap="round" />
      <Eyes open={open} px={look * 4} iris="#4a7aa8" y={258} />
      {[160, 240].map((x) => <path key={x} d={`M ${x - 16} 252 l -6 -6 M ${x + 16} 252 l 6 -6`} stroke={INK} strokeWidth={3} />)}
      <path d="M 197 266 C 197 286 193 298 189 306 C 194 316 206 316 211 306 C 207 298 203 286 203 268" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <g fill="#e88a7a" opacity={0.3}><ellipse cx={146} cy={306} rx={18} ry={10} /><ellipse cx={254} cy={306} rx={18} ry={10} /></g>
      <Mouth m={clamp(talk)} y={338} smile={mood === "smile"} frown={mood === "sad"} lip="#b03a3a" />
    </svg>
  );
};

// ── Claus von Stauffenberg ───────────────────────────────────────────────────────────────────────────────────
export const Stauffenberg: React.FC<Common & { briefcase?: boolean }> = ({ briefcase = true, blink = 0, talk = 0, look = 0, height = 800 }) => {
  const SKIN = "#ecc8a8", SHADE = "#cc9e7e";
  const open = 12 * (1 - clamp(blink));
  const coat = "#cbc4a6";
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#4e5242" boots />
      {/* right sleeve ends empty — he lost his right hand in Tunisia (viewer's left here) */}
      <path d="M 104 470 Q 80 540 90 600" stroke={coat} strokeWidth={28} fill="none" strokeLinecap="round" />
      <Torso fill={coat} />
      <path d="M 160 400 L 200 470 L 240 400 Z" fill="#f2efe6" stroke={INK} strokeWidth={4} />
      <path d="M 194 414 L 206 414 L 208 470 L 200 478 L 192 470 Z" fill="#2a2a2a" />
      <path d="M 150 400 L 196 490 L 186 668 M 250 400 L 204 490 L 214 668" stroke="#a8a084" strokeWidth={5} fill="none" />
      {[510, 570, 630].map((y) => <circle key={y} cx={214} cy={y} r={6} fill="#e8e2c8" stroke={INK} strokeWidth={2} />)}
      <path d="M 150 404 L 172 420 M 250 404 L 228 420" stroke="#8a2a2a" strokeWidth={8} />
      <path d="M 100 612 H 300" stroke="#2a2018" strokeWidth={12} />
      <path d="M 296 470 Q 322 540 312 612" stroke={coat} strokeWidth={28} fill="none" strokeLinecap="round" />
      <circle cx={312} cy={620} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
      {briefcase && <g><rect x={266} y={628} width={114} height={84} rx={6} fill="#2e2018" stroke={INK} strokeWidth={5} /><path d="M 300 628 q 12 -18 24 0" stroke={INK} strokeWidth={5} fill="none" />{[290, 356].map((x) => <rect key={x} x={x - 6} y={628} width={12} height={84} fill="#4a3424" stroke={INK} strokeWidth={2} />)}<rect x={314} y={652} width={16} height={12} fill="#b8b8b0" stroke={INK} strokeWidth={2} /></g>}
      <path d="M 178 360 L 178 402 L 222 402 L 222 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <ellipse cx={108} cy={272} rx={15} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={292} cy={272} rx={15} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 130 C 264 130 290 176 290 244 C 290 304 280 346 260 372 C 244 394 224 402 200 402 C 176 402 156 394 140 372 C 120 346 110 304 110 244 C 110 176 136 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* dark wavy hair swept back */}
      <path d="M 112 224 C 104 156 142 112 200 110 C 262 112 298 156 290 226 C 280 190 260 170 230 162 C 200 156 170 158 146 170 C 128 182 118 200 112 224 Z" fill="#2e2018" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 150 140 q 30 -14 60 -4 M 200 128 q 30 -4 60 14" stroke="#4a3426" strokeWidth={5} fill="none" />
      <path d="M 136 238 Q 160 228 186 236" stroke="#2e2018" strokeWidth={8} fill="none" strokeLinecap="round" />
      <Eyes open={open} px={look * 4} iris="#4a6a8a" patch="l" />
      <path d="M 196 266 C 196 290 190 306 184 316 C 190 330 210 330 216 316 C 210 306 206 290 206 268" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <Mouth m={clamp(talk)} y={354} />
      <path d="M 166 380 Q 200 398 234 380" stroke={SHADE} strokeWidth={3} fill="none" />
    </svg>
  );
};


// ── minor characters: new faces, new clothes ─────────────────────────────────────────────────────────────────────
const FACES = [
  "M 200 110 C 258 110 290 146 290 206 C 290 262 286 300 270 330 C 252 362 230 378 200 378 C 170 378 148 362 130 330 C 114 300 110 262 110 206 C 110 146 142 110 200 110 Z",
  "M 200 100 C 252 100 280 140 280 204 C 280 262 272 310 252 344 C 236 370 220 384 200 384 C 180 384 164 370 148 344 C 128 310 120 262 120 204 C 120 140 148 100 200 100 Z",
  "M 200 116 C 266 116 298 158 296 220 C 294 280 276 326 248 352 C 232 366 218 372 200 372 C 182 372 168 366 152 352 C 124 326 106 280 104 220 C 102 158 134 116 200 116 Z",
  "M 200 108 C 262 108 294 148 292 210 C 290 258 276 298 252 332 C 236 356 220 380 200 384 C 180 380 164 356 148 332 C 124 298 110 258 108 210 C 106 148 138 108 200 108 Z",
];
const NOSES = [
  "M 196 262 C 194 280 188 292 186 302 C 190 312 210 312 214 302 C 212 292 206 280 204 262",
  "M 196 248 C 196 274 194 294 186 308 C 192 316 208 316 214 308 C 206 294 204 274 204 248",
  "M 194 256 C 192 278 182 294 178 304 C 186 318 214 318 222 304 C 218 294 208 278 206 256",
  "M 198 246 C 204 266 210 288 212 302 C 206 314 190 314 186 306 C 190 294 194 274 194 248",
];
const Nose: React.FC<{ k: number; skin: string }> = ({ k, skin }) => <path d={NOSES[k % 4]} fill={skin} stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />;

// ── German soldier (Wehrmacht, 1939–45) ───────────────────────────────────────────────────────────────────────
export const GermanSoldier: React.FC<Common & { rifle?: boolean; seed?: number }> = ({ rifle = true, seed = 0, blink = 0, talk = 0, look = 0, height = 800 }) => {
  const SKIN = ["#e8c0a0", "#d6aa88", "#f2d4ba", "#dcb490"][seed % 4], SHADE = "#c09070";
  const face = FACES[seed % 4];
  const open = 12 * (1 - clamp(blink));
  const coat = "#5c6052";
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#4e5242" boots />
      <Arm side="r" color={coat} skin={SKIN} />
      <Torso fill={coat} long />
      {/* long greatcoat: big collar, two rows of buttons, belt with a canteen */}
      <path d="M 140 396 L 200 440 L 260 396 L 268 432 L 200 470 L 132 432 Z" fill="#4a4e42" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {[500, 560, 680].map((y) => [180, 220].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill="#8a8a7a" stroke={INK} strokeWidth={2} />))}
      <path d="M 92 616 H 308" stroke="#1e1a14" strokeWidth={14} />
      <ellipse cx={268} cy={650} rx={18} ry={26} fill="#5a4a30" stroke={INK} strokeWidth={3} />
      <Arm side="l" color={coat} skin={SKIN} />
      {rifle && (
        <g transform="translate(120 640) rotate(-62)">
          <rect x={-120} y={-10} width={320} height={16} rx={4} fill="#6a4426" stroke={INK} strokeWidth={4} />
          <rect x={60} y={-12} width={170} height={8} fill="#2a2a2a" stroke={INK} strokeWidth={3} />
        </g>
      )}
      <path d="M 178 360 L 178 402 L 222 402 L 222 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <path d={face} fill={SKIN} stroke={INK} strokeWidth={LINE} transform="translate(0 26)" />
      {/* M35 steel helmet: flared skirt over the ears */}
      <path d="M 92 250 C 84 140 140 92 200 92 C 260 92 316 140 308 250 C 300 236 292 228 286 224 L 290 196 C 280 214 120 214 110 196 L 114 224 C 108 228 100 236 92 250 Z" fill="#5a5e52" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 120 200 C 170 214 230 214 280 200" stroke="#3e4238" strokeWidth={5} fill="none" />
      {/* net cover over the helmet */}
      <defs><clipPath id={`net${seed}`}><path d="M 100 236 C 92 146 142 98 200 98 C 258 98 308 146 300 236 L 288 206 C 270 216 130 216 112 206 Z" /></clipPath></defs>
      <g stroke="#3a3e30" strokeWidth={2.5} fill="none" opacity={0.8} clipPath={`url(#net${seed})`}>{[-60, -30, 0, 30, 60].map((d) => <path key={d} d={`M ${200 + d * 1.6} 96 Q ${200 + d * 1.2} 160 ${200 + d * 1.5} 206`} />)}{[130, 160].map((y) => <path key={y} d={`M 112 ${y + 20} Q 200 ${y - 10} 288 ${y + 20}`} />)}</g>
      <path d="M 136 252 Q 160 244 184 252 M 264 252 Q 240 244 216 252" stroke="#5a4030" strokeWidth={7} fill="none" strokeLinecap="round" />
      <Eyes open={open} px={look * 4} iris="#5a7a9a" y={272} />
      <Nose k={seed + 1} skin={SKIN} />
      {seed % 3 === 1 && <path d="M 176 334 Q 200 326 224 334 Q 200 342 176 334 Z" fill="#6a4a30" stroke={INK} strokeWidth={2} />}
      <Mouth m={clamp(talk)} y={354} frown />
      <path d="M 140 300 L 150 360 M 260 300 L 250 360" stroke="#2a2a2a" strokeWidth={4} />
    </svg>
  );
};

// ── Soviet soldier (1945) ────────────────────────────────────────────────────────────────────────────────────
export const RedSoldier: React.FC<Common & { gun?: boolean; seed?: number; cheer?: boolean }> = ({ gun = true, seed = 0, cheer, blink = 0, talk = 0, look = 0, height = 800 }) => {
  const SKIN = ["#e2b690", "#ccA07a", "#f0cdb0", "#d8ac86"][seed % 4], SHADE = "#c09070";
  const face = FACES[(seed + 2) % 4];
  const open = 12 * (1 - clamp(blink));
  const coat = "#6e6c4c";
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#6a6440" boots />
      <Arm side="r" color={coat} skin={SKIN} />
      <Torso fill={coat} />
      {/* quilted telogreika */}
      {[130, 160, 240, 270].map((x) => <path key={x} d={`M ${x} 420 V 664`} stroke="#57553c" strokeWidth={4} />)}
      <path d="M 200 400 V 668" stroke="#3e3c2a" strokeWidth={5} />
      {[430, 500, 570].map((y) => <rect key={y} x={194} y={y} width={12} height={8} fill="#2a2a20" />)}
      <path d="M 100 612 H 300" stroke="#3a2a1a" strokeWidth={14} />
      <rect x={186} y={600} width={28} height={24} fill="#9a9a90" stroke={INK} strokeWidth={3} />
      <Arm side="l" color={coat} skin={SKIN} wave={cheer ? 0.9 : 0} />
      {gun && (
        <g transform="translate(150 600) rotate(-30)">
          <rect x={-100} y={-14} width={110} height={26} rx={6} fill="#6a4426" stroke={INK} strokeWidth={4} />
          <rect x={10} y={-16} width={130} height={22} rx={4} fill="#2a2a2a" stroke={INK} strokeWidth={4} />{[40, 70, 100, 130].map((x) => <circle key={x} cx={x} cy={-5} r={4} fill="#555" />)}
          <circle cx={40} cy={24} r={30} fill="#3a3a3a" stroke={INK} strokeWidth={4} /><circle cx={40} cy={24} r={12} fill="#2a2a2a" />
          <rect x={140} y={-8} width={40} height={8} fill="#2a2a2a" />
        </g>
      )}
      <path d="M 178 360 L 178 402 L 222 402 L 222 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <ellipse cx={108} cy={274} rx={15} ry={25} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={292} cy={274} rx={15} ry={25} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d={face} fill={SKIN} stroke={INK} strokeWidth={LINE} transform="translate(0 24)" />
      {/* SSh-40 steel helmet with a painted red star */}
      <path d="M 98 236 C 92 146 142 100 200 100 C 258 100 308 146 302 236 C 290 222 270 212 200 212 C 130 212 110 222 98 236 Z" fill="#4e5a3c" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 104 226 C 140 210 260 210 296 226" stroke="#3a4430" strokeWidth={5} fill="none" />
      <path d="M 200 140 l 7 16 l 18 0 l -14 11 l 6 17 l -17 -10 l -17 10 l 6 -17 l -14 -11 l 18 0 Z" fill="#c4161c" stroke={INK} strokeWidth={2} />
      <path d="M 150 124 q 24 -12 56 -10" stroke="#6a7652" strokeWidth={5} fill="none" />
      <path d="M 136 240 Q 160 230 186 238 M 264 240 Q 240 230 214 238" stroke="#6a4a2a" strokeWidth={7} fill="none" strokeLinecap="round" />
      <Eyes open={open} px={look * 4} iris="#6a8a6a" />
      <Nose k={seed + 2} skin={SKIN} />
      <Mouth m={clamp(talk)} y={354} smile={cheer} />
    </svg>
  );
};

// ── the Vienna academy professor ─────────────────────────────────────────────────────────────────────────────
export const Professor: React.FC<Common & { stern?: boolean }> = ({ stern = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#f0d0b6", SHADE = "#d0a688";
  const open = 12 * (1 - clamp(blink));
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#3a3a40" />
      <Arm side="r" color="#4a4a52" skin={SKIN} />
      <Torso fill="#4a4a52" long />
      <path d="M 168 400 L 200 480 L 232 400 Z" fill="#f2efe6" stroke={INK} strokeWidth={4} />
      <path d="M 172 404 L 200 418 L 228 404 L 228 432 L 200 418 L 172 432 Z" fill="#6a1e2a" stroke={INK} strokeWidth={3} />
      <path d="M 186 470 Q 200 480 214 470 L 214 560 L 186 560 Z" fill="#8a7a5a" stroke={INK} strokeWidth={3} />
      <path d="M 150 400 L 186 470 L 170 772 M 250 400 L 214 470 L 230 772" stroke="#2e2e34" strokeWidth={5} fill="none" />
      <path d="M 236 560 q 30 10 40 -10" stroke="#c8b060" strokeWidth={4} fill="none" />
      <Arm side="l" color="#4a4a52" skin={SKIN} wave={wave} />
      <path d="M 178 360 L 178 402 L 222 402 L 222 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <ellipse cx={108} cy={272} rx={15} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={292} cy={272} rx={15} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d={FACES[1]} fill={SKIN} stroke={INK} strokeWidth={LINE} transform="translate(0 20)" />
      {/* bald top, white hair at the sides */}
      {/* full grey hair combed back */}
      <path d="M 122 236 C 112 160 150 114 200 114 C 250 114 288 160 278 236 C 266 196 240 168 200 166 C 160 168 134 196 122 236 Z" fill="#a8a8a4" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M 136 ${stern ? 236 : 230} Q 160 224 186 ${stern ? 240 : 232} M 264 ${stern ? 236 : 230} Q 240 224 214 ${stern ? 240 : 232}`} stroke="#d8d6d0" strokeWidth={9} fill="none" strokeLinecap="round" />
      <Eyes open={open * 0.8} px={look * 4} iris="#5a5a6a" />
      {/* pince-nez */}
      {/* monocle on a cord */}
      <g fill="none" stroke="#c8a040" strokeWidth={4}><circle cx={240} cy={262} r={22} /><path d="M 254 280 Q 270 360 236 440" strokeWidth={2} /></g>
      <Nose k={3} skin={SKIN} />
      <Mouth m={clamp(talk)} y={356} frown={stern} />
      <path d="M 170 384 Q 200 396 230 384" stroke={SHADE} strokeWidth={3} fill="none" />
    </svg>
  );
};
