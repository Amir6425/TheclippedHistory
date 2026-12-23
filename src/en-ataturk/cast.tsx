import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, torsoPath } from "../en-ceausescu/_ref/SyriaCast";

// Cast for the English Atatürk video (inspired by the Persian V13 cast in _ref/AtaturkCast.tsx, not copied).
// Same 400x800 rig box (feet at y≈766), same line style; all take blink/talk/look/wave/height.
//   Real people keep their faces; only the clothes are new:
//     Kemal "boy"     Salonika, 1880s: tan short jacket over a cream shirt with a little blue neckerchief, knee breeches and
//                     long socks, a small maroon fez
//            "cadet"   military school, 1890s: black double-breasted cadet tunic, two rows of brass buttons, red collar band
//                     and red piping, the fez
//            "officer" Gallipoli, 1915: sand-khaki tunic with a leather cross-strap and map case, the kabalak wrapped in a
//                     greener cloth, puttees, moustache
//            "kalpak"  1919–22: dark olive-brown field greatcoat with a black astrakhan collar, black astrakhan kalpak
//            "suit"    the President: light-grey double-breasted suit, white pocket square, navy striped tie;
//                     hat "panama" (the 1925 Hat Law tour) or "homburg"
//     Sultan   Mehmed VI: his face (gaunt, hooked nose, short white beard); new clothes: navy court frock coat with gold
//              embroidery on the collar and cuffs, a green sash and the order star, a darker fez
//   Minor characters — new faces and new clothes:
//     Teacher  the maths teacher: round face, grey chin beard, small round spectacles, brown officer's tunic, fez
//     Askar    Ottoman soldier: own face per seed (stubble, moustache styles), olive tunic, bandolier, canteen, kabalak
//     Tommy    British soldier with a sun helmet / ANZAC in shorts and slouch hat, rolled sleeves, own faces
//     Greek    Greek soldier 1922: olive-brown tunic, rolled blanket across the chest, kepi with the blue-white roundel
//     Turk     civilians: man (waistcoat + sash; fez / fedora / cap / bare), woman (headscarf, or `modern` 1930s coat + hat),
//              mother (white scarf)
//     TRFlag   the Turkish flag (real design kept)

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
  <g>{[200 - dx, 200 + dx].map((x) => <g key={x}><ellipse cx={x} cy={y} rx={14} ry={25} fill={skin} stroke={INK} strokeWidth={LINE} /><path d={`M ${x + (x < 200 ? 4 : -4)} ${y - 12} q ${x < 200 ? -6 : 6} 12 0 24`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} /></g>)}</g>
);
const Nose: React.FC<{ skin: string; y?: number; long?: number; w?: number; hook?: number }> = ({ skin, y = 266, long = 0, w = 1, hook = 0 }) => (
  <path d={`M 196 ${y} C ${196 - hook * 4} ${y + 24 + long} ${190 - 4 * w - hook * 6} ${y + 40 + long} ${182 - 6 * w} ${y + 54 + long} C ${190 - 2 * w} ${y + 70 + long} ${210 + 2 * w} ${y + 70 + long} ${218 + 6 * w} ${y + 54 + long} C ${210 + 4 * w} ${y + 40 + long} 204 ${y + 24 + long} 204 ${y}`} fill={skin} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
);
const BRASS = "#e0b84a";

// the Turkish flag: red, white crescent and star (real proportions) ---------------------------------------------------
export const TRFlag: React.FC<{ w: number; t?: number; pole?: boolean }> = ({ w, t = 0, pole = true }) => {
  const h = w * (2 / 3), k = (x: number) => Math.sin(t * 3 + x / 50) * (x / w) * 8;
  const xs = Array.from({ length: 13 }, (_, i) => (i * w) / 12);
  const body = `M ${xs.map((x) => `${x} ${k(x)}`).join(" L ")} L ${xs.slice().reverse().map((x) => `${x} ${h + k(x)}`).join(" L ")} Z`;
  const cx = w * 0.38, cy = h / 2 + k(w * 0.38);
  const star = Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5, r = i % 2 ? h * 0.062 : h * 0.145;
    return `${(w * 0.6 + Math.cos(a) * r).toFixed(1)},${(h / 2 + k(w * 0.6) + Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
  return (
    <g>
      {pole && <g><path d={`M 0 -14 V ${h * 3}`} stroke="#8a7656" strokeWidth={Math.max(5, w / 26)} strokeLinecap="round" /><circle cx={0} cy={-16} r={Math.max(5, w / 34)} fill={BRASS} stroke={INK} strokeWidth={2} /></g>}
      <path d={body} fill="#e30a17" />
      <circle cx={cx} cy={cy} r={h * 0.25} fill="#fff" />
      <circle cx={cx + h * 0.0625} cy={cy} r={h * 0.2} fill="#e30a17" />
      <polygon points={star} fill="#fff" transform={`rotate(-90 ${w * 0.6} ${h / 2 + k(w * 0.6)})`} />
      <path d={body} fill="none" stroke={INK} strokeWidth={Math.max(2, w / 70)} strokeLinejoin="round" />
    </g>
  );
};

// headgear ------------------------------------------------------------------------------------------------------------
// fez: straighter sides and a short tassel hanging at the back
export const Fez: React.FC<{ y?: number; s?: number; c?: string }> = ({ y = 168, s = 1, c = "#9e1c2a" }) => (
  <g transform={`translate(200 ${y}) scale(${s}) translate(-200 -168)`}>
    <path d="M 130 178 L 138 92 C 172 84 228 84 262 92 L 270 178 C 226 188 174 188 130 178 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <ellipse cx={200} cy={92} rx={62} ry={9} fill={c} stroke={INK} strokeWidth={3} />
    <path d="M 146 112 L 142 172" stroke="#fff" strokeWidth={7} opacity={0.14} />
    <path d="M 200 88 C 236 92 256 106 262 128 L 258 150 C 250 132 236 108 204 98 Z" fill="#14141a" stroke={INK} strokeWidth={2} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${256 + i * 3} 140 l ${-2 + i * 2} 16`} stroke="#14141a" strokeWidth={3} />)}
  </g>
);
// kabalak: the wrapped cloth helmet, greener cloth with a darker crossing band
const Kabalak: React.FC = () => (
  <g>
    <path d="M 98 212 C 88 124 140 86 200 86 C 260 86 312 124 302 212 Z" fill="#8f9466" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${104 + i * 3} ${200 - i * 24} C 150 ${186 - i * 26} 250 ${182 - i * 24} ${298 - i * 5} ${204 - i * 24}`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.3} />)}
    <path d="M 120 120 C 170 180 230 180 280 120" stroke="#6e7250" strokeWidth={14} fill="none" />
    <path d="M 88 212 H 312 C 306 228 270 230 200 228 C 130 230 94 228 88 212 Z" fill="#6e7250" stroke={INK} strokeWidth={4} />
  </g>
);
// kalpak: black astrakhan, tall
const Kalpak: React.FC = () => (
  <g>
    <path d="M 112 206 L 108 66 C 152 52 248 52 292 66 L 288 206 Z" fill="#26242a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M ${120 + ((i * 47) % 164)} ${80 + ((i * 29) % 116)} q 6 -7 12 0`} fill="none" stroke="#4a4852" strokeWidth={3} strokeLinecap="round" />)}
    <path d="M 108 66 C 152 80 248 80 292 66" fill="none" stroke={INK} strokeWidth={4} />
  </g>
);
const Panama: React.FC = () => (
  <g>
    <path d="M 60 196 C 90 178 310 178 340 196 C 322 214 78 214 60 196 Z" fill="#f3ead2" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 122 190 C 118 132 138 102 200 100 C 262 102 282 132 278 190 Z" fill="#f3ead2" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 176 106 C 190 122 210 122 224 106" fill="none" stroke={INK} strokeWidth={3} opacity={0.5} />
    <path d="M 122 168 C 170 176 230 176 278 168 L 279 188 C 230 194 170 194 121 188 Z" fill="#2a3a5a" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${132 + i * 15} 128 l 3 28`} stroke="#d2c294" strokeWidth={2} />)}
  </g>
);
const Homburg: React.FC = () => (
  <g>
    <path d="M 70 198 C 74 184 104 182 122 186 L 278 186 C 296 182 326 184 330 198 C 300 212 100 212 70 198 Z" fill="#4a4e56" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 124 188 C 120 130 140 102 200 100 C 260 102 280 130 276 188 Z" fill="#4a4e56" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 160 104 C 180 124 220 124 240 104" fill="none" stroke={INK} strokeWidth={3.5} />
    <path d="M 124 166 C 170 174 230 174 276 166 L 277 186 C 230 192 170 192 123 186 Z" fill="#22252a" />
  </g>
);

// Mustafa Kemal's head: the likeness is kept from the reference (lean face, high cheekbones, wing-shaped brows,
// pale blue eyes, sandy hair combed back) ----------------------------------------------------------------------------
const KemalHead: React.FC<{ young?: number; tash?: boolean; mood: Mood; open: number; look: number; talk: number; hair?: boolean; older?: number }> = ({ young = 0, tash, mood, open, look, talk, hair = true, older = 0 }) => {
  const SKIN = "#ecc9a6", SHADE = "#c89e7c", HAIR = "#9a7448", BROW = "#7a5a36";
  const nw = 1 - young * 0.08;
  return (
    <g>
      <Neck shade={SHADE} w={24} />
      <Ears skin={SKIN} dx={90 * nw} y={278} />
      <path d={young > 0.5
        ? "M 200 134 C 258 134 288 180 286 244 C 284 304 272 344 250 372 C 234 392 218 400 200 400 C 182 400 166 392 150 372 C 128 344 116 304 114 244 C 112 180 142 134 200 134 Z"
        : "M 200 124 C 262 124 294 172 292 240 C 291 276 284 300 272 326 C 262 350 246 378 228 396 C 218 406 210 410 200 410 C 190 410 182 406 172 396 C 154 378 138 350 128 326 C 116 300 109 276 108 240 C 106 172 138 124 200 124 Z"}
        fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {young < 0.5 && <path d="M 132 300 C 142 330 154 346 166 354 M 268 300 C 258 330 246 346 234 354" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
      {older > 0 && <path d="M 150 222 C 180 214 220 214 250 222 M 160 206 C 186 200 214 200 240 206" stroke={SHADE} strokeWidth={2.5} fill="none" opacity={older} />}
      {hair && <path d="M 110 236 C 98 150 140 104 202 102 C 266 102 304 150 290 236 C 286 206 280 186 270 172 C 256 160 244 158 236 166 C 214 150 186 150 164 166 C 156 158 144 160 130 172 C 120 186 114 206 110 236 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {hair && <path d="M 150 132 C 176 116 226 114 254 132 M 140 150 C 172 132 232 130 266 150" stroke="#c49c68" strokeWidth={3.5} fill="none" opacity={0.7} strokeLinecap="round" />}
      <g stroke={BROW} strokeWidth={young > 0.5 ? 6 : 7} strokeLinecap="round" fill="none">
        <path d={`M 182 ${248 + (mood === "stern" ? 2 : 0)} C 166 244 146 232 124 222`} />
        <path d={`M 218 ${248 + (mood === "stern" ? 2 : 0)} C 234 244 254 232 276 222`} />
      </g>
      <Eyes open={open} px={look * 4} iris="#6fa6cf" y={270} dx={40} rx={13} mood={mood} lid={young > 0.5 ? 0 : 0.6} />
      <Nose skin={SKIN} y={268} long={young > 0.5 ? -4 : 4} w={0.9} />
      {tash && <path d="M 166 346 C 176 336 192 336 200 340 C 208 336 224 336 234 346 C 222 350 212 348 200 346 C 188 348 178 350 166 346 Z" fill={HAIR} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />}
      <Mouth m={cl(talk)} y={tash ? 360 : 356} w={17} mood={mood} />
    </g>
  );
};

// clothing parts ------------------------------------------------------------------------------------------------------
const Puttees: React.FC<{ c: string; d: string; boot?: string }> = ({ c, d, boot = "#3a2614" }) => (
  <g>
    <path d="M 172 650 L 166 760 M 228 650 L 234 760" stroke={c} strokeWidth={24} strokeLinecap="round" />
    {[0, 1].map((i) => [690, 708, 726, 744].map((y) => <path key={`${i}${y}`} d={`M ${(i ? 222 : 156)} ${y} l 24 -6`} stroke={d} strokeWidth={3.5} />))}
    <g fill={boot} stroke={INK} strokeWidth={2}><ellipse cx={156} cy={766} rx={24} ry={10} /><ellipse cx={246} cy={766} rx={24} ry={10} /></g>
  </g>
);
const Shorts: React.FC<{ c: string; skin: string }> = ({ c, skin }) => (
  <g>
    <path d="M 172 650 L 166 760 M 228 650 L 234 760" stroke={skin} strokeWidth={21} strokeLinecap="round" />
    <path d="M 160 716 h 24 v 40 h -24 Z M 222 716 h 24 v 40 h -24 Z" fill="#9a8a62" stroke={INK} strokeWidth={2.5} />
    <path d="M 104 640 L 296 640 L 304 704 L 210 708 L 200 682 L 190 708 L 96 704 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <g fill="#3a2614" stroke={INK} strokeWidth={2}><ellipse cx={156} cy={766} rx={24} ry={10} /><ellipse cx={246} cy={766} rx={24} ry={10} /></g>
  </g>
);
// a military tunic: stand collar, front placket, two pleated breast pockets, belt
const Tunic: React.FC<{ color: string; dark: string; collar?: string; belt?: string; slim?: boolean; buttons?: string; doubleRow?: boolean; piping?: string }> = ({ color, dark, collar, belt = "#4a3420", slim, buttons = BRASS, doubleRow, piping }) => (
  <g>
    <path d={torsoPath(slim)} fill={color} stroke={INK} strokeWidth={LINE} />
    <path d="M 164 398 L 164 430 C 190 438 210 438 236 430 L 236 398" fill={collar ?? color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {doubleRow
      ? [460, 510, 560, 610].map((y) => [178, 222].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r={5.5} fill={buttons} stroke={INK} strokeWidth={1.5} />))
      : <g><path d="M 200 436 V 672" stroke={dark} strokeWidth={4} />{[466, 512, 558, 620].map((y) => <circle key={y} cx={200} cy={y} r={5} fill={buttons} stroke={INK} strokeWidth={1.5} />)}</g>}
    {piping && <path d="M 200 436 V 672" stroke={piping} strokeWidth={3} />}
    {!doubleRow && [[128, 462], [232, 462]].map(([x, y]) => <g key={x}><rect x={x} y={y} width={40} height={42} rx={4} fill={color} stroke={dark} strokeWidth={3} /><path d={`M ${x} ${y} h 40 l -4 14 h -32 Z`} fill={dark} opacity={0.5} /><path d={`M ${x + 20} ${y} v 42`} stroke={dark} strokeWidth={2} /></g>)}
    {belt !== "none" && <g><rect x={94} y={572} width={212} height={22} fill={belt} stroke={INK} strokeWidth={3} /><rect x={186} y={569} width={28} height={28} rx={4} fill="none" stroke={BRASS} strokeWidth={4} /></g>}
  </g>
);

// Mustafa Kemal ---------------------------------------------------------------------------------------------------------
export type KemalVariant = "boy" | "cadet" | "officer" | "kalpak" | "suit";
export const Kemal: React.FC<Base & { variant?: KemalVariant; hat?: "none" | "panama" | "homburg"; mood?: Mood; binoculars?: boolean; chalk?: boolean }> = ({ variant = "suit", hat = "none", mood = "stern", binoculars, chalk, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#ecc9a6";
  const open = 10 * (1 - cl(blink));
  const v = variant;
  return (
    <Box height={height}>
      {v === "boy" && <g>
        {/* long socks, knee breeches */}
        <path d="M 178 650 L 172 760 M 222 650 L 228 760" stroke="#e8e2d2" strokeWidth={19} strokeLinecap="round" />
        <path d="M 112 600 L 288 600 L 292 690 L 210 694 L 200 676 L 190 694 L 108 690 Z" fill="#5a4a3a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <g fill="#2a1a10" stroke={INK} strokeWidth={2}><ellipse cx={162} cy={766} rx={22} ry={9} /><ellipse cx={240} cy={766} rx={22} ry={9} /></g>
        <path d={torsoPath(true)} fill="#b88a5a" stroke={INK} strokeWidth={LINE} />
        <path d="M 168 400 L 200 470 L 232 400 Z" fill="#f2ead8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M 176 404 Q 200 420 224 404 L 214 432 L 200 452 L 186 432 Z" fill="#2a5a9a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M 160 400 L 146 470 L 178 460 L 200 520 M 240 400 L 254 470 L 222 460 L 200 520" fill="none" stroke="#8a6440" strokeWidth={4} />
        {[540, 580].map((y) => <circle key={y} cx={200} cy={y} r={4.5} fill="#5a3e24" stroke={INK} strokeWidth={1.5} />)}
        <Arms color="#b88a5a" skin={SKIN} wave={wave} slim />
      </g>}
      {v === "cadet" && <g>
        <Legs color="#16161c" shoe="#0e0e10" slim />
        <path d="M 178 650 L 172 760" stroke="#b81c22" strokeWidth={3} opacity={0.9} /><path d="M 222 650 L 228 760" stroke="#b81c22" strokeWidth={3} opacity={0.9} />
        <Tunic color="#1c1c24" dark="#0e0e14" collar="#b81c22" belt="none" slim doubleRow />
        <Arms color="#1c1c24" skin={SKIN} wave={wave} slim cuff="#b81c22" />
      </g>}
      {v === "officer" && <g>
        <Puttees c="#b0a072" d="#8a7c52" />
        <Tunic color="#b0a072" dark="#8a7c52" collar="#a2925f" belt="#5a3a1e" />
        {/* leather cross-strap and the map case at the hip */}
        <path d="M 236 404 L 132 590" stroke="#5a3a1e" strokeWidth={11} />
        <g transform="translate(108 600) rotate(-8)"><rect x={-26} y={0} width={52} height={60} rx={6} fill="#6a4426" stroke={INK} strokeWidth={3} /><path d="M -26 16 H 26" stroke={INK} strokeWidth={2} opacity={0.6} /></g>
        <Arms color="#b0a072" skin={SKIN} wave={wave} />
        {binoculars && <g transform="translate(250 520)"><rect x={-26} y={-18} width={22} height={40} rx={6} fill="#1a1a1a" /><rect x={4} y={-18} width={22} height={40} rx={6} fill="#1a1a1a" /><path d="M -60 -100 L -14 -18 M 60 -100 L 14 -18" stroke="#3a2a1a" strokeWidth={3} /></g>}
      </g>}
      {v === "kalpak" && <g>
        <Legs color="#3e3a30" shoe="#140e0a" />
        {/* dark olive-brown field greatcoat, black astrakhan collar */}
        <path d="M 200 396 C 300 396 318 482 314 566 L 322 724 C 260 740 140 740 78 724 L 86 566 C 82 482 100 396 200 396 Z" fill="#5a5238" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
        <path d="M 200 470 V 732" stroke="#3e3826" strokeWidth={4} />
        {[520, 590, 660].map((y) => <circle key={y} cx={214} cy={y} r={6} fill="#2a2418" stroke={INK} strokeWidth={2} />)}
        <path d="M 150 396 C 160 440 180 466 200 476 C 220 466 240 440 250 396 L 270 404 C 258 452 232 490 200 500 C 168 490 142 452 130 404 Z" fill="#26242a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${142 + ((i * 37) % 118)} ${414 + ((i * 23) % 70)} q 5 -6 10 0`} fill="none" stroke="#4a4852" strokeWidth={2.5} />)}
        <rect x={90} y={582} width={220} height={20} fill="#2e2216" stroke={INK} strokeWidth={3} />
        <Arms color="#5a5238" skin="#4a3a2a" wave={wave} />
      </g>}
      {v === "suit" && <g>
        <Legs color="#9a9ea6" shoe="#1a1410" />
        {/* light-grey double-breasted suit */}
        <path d={torsoPath()} fill="#a8acb4" stroke={INK} strokeWidth={LINE} />
        <path d="M 172 402 L 200 486 L 228 402 Z" fill="#f6f4ee" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M 192 410 L 208 410 L 204 424 L 196 424 Z M 196 424 L 204 424 L 210 486 L 200 498 L 190 486 Z" fill="#22305a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        {[440, 460, 480].map((y) => <path key={y} d={`M 194 ${y} L 207 ${y - 6}`} stroke="#d8dce4" strokeWidth={3} />)}
        <path d="M 166 400 L 140 478 L 176 466 L 214 560 L 228 540 Z" fill="#989ca4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M 234 400 L 262 478 L 226 466 L 214 560 Z" fill="#989ca4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {[580, 630].map((y) => [182, 236].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill="#2a2a2e" />))}
        <path d="M 112 486 L 152 484" stroke={INK} strokeWidth={3} opacity={0.5} />
        <path d="M 118 486 L 126 470 L 134 482 L 142 470 L 148 486" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <Arms color="#a8acb4" skin={SKIN} wave={wave} cuff="#f6f4ee" />
        {chalk && <g transform={`rotate(${wave * 150} 104 470)`}><rect x={78} y={626} width={8} height={22} fill="#fff" stroke={INK} strokeWidth={1.5} transform="rotate(-30 82 636)" /></g>}
      </g>}
      <KemalHead young={v === "boy" ? 1 : v === "cadet" ? 0.7 : 0} tash={v === "officer" || v === "kalpak"} mood={mood} open={open} look={look} talk={talk} hair={!(v === "kalpak" || v === "officer" || hat !== "none" || v === "boy" || v === "cadet")} older={v === "suit" ? 0.6 : 0} />
      {(v === "boy" || v === "cadet") && <Fez y={v === "boy" ? 186 : 176} s={v === "boy" ? 0.82 : 0.92} />}
      {v === "officer" && <Kabalak />}
      {v === "kalpak" && <Kalpak />}
      {v === "suit" && hat === "panama" && <Panama />}
      {v === "suit" && hat === "homburg" && <Homburg />}
    </Box>
  );
};

// Sultan Mehmed VI — his face kept, new court dress ----------------------------------------------------------------------
export const Sultan: React.FC<Base & { mood?: Mood; bow?: number }> = ({ mood = "neutral", bow = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e2bc9a", SHADE = "#b8907a";
  const open = 10 * (1 - cl(blink));
  const NAVY = "#1c2440";
  return (
    <Box height={height}>
      <Legs color="#14161e" shoe="#0e0e10" />
      <path d="M 200 398 C 290 398 310 482 306 566 L 314 724 C 250 738 150 738 86 724 L 94 566 C 90 482 110 398 200 398 Z" fill={NAVY} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      {/* gold embroidery: collar, front edges, cuffs */}
      <path d="M 162 400 C 176 416 224 416 238 400" stroke="#d8b450" strokeWidth={10} fill="none" />
      <path d="M 200 416 V 728" stroke="#d8b450" strokeWidth={4} />
      {[460, 520, 580, 640, 700].map((y) => <path key={y} d={`M 186 ${y} q 14 -10 28 0`} stroke="#d8b450" strokeWidth={3} fill="none" />)}
      {/* green sash across the chest and the order star */}
      <path d="M 120 430 L 284 640" stroke="#1e6a4a" strokeWidth={26} />
      <path d="M 120 430 L 284 640" stroke={INK} strokeWidth={2} opacity={0.35} />
      <g transform="translate(242 486)">{Array.from({ length: 8 }, (_, i) => <path key={i} d="M 0 0 L 7 -26 L -7 -26 Z" fill="#f0d97a" stroke={INK} strokeWidth={1.5} transform={`rotate(${i * 45})`} />)}<circle r={10} fill="#2a5aa8" stroke={INK} strokeWidth={2} /></g>
      <Arms color={NAVY} skin={SKIN} wave={wave} cuff="#d8b450" />
      <g transform={`rotate(${bow * 14} 200 404)`}>
        <Neck shade={SHADE} w={22} />
        <Ears skin={SKIN} dx={86} y={276} />
        <path d="M 200 132 C 254 132 282 178 282 242 C 282 300 272 340 254 368 C 238 392 220 404 200 404 C 180 404 162 392 146 368 C 128 340 118 300 118 242 C 118 178 146 132 200 132 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
        <path d="M 128 316 C 132 362 156 404 200 414 C 244 404 268 362 272 316 C 262 336 248 350 234 352 C 222 344 212 342 200 344 C 188 342 178 344 166 352 C 152 350 138 336 128 316 Z" fill="#e8e4dc" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M 160 340 C 176 328 192 330 200 336 C 208 330 224 328 240 340 C 226 346 214 344 200 342 C 186 344 174 346 160 340 Z" fill="#d8d4cc" stroke={INK} strokeWidth={2.5} />
        <Brow color="#d8d4cc" y={244} dx={40} w={6} tilt={mood === "scared" ? -4 : 3} len={22} arch={4} />
        <Eyes open={open} px={look * 4} iris="#3a2a1e" y={268} dx={38} rx={11} bags mood={mood} lid={0.7} />
        <Nose skin={SKIN} y={262} long={10} w={1.4} hook={2} />
        <Mouth m={cl(talk)} y={362} w={14} mood={mood} />
        <Fez y={170} s={1.02} c="#7a1420" />
      </g>
    </Box>
  );
};

// a generic new face for the minor characters --------------------------------------------------------------------------
type FaceSpec = { skin: string; shape: "round" | "long" | "square"; brow: string; tash?: "none" | "thin" | "thick" | "walrus" | "handlebar"; beard?: "none" | "stubble" | "chin" | "full"; beardColor?: string; nose?: number; glasses?: boolean; iris?: string };
const FACE = {
  round: "M 200 132 C 268 132 300 182 300 248 C 300 316 282 358 256 384 C 240 400 220 410 200 410 C 180 410 160 400 144 384 C 118 358 100 316 100 248 C 100 182 132 132 200 132 Z",
  long: "M 200 120 C 258 120 286 168 286 238 C 286 312 276 358 254 388 C 238 410 220 418 200 418 C 180 418 162 410 146 388 C 124 358 114 312 114 238 C 114 168 142 120 200 120 Z",
  square: "M 200 128 C 264 128 296 172 296 240 C 296 300 292 340 276 368 C 262 392 236 406 200 408 C 164 406 138 392 124 368 C 108 340 104 300 104 240 C 104 172 136 128 200 128 Z",
};
const Face: React.FC<{ f: FaceSpec; mood: Mood; open: number; look: number; talk: number }> = ({ f, mood, open, look, talk }) => {
  const bc = f.beardColor ?? f.brow;
  return (
    <g>
      <Ears skin={f.skin} dx={f.shape === "long" ? 88 : 96} y={278} />
      <path d={FACE[f.shape]} fill={f.skin} stroke={INK} strokeWidth={LINE} />
      {f.beard === "stubble" && <path d="M 132 320 C 140 372 170 404 200 408 C 230 404 260 372 268 320 C 250 344 230 352 200 352 C 170 352 150 344 132 320 Z" fill={bc} opacity={0.22} />}
      {f.beard === "chin" && <path d="M 168 370 C 172 404 186 424 200 428 C 214 424 228 404 232 370 C 220 378 210 380 200 380 C 190 380 180 378 168 370 Z" fill={bc} stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
      {f.beard === "full" && <path d="M 116 290 C 116 370 150 428 200 434 C 250 428 284 370 284 290 C 270 330 250 352 230 356 C 220 348 210 346 200 348 C 190 346 180 348 170 356 C 150 352 130 330 116 290 Z" fill={bc} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
      <Brow color={f.brow} y={248} dx={40} w={8} tilt={mood === "stern" ? 5 : mood === "scared" ? -5 : 0} len={24} arch={4} />
      <Eyes open={open} px={look * 4} iris={f.iris ?? "#2a1a10"} y={272} dx={40} rx={12} mood={mood} />
      {f.glasses && <g fill="none" stroke="#2a2a2a" strokeWidth={3.5}><circle cx={160} cy={272} r={22} /><circle cx={240} cy={272} r={22} /><path d="M 182 270 Q 200 262 218 270 M 138 268 L 112 262 M 262 268 L 288 262" /></g>}
      <Nose skin={f.skin} y={272} w={f.nose ?? 1.3} />
      {f.tash === "thin" && <path d="M 172 344 C 186 338 196 340 200 343 C 204 340 214 338 228 344" stroke={bc} strokeWidth={5} fill="none" strokeLinecap="round" />}
      {f.tash === "thick" && <path d="M 158 346 C 174 330 194 332 200 340 C 206 332 226 330 242 346 C 226 354 212 350 200 348 C 188 350 174 354 158 346 Z" fill={bc} stroke={INK} strokeWidth={2.5} />}
      {f.tash === "walrus" && <path d="M 154 360 C 160 332 190 330 200 338 C 210 330 240 332 246 360 C 232 352 214 350 200 352 C 186 350 168 352 154 360 Z" fill={bc} stroke={INK} strokeWidth={2.5} />}
      {f.tash === "handlebar" && <path d="M 200 336 C 182 326 152 330 132 350 C 124 358 114 354 116 346 C 134 358 152 350 170 344 C 186 340 194 342 200 346 C 206 342 214 340 230 344 C 248 350 266 358 284 346 C 286 354 276 358 268 350 C 248 330 218 326 200 336 Z" fill={bc} stroke={INK} strokeWidth={3} />}
      <Mouth m={cl(talk)} y={f.beard === "full" ? 370 : 364} w={16} mood={mood} />
    </g>
  );
};

// the maths teacher --------------------------------------------------------------------------------------------------
export const Teacher: React.FC<Base & { mood?: Mood; pointer?: boolean }> = ({ mood = "smile", pointer = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#2e241a" />
      <Tunic color="#6a4e32" dark="#4a3622" collar="#3a2a1a" belt="none" />
      <Arms color="#6a4e32" skin="#e0b48e" wave={wave} cuff="#3a2a1a" />
      {pointer && <g transform={`rotate(${wave * 150} 104 470)`}><path d="M 88 618 L 24 416" stroke="#3a2416" strokeWidth={7} strokeLinecap="round" /><circle cx={24} cy={416} r={5} fill="#f4f0e4" /></g>}
      <Neck shade="#c09070" w={28} />
      <Face f={{ skin: "#e0b48e", shape: "round", brow: "#8a8680", tash: "thin", beard: "chin", beardColor: "#a8a49c", glasses: true, nose: 1.5 }} mood={mood} open={open} look={look} talk={talk} />
      <Fez y={174} s={1.04} c="#8a1a26" />
    </Box>
  );
};

// Ottoman soldier ----------------------------------------------------------------------------------------------------
const ASKAR: FaceSpec[] = [
  { skin: "#d6a47c", shape: "square", brow: "#1a1512", tash: "thick", beard: "stubble" },
  { skin: "#c48e66", shape: "long", brow: "#2a1e14", tash: "walrus", beard: "none", nose: 1.6 },
  { skin: "#e2b896", shape: "round", brow: "#3a2a1a", tash: "thin", beard: "stubble" },
  { skin: "#b8825c", shape: "square", brow: "#1a1512", tash: "handlebar", beard: "none" },
];
export const Askar: React.FC<Base & { seed?: number; rifle?: boolean; mood?: Mood }> = ({ seed = 0, rifle = true, mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const f = ASKAR[seed % ASKAR.length];
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Puttees c="#7a7a52" d="#5e5e3c" boot="#2a1a10" />
      <Tunic color="#7a7a52" dark="#5e5e3c" belt="#5a3e24" buttons="#4a4a2e" />
      {/* bandolier and canteen */}
      <path d="M 130 410 L 270 600" stroke="#6a4a2a" strokeWidth={16} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={146 + i * 24} y={436 + i * 32} width={12} height={16} fill="#8a6a3a" stroke={INK} strokeWidth={1.5} transform={`rotate(-37 ${152 + i * 24} ${444 + i * 32})`} />)}
      <g transform="translate(286 610)"><ellipse rx={22} ry={28} fill="#5a6a7a" stroke={INK} strokeWidth={3} /><path d="M -22 -6 H 22" stroke="#3a4a5a" strokeWidth={4} /></g>
      {rifle && <g transform="translate(300 430) rotate(10)"><rect x={-6} y={-150} width={12} height={330} rx={3} fill="#5a3a20" stroke={INK} strokeWidth={3} /><rect x={-3} y={-206} width={6} height={64} fill="#b8bcc4" stroke={INK} strokeWidth={2} /></g>}
      <Arms color="#7a7a52" skin={f.skin} wave={wave} />
      <Neck shade="#a87a5a" w={26} />
      <Face f={f} mood={mood} open={open} look={look} talk={talk} />
      <Kabalak />
    </Box>
  );
};

// British soldier (sun helmet) / ANZAC (slouch hat, shorts) ------------------------------------------------------------
const TOMMY: FaceSpec[] = [
  { skin: "#f0caa8", shape: "long", brow: "#a8783a", tash: "none", beard: "none", iris: "#4a7aa8" },
  { skin: "#e8bc98", shape: "square", brow: "#4a3020", tash: "thin", beard: "stubble", iris: "#5a7a5a" },
  { skin: "#f2d0b4", shape: "round", brow: "#c88a4a", tash: "none", beard: "stubble", iris: "#4a7aa8", nose: 1.1 },
];
export const Tommy: React.FC<Base & { anzac?: boolean; seed?: number; mood?: Mood }> = ({ anzac, seed = 0, mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const f = TOMMY[seed % TOMMY.length];
  const open = 10 * (1 - cl(blink));
  const C = "#a8986a";
  return (
    <Box height={height}>
      {anzac ? <Shorts c={C} skin={f.skin} /> : <Puttees c={C} d="#86784e" />}
      <Tunic color={C} dark="#86784e" belt="#7a6a44" buttons="#c8a85a" />
      <Arms color={C} skin={f.skin} wave={wave} cuff={f.skin} />
      <g transform="translate(300 430) rotate(10)"><rect x={-6} y={-150} width={12} height={330} rx={3} fill="#8a5a30" stroke={INK} strokeWidth={3} /><rect x={-3} y={-200} width={6} height={58} fill="#b8bcc4" stroke={INK} strokeWidth={2} /></g>
      <Neck shade="#c8a080" w={26} />
      <Face f={f} mood={mood} open={open} look={look} talk={talk} />
      {anzac ? (
        <g>
          <path d="M 58 206 C 110 194 290 194 342 206 C 330 222 70 222 58 206 Z" fill="#9a8458" stroke={INK} strokeWidth={5} />
          <path d="M 112 204 C 110 142 142 112 200 112 C 258 112 290 142 288 204 Z" fill="#9a8458" stroke={INK} strokeWidth={5} />
          <path d="M 112 182 H 288 V 200 H 112 Z" fill="#4a5a3a" />
          <path d="M 62 206 C 66 158 94 136 120 148 L 116 204 Z" fill="#86724a" stroke={INK} strokeWidth={4} />
        </g>
      ) : (
        <g>
          {/* the cork sun helmet */}
          <path d="M 70 214 C 110 200 290 200 330 214 C 318 230 82 230 70 214 Z" fill="#e2d4a8" stroke={INK} strokeWidth={5} />
          <path d="M 106 208 C 100 130 146 96 200 96 C 254 96 300 130 294 208 Z" fill="#e2d4a8" stroke={INK} strokeWidth={5} />
          <path d="M 108 186 C 160 194 240 194 292 186 L 294 204 C 240 212 160 212 106 204 Z" fill="#b8a678" stroke={INK} strokeWidth={2.5} />
          <circle cx={200} cy={94} r={8} fill="#e2d4a8" stroke={INK} strokeWidth={3} />
        </g>
      )}
    </Box>
  );
};

// Greek soldier, 1922 ----------------------------------------------------------------------------------------------------
const GREEK: FaceSpec[] = [
  { skin: "#dcac84", shape: "long", brow: "#1a1512", tash: "thick", beard: "stubble" },
  { skin: "#e6bc96", shape: "round", brow: "#2a1e14", tash: "none", beard: "stubble" },
  { skin: "#c89870", shape: "square", brow: "#1a1512", tash: "walrus", beard: "none" },
];
export const Greek: React.FC<Base & { seed?: number; mood?: Mood }> = ({ seed = 0, mood = "scared", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const f = GREEK[seed % GREEK.length];
  const open = 10 * (1 - cl(blink));
  const C = "#6e6a44";
  return (
    <Box height={height}>
      <Puttees c={C} d="#56522f" boot="#20160e" />
      <Tunic color={C} dark="#56522f" belt="#3a2a1a" buttons="#b09a5a" />
      {/* the rolled blanket worn across the chest */}
      <path d="M 116 430 C 180 500 240 560 290 620" stroke="#8a7a62" strokeWidth={30} strokeLinecap="round" fill="none" />
      <path d="M 116 430 C 180 500 240 560 290 620" stroke={INK} strokeWidth={3} fill="none" opacity={0.4} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${150 + i * 50} ${456 + i * 52} l 18 -16`} stroke="#5a4a32" strokeWidth={4} />)}
      <Arms color={C} skin={f.skin} wave={wave} />
      <Neck shade="#b8886a" w={26} />
      <Face f={f} mood={mood} open={open} look={look} talk={talk} />
      {/* kepi with a short peak and the blue-white roundel */}
      <path d="M 118 204 L 124 118 C 160 108 240 108 276 118 L 282 204 Z" fill={C} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 116 190 H 284 V 206 H 116 Z" fill="#3e3a22" stroke={INK} strokeWidth={3} />
      <path d="M 120 206 C 160 224 240 224 280 206 C 260 216 140 216 120 206 Z" fill="#1a160e" stroke={INK} strokeWidth={3} />
      <circle cx={200} cy={160} r={14} fill="#1a5ab4" stroke={INK} strokeWidth={2.5} /><circle cx={200} cy={160} r={6} fill="#fff" />
    </Box>
  );
};

// civilians ----------------------------------------------------------------------------------------------------------
const MEN: FaceSpec[] = [
  { skin: "#d8a882", shape: "round", brow: "#1a1512", tash: "thick", beard: "none" },
  { skin: "#e6bc98", shape: "long", brow: "#3a2a1a", tash: "thin", beard: "none", glasses: true },
  { skin: "#c48e66", shape: "square", brow: "#1a1512", tash: "walrus", beard: "stubble" },
  { skin: "#ecc9a6", shape: "long", brow: "#5a3e24", tash: "none", beard: "chin", beardColor: "#5a3e24" },
];
export const Turk: React.FC<Base & { kind?: "man" | "woman" | "mother"; seed?: number; mood?: Mood; hat?: "fez" | "fedora" | "cap" | "none"; modern?: boolean }> = ({ kind = "man", seed = 0, mood = "neutral", hat = "fez", modern, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const open = 10 * (1 - cl(blink));
  const woman = kind !== "man";
  const SKIN = ["#e2b896", "#d8a882", "#ecc9a6", "#c48e66"][seed % 4];
  if (!woman) {
    const f = MEN[seed % MEN.length];
    const coat = ["#3a4656", "#5a3a2a", "#3e4a3a", "#4a4040"][seed % 4];
    const sash = ["#a83a2a", "#2a5a8a", "#8a6a2a", "#6a2a5a"][seed % 4];
    return (
      <Box height={height}>
        <Legs color="#2e2a24" />
        <path d={torsoPath()} fill="#ede6d6" stroke={INK} strokeWidth={LINE} />
        {/* open waistcoat over the shirt, a wide cloth sash at the waist */}
        <path d="M 108 420 C 130 404 160 400 176 402 L 192 600 L 100 600 C 94 520 96 460 108 420 Z M 292 420 C 270 404 240 400 224 402 L 208 600 L 300 600 C 306 520 304 460 292 420 Z" fill={coat} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <rect x={94} y={586} width={212} height={40} rx={6} fill={sash} stroke={INK} strokeWidth={3} />
        {[600, 612].map((y) => <path key={y} d={`M 100 ${y} H 300`} stroke="#000" strokeWidth={2} opacity={0.15} />)}
        <Arms color="#ede6d6" skin={f.skin} wave={wave} />
        <Neck shade="#b8886a" w={26} />
        <Face f={f} mood={mood} open={open} look={look} talk={talk} />
        {hat === "fez" && <Fez y={176} c={["#9e1c2a", "#b0262a", "#7a1420", "#a01e30"][seed % 4]} />}
        {hat === "fedora" && <Homburg />}
        {hat === "cap" && <g><path d="M 108 208 C 102 148 140 116 200 116 C 260 116 298 148 292 208 Z" fill="#6a6258" stroke={INK} strokeWidth={5} /><path d="M 120 210 C 170 226 260 226 300 212 C 296 200 250 198 200 200 Z" fill="#504a42" stroke={INK} strokeWidth={4} /></g>}
        {hat === "none" && <path d="M 106 236 C 98 160 142 118 200 118 C 258 118 302 160 294 236 C 284 200 262 178 200 174 C 138 178 116 200 106 236 Z" fill="#2a201a" stroke={INK} strokeWidth={4} />}
      </Box>
    );
  }
  const dress = kind === "mother" ? "#3a3030" : modern ? "#2e4a6a" : "#6a3a3a";
  const scarf = kind === "mother" ? "#f4f1e8" : ["#3a6a5a", "#8a4a2a", "#5a4a7a"][seed % 3];
  return (
    <Box height={height}>
      <path d="M 200 398 C 280 398 298 480 294 566 L 310 760 H 90 L 106 566 C 102 480 120 398 200 398 Z" fill={dress} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      {modern && <g>
        {/* 1930s belted coat with a wide collar */}
        <path d="M 160 400 L 200 470 L 240 400 L 256 420 L 200 520 L 144 420 Z" fill="#24405e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <rect x={102} y={580} width={196} height={18} fill="#1a2a3a" stroke={INK} strokeWidth={3} />
        {[540, 620, 680].map((y) => <circle key={y} cx={214} cy={y} r={5} fill="#e8e0d0" stroke={INK} strokeWidth={1.5} />)}
      </g>}
      {!modern && <path d="M 112 560 C 160 576 240 576 288 560 L 294 640 C 240 652 160 652 106 640 Z" fill={kind === "mother" ? "#4a4040" : "#e8dcc0"} stroke={INK} strokeWidth={3} opacity={0.9} />}
      <g fill="#1a1410" stroke={INK} strokeWidth={2}><ellipse cx={170} cy={766} rx={20} ry={8} /><ellipse cx={230} cy={766} rx={20} ry={8} /></g>
      <Arms color={dress} skin={SKIN} wave={wave} slim />
      <Neck shade="#b8886a" w={20} />
      {modern && <Ears skin={SKIN} dx={86} y={278} />}
      <path d="M 200 136 C 258 136 284 180 284 246 C 284 310 272 350 250 378 C 234 398 218 406 200 406 C 182 406 166 398 150 378 C 128 350 116 310 116 246 C 116 180 142 136 200 136 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {!modern && <path d="M 200 102 C 290 102 320 190 308 300 C 302 372 282 422 304 444 H 96 C 118 422 98 372 92 300 C 80 190 110 102 200 102 Z M 200 152 C 152 152 128 190 126 240 C 124 300 142 358 200 390 C 258 358 276 300 274 240 C 272 190 248 152 200 152 Z" fill={scarf} fillRule="evenodd" stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {!modern && kind !== "mother" && Array.from({ length: 8 }, (_, i) => <circle key={i} cx={110 + ((i * 53) % 180)} cy={130 + ((i * 41) % 280)} r={5} fill="#f4f0e4" opacity={0.7} />)}
      {modern && <g>
        <path d="M 118 262 C 106 204 132 156 200 156 C 268 156 294 204 282 262 C 272 232 242 220 200 220 C 158 220 128 232 118 262 Z" fill="#4a2e1e" />
        {/* cloche hat with a ribbon */}
        <path d="M 102 226 C 98 152 142 112 200 112 C 258 112 302 152 298 226 C 298 238 284 236 282 226 C 250 212 150 212 118 226 C 116 236 102 238 102 226 Z" fill="#a83a3a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 118 208 C 160 196 240 196 282 208" stroke="#f0e2c8" strokeWidth={8} fill="none" />
      </g>}
      <Brow color="#3a2a1e" y={248} dx={40} w={5} tilt={mood === "stern" ? 5 : mood === "scared" ? -5 : 0} len={23} arch={5} />
      <Eyes open={open} px={look * 4} iris="#3a2618" y={272} dx={40} rx={12} mood={mood} bags={kind === "mother"} />
      <Nose skin={SKIN} y={272} w={0.6} />
      <Mouth m={cl(talk)} y={356} w={13} mood={mood} lip={modern ? "#b83a3a" : undefined} />
    </Box>
  );
};
