import React from "react";

// English Bin Laden video cast (inspired by the Persian V06 cast, redesigned so the two versions look different).
// Main characters (bin Laden, Obama): same faces, new clothes. Minor characters: new faces and new clothes.
const INK = "#1d1512";
const LINE = 6;
const clamp = (v: number) => Math.min(1, Math.max(0, v));

type Common = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };

// AK-47 / AKS-74U drawn along +x, pistol grip at the origin.
export const AK: React.FC<{ s?: number; short?: boolean }> = ({ s = 1, short }) => (
  <g transform={`scale(${s})`}>
    {!short && <path d="M -150 -14 L -70 -22 L -66 6 L -146 22 Z" fill="#7a4a26" stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
    {short && <path d="M -90 -16 L -60 -18 M -90 -16 L -96 10 L -60 4" stroke="#2a2a2a" strokeWidth={6} fill="none" />}
    <rect x={-70} y={-26} width={short ? 120 : 150} height={26} rx={4} fill="#2e2e30" stroke={INK} strokeWidth={4} />
    <path d="M 10 -26 L 80 -24 L 80 -14 L 10 -12 Z" fill="#7a4a26" stroke={INK} strokeWidth={3} />
    <rect x={short ? 50 : 80} y={-24} width={short ? 40 : 110} height={9} fill="#2a2a2a" stroke={INK} strokeWidth={3} />
    {short && <rect x={88} y={-28} width={22} height={16} rx={3} fill="#2a2a2a" stroke={INK} strokeWidth={3} />}
    <path d="M -10 0 Q 6 30 26 54 L 44 44 Q 26 20 18 0 Z" fill="#c8862e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -40 0 L -46 40 L -28 42 L -22 0 Z" fill="#7a4a26" stroke={INK} strokeWidth={4} />
  </g>
);

// ── Osama bin Laden ─────────────────────────────────────────────────────────────────────────────────────────
export type BinLadenVariant = "young" | "leader" | "home" | "student";
export const BinLaden: React.FC<Common & { variant?: BinLadenVariant; mood?: "neutral" | "stern" | "smile"; rifle?: boolean }> = ({
  variant = "leader", mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, rifle, height = 800,
}) => {
  const young = variant === "young", leader = variant === "leader", home = variant === "home", student = variant === "student";
  const SKIN = "#d4a47e", SHADE = "#b3825e";
  const open = 12 * (1 - clamp(blink));
  const m = clamp(talk);
  const px = look * 4;
  const id = `ubl-${variant}`;
  const beardBottom = student ? 414 : young ? 470 : leader ? 545 : 560;
  const brow = mood === "stern" ? 6 : 0;
  const Eye: React.FC<{ x: number; f: 1 | -1 }> = ({ x, f }) => (
    <g>
      <ellipse cx={x} cy={258} rx={24} ry={11} fill={SHADE} opacity={0.5} />
      {open > 2 ? (
        <>
          <path d={`M ${x - 18 * f} 266 Q ${x} ${262 - open * 1.1} ${x + 17 * f} 264 Q ${x} ${269 + open * 0.4} ${x - 18 * f} 266 Z`} fill="#f4ece0" stroke={INK} strokeWidth={2.5} />
          <circle cx={x + px} cy={266} r={Math.min(8, open * 0.66)} fill="#2a1a10" />
          <circle cx={x + px + 2.5} cy={263} r={2} fill="#fff" />
          {/* heavy, soft upper lid: the half-closed look from his videos */}
          <path d={`M ${x - 18 * f} 266 Q ${x} ${262 - open * 0.7 + 4} ${x + 17 * f} 264`} fill="none" stroke={INK} strokeWidth={5.5} strokeLinecap="round" />
        </>
      ) : (
        <path d={`M ${x - 18 * f} 267 Q ${x} 271 ${x + 17 * f} 265`} fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      )}
      <path d={`M ${x - 13 * f} 281 Q ${x} 286 ${x + 12 * f} 279`} fill="none" stroke={SHADE} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
  const jacket = student ? "#f4f2ec" : young ? "#7a5a3c" : leader ? `url(#${id}-wl)` : "#4a5866";
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`${id}-beard`} x1="0" y1="0" x2="0" y2="1">
          {(young || student) && (<><stop offset="0" stopColor="#1c1410" /><stop offset="1" stopColor="#120d0a" /></>)}
          {leader && (<><stop offset="0" stopColor="#1e1814" /><stop offset="0.6" stopColor="#3a332e" /><stop offset="1" stopColor="#8a837c" /></>)}
          {home && (<><stop offset="0" stopColor="#8e8780" /><stop offset="0.5" stopColor="#c9c3bb" /><stop offset="1" stopColor="#ebe7e1" /></>)}
        </linearGradient>
        {/* US woodland camouflage */}
        <pattern id={`${id}-wl`} width={140} height={140} patternUnits="userSpaceOnUse">
          <rect width={140} height={140} fill="#c9b48a" />
          <path d="M 0 30 q 30 -26 60 -6 q 20 22 -10 34 q -40 10 -50 -28 Z" fill="#8c6a44" />
          <path d="M 70 70 q 40 -10 64 16 q -6 30 -40 22 q -30 -10 -24 -38 Z" fill="#a89a6e" />
          <path d="M 20 100 q 20 -8 30 10 q -10 16 -30 8 Z M 100 10 q 16 0 22 14 q -12 10 -24 0 Z" fill="#6e5a3e" />
        </pattern>
      </defs>

      {/* legs / long thobe */}
      {leader || student ? (
        <path d="M 120 640 L 108 768 L 292 768 L 280 640 Z" fill="#e6e3da" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      ) : (
        <path d="M 172 650 L 166 762 M 228 650 L 234 762" stroke={young ? "#4a3a2c" : "#c8ccd2"} strokeWidth={24} strokeLinecap="round" />
      )}
      <g fill={INK}><ellipse cx={158} cy={768} rx={24} ry={9} /><ellipse cx={244} cy={768} rx={24} ry={9} /></g>

      {/* resting arm (viewer's right) */}
      {!home && (
        <g>
          <path d="M 296 470 Q 322 540 312 612" stroke={jacket} strokeWidth={28} fill="none" strokeLinecap="round" />
          <path d="M 296 470 Q 322 540 312 612" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
          <circle cx={312} cy={620} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
        </g>
      )}

      {/* body: tall and thin */}
      {home ? (
        // wrapped in a brown wool blanket, a hand holding it closed
        <g>
          <path d="M 200 392 C 300 392 324 480 322 580 C 320 660 300 700 280 700 L 120 700 C 100 700 80 660 78 580 C 76 480 100 392 200 392 Z" fill="#4a5866" stroke={INK} strokeWidth={LINE} />
          <path d="M 130 420 C 170 470 196 540 196 690 M 270 420 C 236 480 214 560 214 690" stroke="#55392420" strokeWidth={0} />
          <path d="M 122 430 C 168 480 192 560 194 696" stroke="#36424e" strokeWidth={6} fill="none" />
          <path d="M 96 520 h 210 M 92 600 h 220" stroke="#7e8c9a" strokeWidth={8} strokeDasharray="34 10" opacity={0.6} />
          <circle cx={204} cy={520} r={14} fill={SKIN} stroke={INK} strokeWidth={4} />
        </g>
      ) : (
        <g>
          {student && <path d="M 182 398 L 182 470 M 218 398 L 218 470" stroke="#d8d4ca" strokeWidth={4} />}
          {leader && <path d="M 150 400 L 200 470 L 250 400 Z" fill="#e6e3da" stroke={INK} strokeWidth={4} />}
          <path d="M 200 396 C 290 396 310 480 308 566 C 306 620 300 650 292 668 L 108 668 C 100 650 94 620 92 566 C 90 480 110 396 200 396 Z"
            fill={jacket} stroke={INK} strokeWidth={LINE} />
          {!student && <>
          {/* open jacket front over the white thobe / shirt */}
          <path d="M 176 404 L 186 668 L 214 668 L 224 404 Z" fill={young ? "#cfd6d0" : "#e6e3da"} stroke={INK} strokeWidth={4} />
          <path d="M 150 404 L 182 470 L 170 410 Z M 250 404 L 218 470 L 230 410 Z" fill={young ? "#5e4430" : "#8c6a44"} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          {[[118, 500], [234, 500]].map(([x, y], i) => <rect key={i} x={x} y={y} width={48} height={44} rx={5} fill="none" stroke={INK} strokeWidth={3} opacity={0.55} />)}
          {young && <path d="M 130 410 L 276 640" stroke="#2a2420" strokeWidth={9} />}
          </>}
        </g>
      )}

      {/* raising arm (viewer's left): wave lifts it, a finger raised in the leader videos */}
      {!home && (
        <g transform={`rotate(${wave * 150} 104 470)`}>
          <path d="M 104 470 Q 78 540 88 612" stroke={jacket} strokeWidth={28} fill="none" strokeLinecap="round" />
          <path d="M 104 470 Q 78 540 88 612" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
          <circle cx={88} cy={620} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
          {leader && wave > 0.5 && <path d="M 88 606 L 88 584" stroke={SKIN} strokeWidth={9} strokeLinecap="round" />}
        </g>
      )}
      {rifle && <g transform={young ? "translate(150 590) rotate(-28)" : "translate(310 640) rotate(-80)"}><AK s={0.9} short={leader} /></g>}

      {/* neck */}
      <path d="M 176 360 L 176 402 L 224 402 L 224 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {/* ears */}
      <ellipse cx={110} cy={274} rx={15} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={290} cy={274} rx={15} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* head: long and narrow, high cheekbones */}
      <path d="M 200 126 C 258 126 288 172 288 240 C 288 306 278 352 258 380 C 242 402 222 410 200 410 C 178 410 158 402 142 380 C 122 352 112 306 112 240 C 112 172 142 126 200 126 Z"
        fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 132 300 Q 146 312 160 306 M 268 300 Q 254 312 240 306" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />

      {/* headwear */}
      {young && (
        <g>
          <path d="M 98 226 C 80 150 126 86 200 84 C 274 86 320 150 302 226 C 274 206 240 198 200 198 C 160 198 126 206 98 226 Z" fill="#55555e" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 110 196 C 160 156 240 140 292 168 M 124 150 C 170 116 236 106 278 124" stroke="#a8a8b0" strokeWidth={5} fill="none" strokeDasharray="10 8" />
          <path d="M 286 200 C 320 240 322 330 300 420 L 276 418 C 292 340 290 270 268 220 Z" fill="#4a4a52" stroke={INK} strokeWidth={4} />
        </g>
      )}
      {student && (
        <g>
          <defs>
            <pattern id={`${id}-shm`} width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width={26} height={26} fill="#f6f4ee" /><rect width={26} height={7} fill="#2a2a30" /><rect width={7} height={26} fill="#2a2a30" />
            </pattern>
          </defs>
          {/* cloth falls past the cheeks to the shoulders */}
          <path d="M 96 214 C 80 140 124 80 200 78 C 276 80 320 140 304 214 L 320 420 L 268 430 C 286 340 284 270 270 214 C 250 202 226 198 200 198 C 174 198 150 202 130 214 C 116 270 114 340 132 430 L 80 420 Z"
            fill={`url(#${id}-shm)`} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 102 178 C 150 150 250 150 298 178" stroke="#141214" strokeWidth={14} fill="none" strokeLinecap="round" />
          <path d="M 104 196 C 150 168 250 168 296 196" stroke="#141214" strokeWidth={12} fill="none" strokeLinecap="round" />
        </g>
      )}
      {leader && (
        <g>
          <path d="M 92 224 C 66 140 118 66 200 64 C 284 66 334 140 308 224 C 280 202 242 194 200 194 C 158 194 120 202 92 224 Z" fill="#f6f4ee" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 102 202 C 150 152 232 120 296 152 M 110 170 C 160 122 232 98 288 118 M 138 122 C 180 98 228 88 264 98 M 108 216 C 170 178 252 170 302 198" stroke="#b9c4cc" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      )}
      {home && (
        <g>
          <path d="M 110 214 C 104 150 142 110 200 108 C 258 110 296 150 290 214 C 262 200 236 196 200 196 C 164 196 138 200 110 214 Z" fill="#5a4632" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${124 + i * 19} ${204 - Math.abs(4 - i) * 2} L ${130 + i * 17} ${130 + Math.abs(4 - i) * 6}`} stroke="#6e5840" strokeWidth={4} />)}
        </g>
      )}

      {/* brows: dark, gently arched (grey at home) */}
      <g fill={home ? "#6e6862" : "#1a1310"}>
        <path d={`M 132 ${240} C 146 ${226 + brow * 0.4} 168 ${226} 188 ${236 + brow} L 186 ${245 + brow} C 168 ${238} 146 ${240} 134 ${249} Z`} />
        <path d={`M 268 ${240} C 254 ${226 + brow * 0.4} 232 ${226} 212 ${236 + brow} L 214 ${245 + brow} C 232 ${238} 254 ${240} 266 ${249} Z`} />
      </g>
      <Eye x={160} f={1} />
      <Eye x={240} f={-1} />
      {/* nose: long, straight, narrow */}
      <path d="M 196 262 C 196 286 194 308 186 324 C 192 336 210 336 216 324 C 210 310 206 288 206 268" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 189 326 q 5 4 10 0 M 203 326 q 5 4 10 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />

      {/* long beard from the sideburns, narrowing to a point */}
      <path d={`M 114 252 C 114 304 122 342 142 382 C 160 ${beardBottom - 50} 182 ${beardBottom} 200 ${beardBottom} C 218 ${beardBottom} 240 ${beardBottom - 50} 258 382 C 278 342 286 304 286 252
        C 280 302 268 328 248 340 C 232 332 214 330 200 332 C 186 330 168 332 152 340 C 132 328 120 302 114 252 Z`}
        fill={`url(#${id}-beard)`} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <g stroke={home ? "#9a948c" : leader ? "#8a8278" : "#3a2e27"} strokeWidth={2.5} fill="none" strokeLinecap="round" opacity={0.6}>
        {Array.from({ length: 24 }, (_, i) => {
          const x = 146 + ((i * 37) % 108), y = 368 + ((i * 53) % Math.max(40, beardBottom - 390));
          return <path key={i} d={`M ${x} ${y} q ${(i % 3) - 1} 9 ${i % 2 ? 3 : -3} 18`} />;
        })}
      </g>
      {/* mustache, trimmed */}
      <path d="M 168 346 C 182 337 194 339 200 344 C 206 339 218 337 232 346 C 226 353 214 353 200 351 C 186 353 174 353 168 346 Z" fill={home ? "#7a746e" : "#1e1814"} stroke={INK} strokeWidth={3} />
      {m > 0.05 ? (
        <ellipse cx={200} cy={363 + m * 4} rx={14} ry={3 + m * 10} fill="#4a1914" stroke={INK} strokeWidth={3.5} />
      ) : mood === "smile" ? (
        <path d="M 184 360 Q 200 370 216 360" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      ) : (
        <path d="M 186 363 Q 200 365 214 363" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      )}
    </svg>
  );
};

// ── Barack Obama (2011) ─────────────────────────────────────────────────────────────────────────────────────
export const Obama: React.FC<Common & { variant?: "situation" | "speech"; mood?: "neutral" | "tense" | "smile" }> = ({
  variant = "situation", mood = "neutral", blink = 0, talk = 0, look = 0, height = 800,
}) => {
  const SKIN = "#9a6a4a", SHADE = "#7a5034";
  const open = 12 * (1 - clamp(blink));
  const m = clamp(talk);
  const px = look * 5;
  const tense = mood === "tense", smile = mood === "smile";
  const Eye: React.FC<{ x: number }> = ({ x }) => (
    <g>
      {open > 2 ? (
        <>
          <ellipse cx={x} cy={264} rx={14} ry={open * 0.55} fill="#f8f2e8" stroke={INK} strokeWidth={3} />
          <circle cx={x + px} cy={265} r={Math.min(6.5, open * 0.5)} fill="#24160e" />
          <circle cx={x + px + 2.5} cy={262} r={2} fill="#fff" />
          <path d={`M ${x - 16} 263 Q ${x} ${263 - open * 0.9} ${x + 16} 263`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        </>
      ) : (
        <path d={`M ${x - 16} 265 Q ${x} 270 ${x + 16} 265`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      )}
      <path d={`M ${x - 12} 280 Q ${x} 285 ${x + 12} 280`} fill="none" stroke={SHADE} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      {/* suit / blazer */}
      <path d="M 200 405 C 318 405 350 490 354 600 L 358 800 L 42 800 L 46 600 C 50 490 82 405 200 405 Z" fill={variant === "speech" ? "#1e2a3e" : "#3a3c42"} stroke={INK} strokeWidth={LINE} />
      {variant === "speech" ? (
        <g>
          <path d="M 162 404 L 200 520 L 238 404 Z" fill="#f7f5f0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 191 420 L 209 420 L 214 505 L 200 522 L 186 505 Z" fill="#b3261e" stroke={INK} strokeWidth={3} />
          <path d="M 189 412 L 211 412 L 207 426 L 193 426 Z" fill="#8a1c16" stroke={INK} strokeWidth={3} />
          <rect x={262} y={478} width={20} height={13} fill="#fff" stroke={INK} strokeWidth={1.5} />
          <rect x={262} y={478} width={9} height={7} fill="#2c4a8a" />
          <path d="M 271 482 h 11 M 262 488 h 20" stroke="#b3261e" strokeWidth={2} />
        </g>
      ) : (
        // white open-collar shirt, no tie (the Situation Room photo)
        <g>
          <path d="M 156 404 L 200 540 L 244 404 Z" fill="#d6e4f2" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 170 404 L 186 446 L 200 420 L 214 446 L 230 404" fill="#d6e4f2" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <path d="M 200 420 L 200 460" stroke={SHADE} strokeWidth={6} />
        </g>
      )}
      <path d="M 158 404 L 196 540 L 150 470 L 122 430 Z" fill={variant === "speech" ? "#16202f" : "#2c2e33"} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 242 404 L 204 540 L 250 470 L 278 430 Z" fill={variant === "speech" ? "#16202f" : "#2c2e33"} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* neck */}
      <path d="M 172 360 L 172 408 L 228 408 L 228 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {/* big ears */}
      <ellipse cx={100} cy={268} rx={26} ry={38} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={300} cy={268} rx={26} ry={38} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 96 254 q 10 12 0 28 M 304 254 q -10 12 0 28" stroke={SHADE} strokeWidth={4} fill="none" />
      {/* head: long, narrow chin */}
      <path d="M 200 130 C 264 130 292 176 292 244 C 292 304 284 344 264 372 C 246 396 224 406 200 406 C 176 406 154 396 136 372 C 116 344 108 304 108 244 C 108 176 136 130 200 130 Z"
        fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* close-cropped hair, grey at the temples (he was going grey by 2011) */}
      <path d="M 110 226 C 104 160 140 118 200 116 C 260 118 296 160 290 226 C 282 190 270 168 250 158 C 220 150 180 150 150 158 C 130 168 118 190 110 226 Z" fill="#2a2420" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 112 222 q 2 -26 10 -40 M 288 222 q -2 -26 -10 -40" stroke="#a8a29a" strokeWidth={7} strokeLinecap="round" />
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={140 + (i * 29) % 124} cy={132 + (i * 13) % 26} r={2.2} fill="#9a948c" />)}
      {/* brows: dark, straight, slightly raised at the inner end */}
      <path d={`M 138 ${244 - (tense ? 0 : 2)} Q 162 ${232 + (tense ? 4 : 0)} 186 ${236 + (tense ? 6 : 0)}`} stroke="#1e1814" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M 262 ${244 - (tense ? 0 : 2)} Q 238 ${232 + (tense ? 4 : 0)} 214 ${236 + (tense ? 6 : 0)}`} stroke="#1e1814" strokeWidth={9} fill="none" strokeLinecap="round" />
      <Eye x={164} />
      <Eye x={236} />
      {/* nose: broad at the base */}
      <path d="M 196 270 C 196 290 190 304 182 314 C 188 328 212 328 218 314 C 210 304 204 290 204 270" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 180 316 q 7 5 12 0 M 208 316 q 5 5 12 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* long smile lines */}
      <path d="M 166 322 Q 152 344 162 370 M 234 322 Q 248 344 238 370" stroke={SHADE} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* mouth: wide, a hand at his mouth in the famous photo is done with `tense` (lips pressed) */}
      {m > 0.05 ? (
        <g>
          <path d={`M 170 352 Q 200 ${358 + m * 26} 230 352 Q 200 356 170 352 Z`} fill="#3e1612" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 178 354 Q 200 357 222 354 L 220 360 Q 200 362 180 360 Z" fill="#fff" />
        </g>
      ) : smile ? (
        <g>
          <path d="M 168 348 Q 200 382 232 348 Q 200 358 168 348 Z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
      ) : (
        <path d={tense ? "M 176 354 Q 200 350 224 354" : "M 176 352 Q 200 360 224 352"} stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      )}
    </svg>
  );
};

// ── fighter / supporter (minor: new face and clothes) ───────────────────────────────────────────────────────
// Round face, bushy straight brows, short boxy beard; a rolled wool cap (pakol) or a checked head-wrap;
// long shirt under a field vest with a bandolier.
export const Fighter: React.FC<Common & { seed?: number; mask?: boolean; rifle?: boolean; fist?: number }> = ({
  seed = 0, mask, rifle = true, fist = 0, blink = 0, talk = 0, look = 0, height = 800,
}) => {
  const SKIN = ["#c48c66", "#b07a52", "#d8a882", "#9c6a46"][seed % 4], SHADE = "#86583a";
  const shirt = ["#b8a888", "#6e7466", "#e2dccc", "#5a5248", "#8e7a5c"][seed % 5];
  const vest = ["#3e4a3a", "#5a4a36", "#2e343a", "#4a4232"][seed % 4];
  const cap = ["#7a6248", "#5a5a5e", "#b8a684", "#3a3a3e", "#8a7258"][seed % 5];
  const wrap = seed % 3 === 1;
  const beard = ["#1a1410", "#2e241c", "#1a1410", "#3e3228"][seed % 4];
  const open = 11 * (1 - clamp(blink));
  const m = clamp(talk);
  const px = look * 4;
  const id = `ft-${seed}-${mask ? 1 : 0}`;
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <defs>
        <pattern id={`${id}-chk`} width={22} height={22} patternUnits="userSpaceOnUse">
          <rect width={22} height={22} fill="#ebe8e0" /><rect width={11} height={11} fill="#2a2a30" /><rect x={11} y={11} width={11} height={11} fill="#2a2a30" />
        </pattern>
      </defs>
      {/* trousers + sandals */}
      <path d="M 168 650 L 162 760 M 232 650 L 238 760" stroke="#d8d0bc" strokeWidth={26} strokeLinecap="round" />
      <g fill="#5a3a22"><ellipse cx={160} cy={768} rx={24} ry={9} /><ellipse cx={240} cy={768} rx={24} ry={9} /></g>
      <path d="M 296 470 Q 324 540 314 612" stroke={shirt} strokeWidth={30} fill="none" strokeLinecap="round" />
      <circle cx={314} cy={620} r={14} fill={SKIN} stroke={INK} strokeWidth={4} />
      {/* long shirt */}
      <path d="M 200 396 C 296 396 316 480 314 580 C 312 640 304 676 296 690 L 104 690 C 96 676 88 640 86 580 C 84 480 104 396 200 396 Z" fill={shirt} stroke={INK} strokeWidth={LINE} />
      {/* field vest */}
      <path d="M 122 414 C 104 480 104 600 110 672 L 180 676 L 186 430 Z M 278 414 C 296 480 296 600 290 672 L 220 676 L 214 430 Z" fill={vest} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {[[124, 560], [232, 560]].map(([x, y], i) => <rect key={i} x={x} y={y} width={44} height={40} rx={5} fill={vest} stroke={INK} strokeWidth={3} />)}
      {/* bandolier */}
      <path d="M 272 418 L 128 650" stroke="#6a4a2a" strokeWidth={16} />
      {Array.from({ length: 8 }, (_, k) => <rect key={k} x={254 - k * 18} y={440 + k * 28} width={10} height={16} fill="#c8a040" stroke={INK} strokeWidth={2} transform={`rotate(32 ${259 - k * 18} ${448 + k * 28})`} />)}
      {fist === 0 && <g><path d="M 104 470 Q 76 540 86 612" stroke={shirt} strokeWidth={30} fill="none" strokeLinecap="round" /><circle cx={86} cy={620} r={14} fill={SKIN} stroke={INK} strokeWidth={4} /></g>}
      {rifle && !fist && <g transform="translate(150 600) rotate(-24)"><AK s={0.85} /></g>}
      <path d="M 174 360 L 174 402 L 226 402 L 226 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <ellipse cx={104} cy={270} rx={17} ry={24} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={296} cy={270} rx={17} ry={24} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* round, wide head */}
      <path d="M 200 140 C 272 140 300 186 300 250 C 300 316 278 372 246 392 C 230 402 216 406 200 406 C 184 406 170 402 154 392 C 122 372 100 316 100 250 C 100 186 128 140 200 140 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* headwear */}
      {wrap ? (
        <g>
          <path d="M 90 236 C 70 150 124 92 200 90 C 276 92 330 150 310 236 C 280 214 242 206 200 206 C 158 206 120 214 90 236 Z" fill={`url(#${id}-chk)`} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 96 222 C 150 196 250 196 304 222" stroke="#2a2a30" strokeWidth={10} fill="none" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          {/* pakol: flat round top on a thick rolled brim */}
          <path d="M 112 196 C 112 140 150 112 200 112 C 250 112 288 140 288 196 Z" fill={cap} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <rect x={100} y={180} width={200} height={46} rx={22} fill={cap} stroke={INK} strokeWidth={LINE} />
          <path d="M 116 202 H 284" stroke="#00000030" strokeWidth={6} />
        </g>
      )}
      {/* bushy straight brows */}
      <rect x={132} y={242} width={56} height={13} rx={5} fill="#16100c" />
      <rect x={212} y={242} width={56} height={13} rx={5} fill="#16100c" />
      {[162, 238].map((x) => open > 2
        ? <g key={x}><ellipse cx={x} cy={274} rx={12} ry={open * 0.6} fill="#f4ece0" stroke={INK} strokeWidth={3} /><circle cx={x + px} cy={275} r={Math.min(6, open * 0.55)} fill="#1e140c" /></g>
        : <path key={x} d={`M ${x - 13} 275 Q ${x} 279 ${x + 13} 275`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />)}
      {mask ? (
        <path d="M 104 290 C 140 300 260 300 296 290 C 296 350 276 404 200 414 C 124 404 104 350 104 290 Z" fill={`url(#${id}-chk)`} stroke={INK} strokeWidth={5} />
      ) : (
        <g>
          {/* short, wide nose */}
          <path d="M 194 280 C 192 298 182 310 182 318 C 190 328 210 328 218 318 C 218 310 208 298 206 280" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {/* short boxy beard */}
          <path d="M 106 270 C 108 320 118 372 150 400 C 172 414 228 414 250 400 C 282 372 292 320 294 270 C 284 318 270 336 248 342 C 232 336 214 334 200 336 C 186 334 168 336 152 342 C 130 336 116 318 106 270 Z" fill={beard} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          {m > 0.05 ? <ellipse cx={200} cy={360 + m * 3} rx={14} ry={3 + m * 10} fill="#4a1914" stroke={INK} strokeWidth={3} /> : <path d="M 184 360 Q 200 364 216 360" stroke="#d8c0a8" strokeWidth={3} fill="none" />}
        </g>
      )}
      {fist > 0 && (
        <g transform={`rotate(${150 * fist} 104 470)`}>
          <path d="M 104 470 Q 76 540 86 612" stroke={shirt} strokeWidth={30} fill="none" strokeLinecap="round" />
          <circle cx={86} cy={620} r={19} fill={SKIN} stroke={INK} strokeWidth={4} />
        </g>
      )}
    </svg>
  );
};

// ── the courier (minor: new face and clothes) ───────────────────────────────────────────────────────────────
// Square jaw, thick moustache and stubble, grey pakol, a brown kameez with a beige shawl over one shoulder.
export const Courier: React.FC<Common> = ({ blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#b98258", SHADE = "#95623e";
  const open = 11 * (1 - clamp(blink));
  const m = clamp(talk);
  const px = look * 4;
  const KAM = "#7e6248";
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <path d="M 124 640 L 116 768 L 284 768 L 276 640 Z" fill="#cfc6b2" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <g fill="#2a2220"><ellipse cx={156} cy={770} rx={22} ry={8} /><ellipse cx={244} cy={770} rx={22} ry={8} /></g>
      <path d="M 296 470 Q 322 540 312 612" stroke={KAM} strokeWidth={26} fill="none" strokeLinecap="round" />
      <circle cx={312} cy={620} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
      <path d="M 200 396 C 288 396 308 480 306 566 C 304 620 298 650 290 668 L 110 668 C 102 650 96 620 94 566 C 92 480 112 396 200 396 Z" fill={KAM} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 404 L 200 520" stroke="#5e4834" strokeWidth={5} />
      {[430, 460, 490].map((y) => <circle key={y} cx={208} cy={y} r={4} fill="#e8dcc0" />)}
      {/* shawl over the left shoulder */}
      <path d="M 250 404 C 300 410 316 470 306 560 L 272 560 C 278 490 266 440 228 420 Z" fill="#d8c8a4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 274 548 L 272 576 M 286 548 L 286 576 M 298 548 L 300 576" stroke="#b8a884" strokeWidth={4} />
      <g transform={`rotate(${wave * 150} 104 470)`}>
        <path d="M 104 470 Q 78 540 88 612" stroke={KAM} strokeWidth={26} fill="none" strokeLinecap="round" />
        <circle cx={88} cy={620} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
      </g>
      <path d="M 176 360 L 176 402 L 224 402 L 224 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <ellipse cx={106} cy={276} rx={15} ry={24} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={294} cy={276} rx={15} ry={24} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* square jaw */}
      <path d="M 200 136 C 262 136 294 176 294 240 C 294 300 290 344 270 374 C 252 398 226 404 200 404 C 174 404 148 398 130 374 C 110 344 106 300 106 240 C 106 176 138 136 200 136 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* stubble */}
      <path d="M 112 290 C 116 340 130 380 160 396 C 184 406 216 406 240 396 C 270 380 284 340 288 290 C 270 330 240 344 200 344 C 160 344 130 330 112 290 Z" fill="#3a2e26" opacity={0.28} />
      {/* grey pakol */}
      <path d="M 118 192 C 118 138 156 112 200 112 C 244 112 282 138 282 192 Z" fill="#8e8c88" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <rect x={106} y={176} width={188} height={42} rx={20} fill="#8e8c88" stroke={INK} strokeWidth={5} />
      <path d="M 120 196 H 280" stroke="#6e6c68" strokeWidth={6} />
      <path d="M 136 244 Q 160 236 184 244 M 264 244 Q 240 236 216 244" stroke="#16110d" strokeWidth={8} strokeLinecap="round" fill="none" />
      {[160, 240].map((x) => open > 2
        ? <g key={x}><ellipse cx={x} cy={266} rx={13} ry={open * 0.55} fill="#f6efe4" stroke={INK} strokeWidth={3} /><circle cx={x + px} cy={267} r={Math.min(6, open * 0.55)} fill="#1e140c" /><circle cx={x + px + 2} cy={264} r={1.8} fill="#fff" /></g>
        : <path key={x} d={`M ${x - 14} 267 Q ${x} 272 ${x + 14} 267`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />)}
      {/* hooked nose */}
      <path d="M 196 270 C 202 290 210 304 212 316 C 206 326 192 326 186 318" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
      {/* thick moustache */}
      <path d="M 160 342 C 178 326 194 330 200 336 C 206 330 222 326 240 342 C 228 350 212 348 200 344 C 188 348 172 350 160 342 Z" fill="#1e1814" stroke={INK} strokeWidth={3} />
      {m > 0.05 ? <ellipse cx={200} cy={360 + m * 3} rx={13} ry={3 + m * 9} fill="#4a1914" stroke={INK} strokeWidth={3} /> : <path d="M 186 360 Q 200 363 214 360" stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
    </svg>
  );
};

// ── the family in Saudi Arabia, 1960s (minor: new faces and clothes; the boy is young Osama) ───────────────
// "father" — the builder: slim, long face, black goatee going grey, red-check shemagh with a black agal,
//            a black bisht with gold trim over the white thobe.
// "mother" — a young woman in a patterned wine-red headscarf and a long dark-blue dress.
// "kid"    — little Osama (about 6): cream thobe, a small checked cap, big dark eyes, long face.
// "sib"    — one of his many half-brothers and half-sisters (seed picks the look).
export const Family: React.FC<Common & { kind: "father" | "mother" | "kid" | "sib"; seed?: number; smile?: boolean }> = ({
  kind, seed = 0, smile = false, blink = 0, talk = 0, look = 0, wave = 0, height = 800,
}) => {
  const father = kind === "father", mother = kind === "mother", child = kind === "kid" || kind === "sib";
  const kid = kind === "kid";
  const girl = kind === "sib" && seed % 2 === 1;
  const SKIN = ["#c99468", "#d8a47a", "#e2b48c", "#b4804f"][(father ? 0 : mother ? 2 : seed) % 4];
  const open = 12 * (1 - clamp(blink));
  const m = clamp(talk);
  const px = look * 4;
  const robe = father ? "#f4f2ec" : mother ? ["#22304a", "#2e2440"][seed % 2] : girl ? ["#2a9a8a", "#d8a030", "#6a4ab0"][seed % 3] : kid ? "#efe6d0" : ["#e8e4da", "#d8e2e8", "#efe6d0"][seed % 3];
  const hs = child ? 1.1 : 1;
  const hy = child ? 110 : 0;
  const id = `fam-${kind}-${seed}`;
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <defs>
        <pattern id={`${id}-red`} width={24} height={24} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={24} height={24} fill="#f6f2ea" /><rect width={24} height={6} fill="#b8202a" /><rect width={6} height={24} fill="#b8202a" />
        </pattern>
        <pattern id={`${id}-scarf`} width={30} height={30} patternUnits="userSpaceOnUse">
          <rect width={30} height={30} fill="#7a2a3a" /><circle cx={15} cy={15} r={5} fill="#d8a040" /><circle cx={0} cy={0} r={3} fill="#e8c8a0" /><circle cx={30} cy={30} r={3} fill="#e8c8a0" />
        </pattern>
      </defs>
      {child ? (
        <g>
          <path d="M 200 540 C 262 540 278 600 282 768 H 118 C 122 600 138 540 200 540 Z" fill={robe} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <g transform={`rotate(${wave * 140} 146 570)`}><path d="M 146 570 Q 124 620 132 668" stroke={robe} strokeWidth={22} fill="none" strokeLinecap="round" /><circle cx={132} cy={674} r={11} fill={SKIN} stroke={INK} strokeWidth={4} /></g>
          <path d="M 254 570 Q 276 620 268 668" stroke={robe} strokeWidth={22} fill="none" strokeLinecap="round" /><circle cx={268} cy={674} r={11} fill={SKIN} stroke={INK} strokeWidth={4} />
        </g>
      ) : (
        <g>
          <path d={mother ? "M 200 380 C 284 380 300 520 318 768 H 82 C 100 520 116 380 200 380 Z" : "M 200 388 C 292 388 312 500 308 768 H 92 C 88 500 108 388 200 388 Z"} fill={robe} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          {father && (
            <g>
              <path d="M 124 400 C 86 470 78 620 84 768 H 158 C 152 600 162 470 178 404 Z M 276 400 C 314 470 322 620 316 768 H 242 C 248 600 238 470 222 404 Z" fill="#1c1a1e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              <path d="M 178 404 C 162 470 152 600 158 768 M 222 404 C 238 470 248 600 242 768" stroke="#e0b84a" strokeWidth={7} fill="none" />
            </g>
          )}
          <g transform={`rotate(${wave * 140} 112 470)`}><path d="M 112 470 Q 86 545 96 616" stroke={father ? "#1c1a1e" : robe} strokeWidth={28} fill="none" strokeLinecap="round" /><circle cx={96} cy={622} r={13} fill={SKIN} stroke={INK} strokeWidth={4} /></g>
          <path d="M 288 470 Q 314 545 304 616" stroke={father ? "#1c1a1e" : robe} strokeWidth={28} fill="none" strokeLinecap="round" /><circle cx={304} cy={622} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
        </g>
      )}
      <g transform={`translate(200 ${hy}) scale(${hs}) translate(-200 0)`}>
        {!mother && <path d="M 180 360 L 180 400 L 220 400 L 220 360 Z" fill={SKIN} stroke={INK} strokeWidth={4} />}
        {/* head: father long and slim, mother heart-shaped, kids round (young Osama keeps his long face) */}
        <path d={father
          ? "M 200 132 C 258 132 286 180 286 248 C 286 318 274 366 250 394 C 236 410 220 416 200 416 C 180 416 164 410 150 394 C 126 366 114 318 114 248 C 114 180 142 132 200 132 Z"
          : mother ? "M 200 150 C 262 150 284 194 282 248 C 280 316 250 382 200 398 C 150 382 120 316 118 248 C 116 194 138 150 200 150 Z"
          : kid ? "M 200 140 C 256 140 284 186 284 250 C 284 316 272 356 250 378 C 236 394 220 400 200 400 C 180 400 164 394 150 378 C 128 356 116 316 116 250 C 116 186 144 140 200 140 Z"
          : "M 200 150 C 266 150 296 194 296 256 C 296 326 262 386 200 390 C 138 386 104 326 104 256 C 104 194 134 150 200 150 Z"}
          fill={SKIN} stroke={INK} strokeWidth={LINE} />
        {father && (
          <g>
            <path d="M 98 226 C 82 148 128 88 200 86 C 272 88 318 148 302 226 L 320 446 L 274 452 C 290 350 284 280 272 222 C 250 208 226 204 200 204 C 174 204 150 208 128 222 C 116 280 110 350 126 452 L 80 446 Z"
              fill={`url(#${id}-red)`} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
            <path d="M 106 184 C 150 158 250 158 294 184" stroke="#141214" strokeWidth={12} fill="none" strokeLinecap="round" />
            <path d="M 108 200 C 150 176 250 176 292 200" stroke="#141214" strokeWidth={10} fill="none" strokeLinecap="round" />
          </g>
        )}
        {mother && (
          <path d="M 86 260 C 70 150 126 98 200 96 C 274 98 330 150 314 260 C 320 330 312 400 292 440 C 262 420 236 412 200 412 C 164 412 138 420 108 440 C 88 400 80 330 86 260 Z M 134 250 C 134 200 162 176 200 176 C 238 176 266 200 266 250 L 266 300 C 260 360 234 386 200 386 C 166 386 140 360 134 300 Z"
            fillRule="evenodd" fill={`url(#${id}-scarf)`} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
        )}
        {kid && (
          <g>
            <path d="M 128 194 C 128 138 162 116 200 116 C 238 116 272 138 272 194 C 250 184 226 182 200 182 C 174 182 150 184 128 194 Z" fill={`url(#${id}-red)`} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          </g>
        )}
        {child && !kid && !girl && (
          <path d="M 116 230 C 108 166 146 136 200 136 C 254 136 292 166 284 230 C 270 196 240 186 200 188 C 160 186 130 196 116 230 Z" fill="#2a1e16" stroke={INK} strokeWidth={5} />
        )}
        {child && girl && (
          <g>
            <path d="M 100 270 C 88 160 136 126 200 126 C 264 126 312 160 300 270 C 292 214 256 184 200 184 C 144 184 108 214 100 270 Z" fill="#2a1c14" stroke={INK} strokeWidth={5} />
            <circle cx={112} cy={292} r={18} fill="#2a1c14" stroke={INK} strokeWidth={4} /><circle cx={288} cy={292} r={18} fill="#2a1c14" stroke={INK} strokeWidth={4} />
          </g>
        )}
        {child && !girl && <g><ellipse cx={kid ? 114 : 104} cy={266} rx={14} ry={22} fill={SKIN} stroke={INK} strokeWidth={5} /><ellipse cx={kid ? 286 : 296} cy={266} rx={14} ry={22} fill={SKIN} stroke={INK} strokeWidth={5} /></g>}
        {/* brows */}
        {mother ? (
          <g stroke="#1a1310" strokeWidth={5} fill="none" strokeLinecap="round"><path d="M 140 238 Q 162 228 184 236" /><path d="M 260 238 Q 238 228 216 236" /></g>
        ) : (
          <g stroke={father ? "#2a2420" : "#1a1310"} strokeWidth={father ? 10 : 8} fill="none" strokeLinecap="round"><path d="M 136 240 L 184 236" /><path d="M 264 240 L 216 236" /></g>
        )}
        {[160, 240].map((x) => open > 2 ? (
          <g key={x}>
            <ellipse cx={x} cy={264} rx={child ? 17 : 14} ry={open * (child ? 0.72 : 0.5)} fill="#f6efe4" stroke={INK} strokeWidth={3} />
            <circle cx={x + px} cy={265} r={Math.min(child ? 8 : 6, open * 0.6)} fill="#22160e" />
            <circle cx={x + px + 2.5} cy={262} r={2} fill="#fff" />
            {mother && <path d={`M ${x - 17} 260 Q ${x} 250 ${x + 17} 258 L ${x + 22} 254`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
          </g>
        ) : <path key={x} d={`M ${x - 15} 265 Q ${x} 270 ${x + 15} 265`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />)}
        {/* nose */}
        <path d={father ? "M 198 268 C 200 292 206 308 208 320 C 202 330 190 330 184 322" : child ? "M 198 276 C 198 290 194 300 190 306 C 196 314 206 314 210 306" : "M 198 272 C 198 292 194 304 190 312 C 196 320 206 320 210 312"} fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
        {father && (
          <g>
            {/* black goatee going grey + moustache */}
            <path d="M 160 352 C 166 392 182 416 200 418 C 218 416 234 392 240 352 C 226 362 212 364 200 362 C 188 364 174 362 160 352 Z" fill="#2e2a28" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M 186 380 q 4 20 2 30 M 210 382 q -2 18 -4 28" stroke="#9a948c" strokeWidth={3} fill="none" />
            <path d="M 166 340 C 180 330 194 332 200 338 C 206 332 220 330 234 340 C 226 348 212 348 200 345 C 188 348 174 348 166 340 Z" fill="#2e2a28" stroke={INK} strokeWidth={3} />
          </g>
        )}
        {m > 0.05 ? <ellipse cx={200} cy={father ? 356 : 346} rx={12} ry={3 + m * 9} fill="#4a1914" stroke={INK} strokeWidth={3} />
          : (smile || child) ? <path d={`M 182 ${father ? 356 : 340} Q 200 ${father ? 366 : 354} 218 ${father ? 356 : 340}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
          : <path d={`M 186 ${father ? 356 : 346} Q 200 ${father ? 359 : 349} 214 ${father ? 356 : 346}`} stroke={mother ? "#a04a40" : INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
        {(child || mother) && <g fill="#e88a7a" opacity={0.25}><ellipse cx={142} cy={312} rx={18} ry={10} /><ellipse cx={258} cy={312} rx={18} ry={10} /></g>}
      </g>
    </svg>
  );
};

// ── US Navy SEAL (minor: new faces and kit) ─────────────────────────────────────────────────────────────────
// Green woodland-style uniform, coyote plate carrier, ranger-green helmet, black ear cups and boots,
// short stubble beards, 4-tube NVGs, suppressed rifle.
export type SealProps = {
  skin?: "light" | "tan" | "brown" | "dark";
  beard?: boolean;
  nvgDown?: boolean;
  laser?: boolean;
  mood?: "neutral" | "stern" | "smile";
  blink?: number;
  talk?: number;
  wave?: number;
  look?: number;
  height?: number;
  id?: string;
};
const SEAL_SKIN = { light: ["#efc9a6", "#d6a682"], tan: ["#d9a679", "#b9845a"], brown: ["#a8714a", "#87583a"], dark: ["#6e4630", "#553423"] } as const;
const MC = { base: "#7c8668", brown: "#4e5a3e", green: "#5e6a4a", light: "#a6a682", dark: "#2e2a22" };
const PC = "#8a7552"; // coyote
const HELM = "#5c6448";

export const Seal: React.FC<SealProps> = ({ skin = "light", beard = true, nvgDown = false, laser = false, mood = "stern", blink = 0, talk = 0, wave = 0, look = 0, height = 800, id = "d" }) => {
  const [sk, sh] = SEAL_SKIN[skin];
  const open = 12 * (1 - Math.min(1, Math.max(0, blink)));
  const m = Math.min(1, Math.max(0, talk));
  const camo = `mc-${id}`;
  const beardColor = skin === "light" ? "#7a5a3a" : skin === "tan" ? "#2e221a" : "#1a1410";
  const brow = mood === "stern" ? 8 : mood === "smile" ? -4 : 0;
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <defs>
        <pattern id={camo} width={120} height={120} patternUnits="userSpaceOnUse">
          <rect width={120} height={120} fill={MC.base} />
          <path d="M 10 20 q 20 -14 40 0 q 10 18 -14 24 q -30 4 -26 -24 Z" fill={MC.brown} />
          <path d="M 70 10 q 26 2 30 22 q -10 16 -30 8 q -14 -14 0 -30 Z" fill={MC.green} />
          <path d="M 40 70 q 24 -6 36 10 q -6 22 -30 18 q -18 -10 -6 -28 Z" fill={MC.green} />
          <path d="M 86 76 q 20 0 24 18 q -14 14 -28 0 Z" fill={MC.light} />
          <path d="M 6 84 q 14 -4 20 8 q -8 14 -20 4 Z" fill={MC.brown} />
          <circle cx={60} cy={44} r={5} fill={MC.dark} /><circle cx={24} cy={56} r={4} fill={MC.dark} /><circle cx={104} cy={50} r={4} fill={MC.dark} />
        </pattern>
      </defs>

      {/* legs + boots */}
      <path d="M 170 640 L 162 752 M 230 640 L 238 752" stroke={`url(#${camo})`} strokeWidth={34} strokeLinecap="round" />
      <path d="M 170 640 L 162 752 M 230 640 L 238 752" stroke={INK} strokeWidth={3} fill="none" opacity={0.35} />
      <path d="M 136 752 h 46 q 6 18 -6 22 h -44 q -10 -10 4 -22 Z M 218 752 h 46 q 14 12 4 22 h -44 q -12 -4 -6 -22 Z" fill="#2a2a2c" stroke={INK} strokeWidth={4} />

      {/* left arm (viewer's right) holding the rifle's foregrip */}
      <path d="M 296 468 Q 318 530 270 586" stroke={`url(#${camo})`} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d="M 296 468 Q 318 530 270 586" stroke={INK} strokeWidth={3} fill="none" opacity={0.35} />

      {/* torso */}
      <path d="M 200 396 C 296 396 316 480 312 566 C 308 640 268 672 200 672 C 132 672 92 640 88 566 C 84 480 104 396 200 396 Z" fill={`url(#${camo})`} stroke={INK} strokeWidth={LINE} />
      {/* plate carrier */}
      <path d="M 128 430 L 272 430 L 280 610 L 120 610 Z" fill={PC} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 140 408 L 156 432 M 260 408 L 244 432" stroke={PC} strokeWidth={18} strokeLinecap="round" />
      {[0, 1, 2].map((i) => <rect key={i} x={136 + i * 44} y={540} width={38} height={60} rx={5} fill="#9a8662" stroke={INK} strokeWidth={4} />)}
      <rect x={150} y={470} width={100} height={46} rx={6} fill="#9a8662" stroke={INK} strokeWidth={4} />
      <rect x={232} y={446} width={30} height={18} rx={3} fill="#2b2f25" stroke={INK} strokeWidth={2} />
      <rect x={140} y={446} width={34} height={20} fill="#3a4030" stroke={INK} strokeWidth={2} />
      {/* rifle: short, black, long suppressor */}
      <g transform="rotate(-24 200 590)">
        <rect x={110} y={576} width={230} height={26} rx={5} fill="#1b1c1e" stroke={INK} strokeWidth={4} />
        <rect x={334} y={578} width={78} height={22} rx={6} fill="#26282b" stroke={INK} strokeWidth={4} />
        <rect x={70} y={570} width={56} height={38} rx={8} fill="#1b1c1e" stroke={INK} strokeWidth={4} />
        <rect x={176} y={600} width={24} height={46} rx={4} fill="#1b1c1e" stroke={INK} strokeWidth={4} transform="rotate(10 188 600)" />
        <rect x={200} y={556} width={60} height={18} rx={4} fill="#2e3033" stroke={INK} strokeWidth={3} />
        {laser && <path d="M 412 586 L 900 586" stroke="#59ff6a" strokeWidth={4} opacity={0.8} />}
      </g>
      <circle cx={268} cy={588} r={14} fill="#1f1f22" stroke={INK} strokeWidth={4} />

      {/* right arm (viewer's left): on the grip, or raised for a hand signal */}
      <g transform={`rotate(${wave * 150} 104 470)`}>
        <path d="M 104 470 Q 84 540 150 600" stroke={`url(#${camo})`} strokeWidth={34} fill="none" strokeLinecap="round" />
        <path d="M 104 470 Q 84 540 150 600" stroke={INK} strokeWidth={3} fill="none" opacity={0.35} />
        <circle cx={152} cy={602} r={15} fill="#1f1f22" stroke={INK} strokeWidth={4} />
      </g>

      {/* neck + head */}
      <path d="M 172 362 L 172 404 L 228 404 L 228 362 Z" fill={sh} stroke={INK} strokeWidth={4} />
      <path d="M 200 140 C 270 140 298 186 298 250 C 298 322 290 366 262 384 C 240 396 220 398 200 398 C 180 398 160 396 138 384 C 110 366 102 322 102 250 C 102 186 130 140 200 140 Z" fill={sk} stroke={INK} strokeWidth={LINE} />
      {/* beard */}
      {beard && (
        <path d="M 106 290 C 110 344 130 384 160 394 C 180 400 220 400 240 394 C 270 384 290 344 294 290 C 280 330 250 348 200 348 C 150 348 120 330 106 290 Z" fill={beardColor} opacity={0.85} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      )}
      
      {/* brows + eyes */}
      <path d={`M 136 ${246 - brow * 0.3} L 184 ${246 + brow}`} stroke="#2a1e16" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M 264 ${246 - brow * 0.3} L 216 ${246 + brow}`} stroke="#2a1e16" strokeWidth={9} fill="none" strokeLinecap="round" />
      {!nvgDown && [160, 240].map((x) => open > 2 ? (
        <g key={x}><ellipse cx={x} cy={270} rx={15} ry={open * 0.7} fill="#fbf6ee" stroke={INK} strokeWidth={3} /><circle cx={x + look * 4} cy={271} r={Math.min(6.5, open * 0.55)} fill="#2a1d14" /></g>
      ) : <path key={x} d={`M ${x - 14} 271 Q ${x} 275 ${x + 14} 271`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />)}
      {/* nose */}
      <path d="M 194 276 C 192 294 182 304 182 314 C 190 324 210 324 218 314 C 218 304 208 294 206 276" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      {/* mouth */}
      {m > 0.05 ? <ellipse cx={200} cy={360 + m * 3} rx={14} ry={3 + m * 10} fill="#4a1914" stroke={INK} strokeWidth={3.5} />
        : <path d={mood === "smile" ? "M 182 356 Q 200 368 218 356" : "M 184 360 Q 200 358 216 360"} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />}

      {/* helmet: tan bump helmet, side rails, ear cups */}
      <path d="M 96 250 C 84 150 136 104 200 102 C 264 104 316 150 304 250 C 300 222 290 206 276 200 L 124 200 C 110 206 100 222 96 250 Z" fill={HELM} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 110 214 L 150 196 M 290 214 L 250 196" stroke="#3e4430" strokeWidth={8} strokeLinecap="round" />
      <rect x={168} y={176} width={64} height={22} rx={5} fill="#2b2b2b" stroke={INK} strokeWidth={3} />
      <rect x={78} y={248} width={40} height={62} rx={14} fill="#2a2c2e" stroke={INK} strokeWidth={4} />
      <rect x={282} y={248} width={40} height={62} rx={14} fill="#2a2c2e" stroke={INK} strokeWidth={4} />
      <path d="M 98 250 Q 200 196 302 250" stroke="#3e4630" strokeWidth={6} fill="none" opacity={0.6} />
      {/* 4-tube night vision: flipped up on the mount, or down over the eyes */}
      {nvgDown ? (
        <g>
          <rect x={132} y={246} width={136} height={34} rx={8} fill="#1b1c1e" stroke={INK} strokeWidth={4} />
          {[146, 178, 222, 254].map((x, i) => (
            <g key={i}><rect x={x - 14} y={252 - (i === 0 || i === 3 ? 0 : 4)} width={28} height={40} rx={9} fill="#26282b" stroke={INK} strokeWidth={3} />
              <circle cx={x} cy={290} r={10} fill="#3a7a3a" stroke={INK} strokeWidth={3} /><circle cx={x - 3} cy={287} r={3} fill="#bfffbf" /></g>
          ))}
        </g>
      ) : (
        <g>
          <rect x={140} y={118} width={120} height={34} rx={8} fill="#1b1c1e" stroke={INK} strokeWidth={4} />
          {[154, 184, 216, 246].map((x, i) => <rect key={i} x={x - 13} y={96} width={26} height={30} rx={8} fill="#26282b" stroke={INK} strokeWidth={3} />)}
          <rect x={184} y={150} width={32} height={30} fill="#2b2b2b" stroke={INK} strokeWidth={3} />
        </g>
      )}
    </svg>
  );
};

// ── White House official in the Situation Room (minor) ──────────────────────────────────────────────────────
export const Official: React.FC<Common & { tone?: number; hair?: "grey" | "brown" | "bald" | "blond"; glasses?: boolean; tie?: string; suit?: string; woman?: boolean }> = ({
  blink = 0, talk = 0, look = 0, tone = 0, hair = "brown", glasses = false, tie = "#5a2a6a", suit = "#3a3e46", woman = false, height = 800,
}) => {
  const SKIN = ["#f2cfae", "#e0b088", "#a87450"][Math.round(tone * 2)], SHADE = "#c6946c";
  const open = 12 * (1 - clamp(blink));
  const m = clamp(talk);
  const HC = { grey: "#c8c4bc", brown: "#4a3222", bald: "#9a948c", blond: "#d8b860" }[hair];
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <path d="M 200 405 C 314 405 346 490 350 600 L 354 800 L 46 800 L 50 600 C 54 490 86 405 200 405 Z" fill={suit} stroke={INK} strokeWidth={LINE} />
      {woman ? (
        <path d="M 160 404 L 200 480 L 240 404 Z" fill="#f2e8e0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      ) : (
        <g>
          <path d="M 164 404 L 200 524 L 236 404 Z" fill="#eef0f2" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 192 412 L 208 412 L 213 500 L 200 520 L 187 500 Z" fill={tie} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        </g>
      )}
      <path d="M 160 404 L 198 530 L 150 470 L 124 430 Z M 240 404 L 202 530 L 250 470 L 276 430 Z" fill="#00000030" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <rect x={252} y={456} width={22} height={8} rx={2} fill="#e8e4d8" stroke={INK} strokeWidth={2} />
      <path d="M 174 360 L 174 408 L 226 408 L 226 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {woman && <path d="M 100 240 C 90 160 140 118 200 118 C 260 118 310 160 300 240 L 312 420 L 88 420 Z" fill={HC} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      <ellipse cx={108} cy={272} rx={14} ry={24} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={292} cy={272} rx={14} ry={24} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d={woman ? "M 200 144 C 258 144 284 188 284 250 C 284 314 262 378 200 392 C 138 378 116 314 116 250 C 116 188 142 144 200 144 Z"
        : "M 200 136 C 264 136 294 180 294 246 C 294 312 284 356 262 380 C 244 398 222 404 200 404 C 178 404 156 398 138 380 C 116 356 106 312 106 246 C 106 180 136 136 200 136 Z"}
        fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {woman ? (
        <path d="M 116 240 C 120 176 160 150 210 152 C 250 156 280 180 284 236 C 260 214 220 196 176 196 C 150 204 126 220 116 240 Z" fill={HC} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      ) : hair !== "bald" ? (
        <path d="M 108 232 C 100 164 144 120 204 122 C 262 124 300 164 292 230 C 284 200 268 182 244 178 C 210 174 186 190 148 186 C 126 192 112 210 108 232 Z" fill={HC} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      ) : (
        <path d="M 108 252 C 104 226 110 206 120 196 L 128 254 Z M 292 252 C 296 226 290 206 280 196 L 272 254 Z" fill={HC} stroke={INK} strokeWidth={3} />
      )}
      <g stroke={hair === "grey" ? "#8a857e" : hair === "blond" ? "#a88a40" : "#3a2a1e"} strokeWidth={woman ? 5 : 8} fill="none" strokeLinecap="round">
        <path d="M 138 244 Q 160 236 184 242" /><path d="M 262 244 Q 240 236 216 242" />
      </g>
      {[162, 238].map((x) => open > 2
        ? <g key={x}><ellipse cx={x} cy={268} rx={13} ry={open * 0.55} fill="#fbf6ee" stroke={INK} strokeWidth={3} /><circle cx={x + look * 4} cy={269} r={Math.min(6, open * 0.5)} fill="#3a4a5a" /></g>
        : <path key={x} d={`M ${x - 13} 269 Q ${x} 273 ${x + 13} 269`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />)}
      {glasses && <g fill="none" stroke={INK} strokeWidth={5}><circle cx={162} cy={268} r={26} /><circle cx={238} cy={268} r={26} /><path d="M 188 266 H 212" /></g>}
      <path d="M 198 276 C 198 294 194 306 190 314 C 196 322 206 322 212 314" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      {m > 0.05 ? <ellipse cx={200} cy={350 + m * 3} rx={13} ry={3 + m * 9} fill="#4a1914" stroke={INK} strokeWidth={3} />
        : <path d="M 182 350 Q 200 354 218 350" stroke={woman ? "#b04a50" : INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
    </svg>
  );
};
