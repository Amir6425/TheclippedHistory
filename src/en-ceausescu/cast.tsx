import React from "react";
import { Almond, Arms, Base, Blush, cl, INK, Legs, LINE, Mood, Mouth, Suit } from "./rig";

// Cast for the English Ceaușescu video (inspired by the Persian V05 cast, not copied).
//   Ceausescu, Elena — the real people keep their faces and likeness; only the clothes are new:
//     Ceausescu "young"  striped work shirt, waxed-canvas apron, flat cap
//               "leader" slate-blue suit, green tie, red party pin
//               "rally"  steel-blue overcoat with a dark-brown karakul collar, grey karakul hat, burgundy tie
//               "trial"  the same overcoat, no hat, camel scarf
//     Elena     "leader" burgundy suit-dress, gold-and-emerald brooch, pearls
//               "rally"  moss-green coat with a silver-fox collar and hat; "trial" the same coat, no hat
//   Dej, Official, Romanian — minor characters: new faces and new clothes.
//   RomaniaFlag — the real 1965–1989 flag (hole = the revolution's flag).

// tight curly fur (karakul / astrakhan): rows of small loops clipped to a shape
const Curls: React.FC<{ id: string; d: string; base: string; hi: string; r?: number }> = ({ id, d, base, hi, r = 7 }) => (
  <g>
    <defs><clipPath id={id}><path d={d} /></clipPath></defs>
    <path d={d} fill={base} />
    <g clipPath={`url(#${id})`} fill="none" stroke={hi} strokeWidth={2.4} strokeLinecap="round" opacity={0.75}>
      {Array.from({ length: 22 }, (_, row) => Array.from({ length: 30 }, (_, c) => {
        const x = c * r * 2.1 + (row % 2) * r, y = row * r * 1.7;
        return <path key={`${row}-${c}`} d={`M ${x - r * 0.7} ${y + r * 0.2} q ${r * 0.7} ${-r * 1.1} ${r * 1.4} 0`} />;
      }))}
    </g>
    <path d={d} fill="none" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
  </g>
);

// long overcoat with a fur collar (worn over a white shirt and tie)
const Overcoat: React.FC<{ coat: string; fur: string; furHi: string; tie: string; id: string; scarf?: string }> = ({ coat, fur, furHi, tie, id, scarf }) => (
  <g>
    {/* coat body, longer than a jacket (down to the knees) */}
    <path d="M 200 396 C 300 396 318 482 314 566 C 312 640 306 690 298 726 L 102 726 C 94 690 88 640 86 566 C 82 482 100 396 200 396 Z" fill={coat} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
    <path d="M 200 520 L 206 726" stroke={INK} strokeWidth={3.5} opacity={0.55} />
    {[560, 620, 680].map((y) => <circle key={y} cx={186} cy={y} r={6} fill="#0c0c0e" stroke="#444" strokeWidth={1.5} />)}
    <path d="M 120 610 L 160 606 M 240 606 L 280 610" stroke={INK} strokeWidth={3} opacity={0.5} />
    {/* shirt and tie in the V */}
    <path d="M 176 404 L 200 486 L 224 404 Z" fill="#f4f4f0" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M 192 414 L 208 414 L 204 428 L 196 428 Z M 196 428 L 204 428 L 210 482 L 200 494 L 190 482 Z" fill={tie} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    {scarf && <path d="M 168 404 Q 200 432 232 404 L 236 420 Q 200 450 164 420 Z M 214 430 L 226 520 L 206 524 L 200 440 Z" fill={scarf} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />}
    {/* wide fur shawl collar and lapels */}
    <Curls id={`${id}-col`} base={fur} hi={furHi} r={6}
      d="M 160 392 C 176 402 186 404 200 404 C 214 404 224 402 240 392 C 262 400 280 410 288 424 L 262 470 L 220 500 L 208 486 L 236 440 L 222 414 C 214 420 206 422 200 422 C 194 422 186 420 178 414 L 164 440 L 192 486 L 180 500 L 138 470 L 112 424 C 120 410 138 400 160 392 Z" />
  </g>
);

// Nicolae Ceaușescu -----------------------------------------------------------------------------------------------
export const Ceausescu: React.FC<Base & { variant?: "young" | "leader" | "rally" | "trial"; mood?: Mood }> = ({ variant = "rally", mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const young = variant === "young", leader = variant === "leader", rally = variant === "rally", trial = variant === "trial";
  const old = rally || trial;
  const SKIN = young ? "#e6b894" : "#ddb092", SHADE = young ? "#c8946c" : "#bd8c6e";
  const HAIR = young ? "#2a2018" : leader ? "#5a524c" : "#e2dfd8";
  const HAIR_HI = young ? "#4a3a2c" : leader ? "#8c847c" : "#ffffff";
  const HAIR_SH = young ? "#1a120c" : leader ? "#3a3430" : "#b6b1a8";
  const BROW = young ? "#2a2018" : leader ? "#3a3230" : "#5a524c";
  const open = (1 - cl(blink)) * (mood === "scared" ? 1.35 : 1);
  const id = `cea-${variant}`;
  const inner = mood === "scared" ? -10 : mood === "stern" ? 7 : 2; // inner end of the brows: down = stern, up = scared
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color={young ? "#4a3e34" : "#1c1c20"} />
      {young ? (
        <g>
          {/* shirt with rolled sleeves under a leather work apron */}
          <path d="M 200 398 C 292 398 312 482 308 566 C 304 640 264 676 200 676 C 136 676 96 640 92 566 C 88 482 108 398 200 398 Z" fill="#c4d0da" stroke={INK} strokeWidth={LINE} />
          {[130, 158, 186, 214, 242, 270].map((x) => <path key={x} d={`M ${x} 410 L ${x + (x - 200) * 0.12} 670`} stroke="#8aa0b4" strokeWidth={4} opacity={0.8} />)}
          <path d="M 176 402 L 200 440 L 224 402" fill="none" stroke={INK} strokeWidth={3.5} />
          <path d="M 140 470 L 260 470 L 272 690 L 128 690 Z" fill="#4a5440" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 150 640 H 250" stroke="#2e3628" strokeWidth={3} strokeDasharray="8 6" />
          <path d="M 150 470 L 170 404 M 250 470 L 230 404" stroke="#2e3628" strokeWidth={8} strokeLinecap="round" />
          <rect x={172} y={536} width={56} height={44} rx={6} fill="#3e4636" stroke="#2e3628" strokeWidth={4} />
          <path d="M 186 536 V 524 M 214 536 V 528" stroke="#8a8a90" strokeWidth={4} strokeLinecap="round" />
          <Arms color="#c4d0da" skin={SKIN} wave={wave} />
        </g>
      ) : leader ? (
        <g>
          <Suit jacket="#2e3a4c" lapel="#26303e" tie="#1e5a44" />
          <Arms color="#2e3a4c" skin={SKIN} wave={wave} cuff="#f4f4f0" />
          <g transform="translate(252 452)"><circle r={9} fill="#c4161c" stroke={INK} strokeWidth={2.5} /><circle r={3.5} fill="#f2c94c" /></g>
        </g>
      ) : (
        <g>
          <Overcoat coat="#2a3442" fur="#3a2c22" furHi="#6e5a48" tie={trial ? "#4a2a2e" : "#5a1e2a"} id={id} scarf={trial ? "#b08a5a" : undefined} />
          <Arms color="#2a3442" skin={SKIN} wave={wave} cuff="#f4f4f0" />
        </g>
      )}

      {/* neck: older = thinner, with folds */}
      <path d="M 174 336 L 172 400 L 228 400 L 226 336 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {old && <path d="M 186 352 Q 190 380 184 398 M 214 352 Q 210 380 216 398" stroke={INK} strokeWidth={2.2} fill="none" opacity={0.4} />}

      <defs>
        <radialGradient id={`${id}-sk`} cx="0.45" cy="0.4" r="0.66"><stop offset="0.5" stopColor={SKIN} /><stop offset="1" stopColor={SHADE} /></radialGradient>
      </defs>
      {/* large ears, set a little low */}
      {[114, 286].map((x, i) => {
        const f = i ? 1 : -1;
        return (
          <g key={x}>
            <path d={`M ${x} 222 C ${x + f * 34} 206 ${x + f * 38} 270 ${x + f * 14} 298 C ${x + f * 6} 304 ${x} 296 ${x} 288 Z`} fill={SKIN} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <path d={`M ${x + f * 9} 232 C ${x + f * 25} 232 ${x + f * 25} 268 ${x + f * 9} 284`} fill="none" stroke={INK} strokeWidth={2.5} opacity={0.5} />
          </g>
        );
      })}
      {/* long oval face: wide at the cheekbones, narrow cheeks, firm squarish chin */}
      <path d="M 200 96 C 256 96 286 138 286 202 C 286 246 282 270 274 296 C 264 330 250 362 232 382 C 222 392 212 396 200 396 C 188 396 178 392 168 382 C 150 362 136 330 126 296 C 118 270 114 246 114 202 C 114 138 144 96 200 96 Z" fill={`url(#${id}-sk)`} stroke={INK} strokeWidth={LINE} />
      {/* hollow cheeks under high cheekbones */}
      <path d="M 134 270 Q 140 306 160 336 M 266 270 Q 260 306 240 336" stroke={SHADE} strokeWidth={5} fill="none" strokeLinecap="round" opacity={young ? 0.35 : 0.8} />
      <path d="M 140 256 Q 156 250 170 256 M 260 256 Q 244 250 230 256" stroke={SHADE} strokeWidth={3} fill="none" opacity={0.5} />

      {/* hair: thick and wavy, combed straight back and up off a high forehead (hidden under the hat at the rally) */}
      {!rally && (
        <g>
          <path d={`M 116 214 C ${young ? 100 : 104} 130 140 ${young ? 62 : 58} 200 ${young ? 58 : 52} C 262 ${young ? 58 : 52} 300 ${young ? 62 : 58} 284 214 L 276 214
            C 274 178 266 152 252 ${young ? 136 : 142} C 238 ${young ? 124 : 130} 220 ${young ? 120 : 128} 200 ${young ? 122 : 130} C 180 ${young ? 120 : 128} 162 ${young ? 124 : 130} 148 ${young ? 136 : 142}
            C 134 152 126 178 124 214 Z`} fill={HAIR} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          {/* the wave on top, swept back */}
          <path d={`M 150 ${young ? 118 : 124} C 170 ${young ? 84 : 86} 220 ${young ? 76 : 76} 262 ${young ? 104 : 108}`} stroke={HAIR_HI} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} />
          <path d={`M 160 ${young ? 102 : 104} C 182 76 226 70 256 88 M 140 140 C 150 112 172 100 196 96`} stroke={HAIR_SH} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
          {trial && <path d="M 252 74 q 18 -10 26 4 M 140 78 q -10 -12 -24 -2" stroke={HAIR} strokeWidth={6} fill="none" strokeLinecap="round" />}
          {young && (
            <g>
              <path d="M 112 150 C 112 96 150 66 206 66 C 262 66 296 92 294 132 L 312 150 Q 290 166 250 160 L 112 160 Z" fill="#5a5048" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
              <path d="M 140 100 Q 200 80 270 104 M 128 128 Q 200 108 284 132" stroke="#3e3630" strokeWidth={3} fill="none" opacity={0.7} />
              <circle cx={206} cy={68} r={6} fill="#3e3630" stroke={INK} strokeWidth={2.5} />
            </g>
          )}
          {/* receding temples */}
          {!young && <path d="M 124 212 C 122 186 128 166 138 152 M 276 212 C 278 186 272 166 262 152" stroke={HAIR_SH} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />}
        </g>
      )}
      {rally && (
        <g>
          {/* hair showing at the temples and the back under the hat */}
          <path d="M 116 216 C 112 186 116 168 124 156 L 136 160 C 130 176 128 196 128 216 Z M 284 216 C 288 186 284 168 276 156 L 264 160 C 270 176 272 196 272 216 Z" fill={HAIR} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          {/* tall black karakul (astrakhan) hat, slightly wider than the head, straight sides and a flat top */}
          <Curls id={`${id}-hat`} base="#5a5c62" hi="#9a9ca4" r={6.5} d="M 112 168 C 110 130 112 92 120 60 C 150 48 250 48 280 60 C 288 92 290 130 288 168 C 250 180 150 180 112 168 Z" />
          <path d="M 120 62 C 150 74 250 74 280 62" stroke="#7a7c84" strokeWidth={3} fill="none" />
          <path d="M 114 166 C 150 178 250 178 286 166" stroke="#000" strokeWidth={6} fill="none" opacity={0.5} />
        </g>
      )}

      {/* forehead lines */}
      {!young && <g stroke={SHADE} strokeWidth={2.6} fill="none" opacity={0.85} strokeLinecap="round">
        {!rally && <path d="M 162 160 Q 200 152 238 160" />}
        <path d="M 156 178 Q 200 170 244 178" /><path d="M 166 194 Q 200 188 234 194" />
      </g>}
      {/* bushy brows, thick at the inner end, low over the eyes */}
      <g strokeLinecap="round" fill="none">
        <path d={`M 136 ${226 + 2} Q 156 ${210} 186 ${214 + inner}`} stroke={BROW} strokeWidth={11} />
        <path d={`M 264 ${226 + 2} Q 244 ${210} 214 ${214 + inner}`} stroke={BROW} strokeWidth={11} />
        <path d={`M 146 ${218} l 6 -4 M 160 ${214} l 6 -3 M 254 ${218} l -6 -4 M 240 ${214} l -6 -3`} stroke={old ? "#8a847c" : HAIR_HI} strokeWidth={2.5} opacity={0.8} />
      </g>
      {/* small deep-set dark eyes with heavy upper lids and bags */}
      <path d="M 140 236 Q 160 226 182 234 M 260 236 Q 240 226 218 234" stroke={SHADE} strokeWidth={6} fill="none" opacity={0.55} strokeLinecap="round" />
      <Almond x={162} y={246} w={30} h={9} droop={2} f={-1} iris="#4a3020" px={look * 3} lid={young ? 0.2 : 0.55} id={`${id}-el`} open={open} />
      <Almond x={238} y={246} w={30} h={9} droop={2} f={1} iris="#4a3020" px={look * 3} lid={young ? 0.2 : 0.55} id={`${id}-er`} open={open} />
      {!young && <path d="M 148 260 Q 162 268 178 260 M 252 260 Q 238 268 222 260 M 132 244 l -9 4 M 268 244 l 9 4 M 130 252 l -8 6 M 270 252 l 8 6" stroke={INK} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round" />}
      {/* long nose, slightly hooked, fleshy tip */}
      <path d="M 194 238 C 193 262 190 284 182 300 C 180 312 192 318 200 316 C 208 318 220 312 218 300 C 210 284 207 262 206 238" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 186 304 q 6 6 11 1 M 203 305 q 5 5 11 -1" stroke={INK} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <path d="M 198 246 L 196 292" stroke="#fff" strokeWidth={3} opacity={0.25} strokeLinecap="round" />
      <Blush y={292} dx={58} o={young ? 0.18 : 0.12} />
      {/* deep lines from the nose to the corners of the mouth */}
      {!young && <path d="M 176 304 Q 160 326 166 352 M 224 304 Q 240 326 234 352" stroke={INK} strokeWidth={2.8} fill="none" opacity={0.5} strokeLinecap="round" />}
      {/* wide thin-lipped mouth, corners turned down */}
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={340} w={22} /> : (
        <g>
          <path d={mood === "smile" ? "M 172 338 Q 200 352 228 338" : mood === "scared" ? "M 176 346 Q 200 334 224 346" : "M 172 344 Q 200 336 228 344"} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
          <path d="M 184 352 Q 200 356 216 352" stroke="#a8645a" strokeWidth={3.4} fill="none" opacity={0.6} strokeLinecap="round" />
        </g>
      )}
      {/* firm chin with a soft cleft */}
      <path d="M 186 376 Q 200 384 214 376 M 200 372 v 8" stroke={INK} strokeWidth={2.3} fill="none" opacity={0.4} strokeLinecap="round" />
    </svg>
  );
};

// Elena Ceaușescu -----------------------------------------------------------------------------------------------
export const Elena: React.FC<Base & { variant?: "leader" | "rally" | "trial"; mood?: Mood }> = ({ variant = "rally", mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const rally = variant === "rally", leader = variant === "leader";
  const SKIN = "#ecc4a2", SHADE = "#cf9e7e";
  const HAIR = "#3e2a20", HAIR_HI = "#6e5244";
  const open = (1 - cl(blink)) * (mood === "scared" ? 1.3 : 1);
  const id = `ele-${variant}`;
  const lift = mood === "scared" ? -6 : 0;
  // big rounded waves of the bouffant, drawn as a scalloped outline
  const bump = (cx: number, cy: number, r: number) => `M ${cx - r} ${cy} a ${r} ${r} 0 0 1 ${r * 2} 0`;
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color={leader ? "#d8b89a" : "#2a1e18"} shoe="#1a120e" slim />
      {leader ? (
        <g>
          {/* dark suit-dress, fitted at the waist, flared skirt; pearl necklace and a gold brooch */}
          <path d="M 200 398 C 290 398 304 470 296 540 C 292 566 284 580 282 590 C 300 640 306 690 300 726 L 100 726 C 94 690 100 640 118 590 C 116 580 108 566 104 540 C 96 470 110 398 200 398 Z" fill="#5a2434" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 120 588 Q 200 602 280 588" stroke={INK} strokeWidth={3.5} fill="none" opacity={0.55} />
          <path d="M 168 402 Q 200 446 232 402" fill={SKIN} stroke={INK} strokeWidth={3.5} />
          {Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (0.12 + i * 0.076); return <circle key={i} cx={200 - Math.cos(a) * 30} cy={404 + Math.sin(a) * 30} r={4.5} fill="#f6f2ea" stroke="#9a948a" strokeWidth={1.2} />; })}
          <g transform="translate(250 476)"><path d="M 0 -13 L 12 0 L 0 13 L -12 0 Z" fill="#d4af37" stroke={INK} strokeWidth={2.5} /><circle r={5} fill="#1f8a5a" /></g>
          <Arms color="#5a2434" skin={SKIN} wave={wave} slim />
        </g>
      ) : (
        <g>
          {/* dark-brown wool coat, fitted then flared, with a wide brown fur collar */}
          <path d="M 200 396 C 292 396 308 470 300 540 C 296 570 290 586 288 596 C 304 646 310 694 302 728 L 98 728 C 90 694 96 646 112 596 C 110 586 104 570 100 540 C 92 470 108 396 200 396 Z" fill="#3e4a3a" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 116 592 Q 200 608 284 592" stroke="#283024" strokeWidth={8} fill="none" />
          <path d="M 200 480 L 204 728" stroke={INK} strokeWidth={3.5} opacity={0.5} />
          {[520, 640, 690].map((y) => <circle key={y} cx={214} cy={y} r={6} fill="#c9b37a" stroke={INK} strokeWidth={1.5} />)}
          <Curls id={`${id}-col`} base="#a8a39a" hi="#e6e2da" r={6}
            d="M 146 390 C 172 404 228 404 254 390 C 282 400 300 416 302 436 L 252 494 L 210 476 L 190 476 L 148 494 L 98 436 C 100 416 118 400 146 390 Z" />
          <Arms color="#3e4a3a" skin={SKIN} wave={wave} slim />
        </g>
      )}
      <path d="M 178 344 L 176 400 L 224 400 L 222 344 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <defs>
        <radialGradient id={`${id}-sk`} cx="0.45" cy="0.42" r="0.66"><stop offset="0.55" stopColor={SKIN} /><stop offset="1" stopColor={SHADE} /></radialGradient>
      </defs>
      {/* hair at the back of the head, behind the face */}
      {!rally && <path d="M 92 250 C 70 170 110 86 200 80 C 290 86 330 170 308 250 Z" fill={HAIR} stroke={INK} strokeWidth={4.5} />}
      {[114, 286].map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy={264} rx={13} ry={21} fill={SKIN} stroke={INK} strokeWidth={4} transform={`rotate(${i ? 8 : -8} ${x} 264)`} />
          <circle cx={x + (i ? 4 : -4)} cy={290} r={7} fill="#f2ece0" stroke="#8a8478" strokeWidth={2} />
        </g>
      ))}
      {/* broad face, full cheeks, soft jowls and a double chin */}
      <path d="M 200 112 C 258 112 290 152 292 214 C 294 264 288 300 276 330 C 262 362 238 386 200 388 C 162 386 138 362 124 330 C 112 300 106 264 108 214 C 110 152 142 112 200 112 Z" fill={`url(#${id}-sk)`} stroke={INK} strokeWidth={LINE} />
      <path d="M 156 376 Q 200 402 244 376" stroke={INK} strokeWidth={2.8} fill="none" opacity={0.35} strokeLinecap="round" />
      <path d="M 134 306 Q 146 340 170 354 M 266 306 Q 254 340 230 354" stroke={SHADE} strokeWidth={4} fill="none" opacity={0.45} strokeLinecap="round" />
      {/* the bouffant: full, rounded waves high on the head and over the temples, side parting */}
      {!rally ? (
        <g>
          <path d="M 104 232 C 92 196 96 150 120 120 C 140 92 170 76 200 74 C 236 74 268 88 288 116 C 308 146 312 196 296 232 C 292 206 284 184 270 168 C 258 158 246 154 232 154 C 220 136 194 128 170 138 C 150 146 130 160 120 182 C 112 198 106 214 104 232 Z" fill={HAIR} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          <g fill="none" stroke={HAIR_HI} strokeWidth={4} strokeLinecap="round" opacity={0.9}>
            <path d={bump(132, 120, 16)} /><path d={bump(166, 96, 18)} /><path d={bump(206, 88, 18)} /><path d={bump(246, 98, 18)} /><path d={bump(276, 128, 16)} />
            <path d={bump(112, 172, 12)} /><path d={bump(290, 176, 12)} />
          </g>
          {/* the side-swept front wave */}
          <path d="M 232 154 C 216 132 186 126 164 142 C 150 152 140 168 136 186 C 150 168 172 154 200 152 C 214 152 226 154 232 154 Z" fill="#4e3628" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M 236 156 C 246 134 262 120 280 118" stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} />
        </g>
      ) : (
        <g>
          <path d="M 104 240 C 96 214 100 190 112 174 L 130 180 C 122 198 120 218 122 238 Z M 296 240 C 304 214 300 190 288 174 L 270 180 C 278 198 280 218 278 238 Z" fill={HAIR} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          {/* round, high brown fur hat */}
          <Curls id={`${id}-hat`} base="#a8a39a" hi="#e6e2da" r={6.5} d="M 102 176 C 92 120 128 64 200 60 C 272 64 308 120 298 176 C 256 190 144 190 102 176 Z" />
          <path d="M 104 174 C 146 188 254 188 296 174" stroke="#000" strokeWidth={6} fill="none" opacity={0.35} />
        </g>
      )}
      {/* thin, high-arched pencilled brows */}
      <g stroke="#3a2620" strokeWidth={4.5} strokeLinecap="round" fill="none">
        <path d={`M 140 ${228 + lift * 0.3} Q 160 ${208 + lift} 186 ${220 + (mood === "stern" ? 3 : 0)}`} />
        <path d={`M 260 ${228 + lift * 0.3} Q 240 ${208 + lift} 214 ${220 + (mood === "stern" ? 3 : 0)}`} />
      </g>
      {/* small dark eyes with heavy lids, a touch of eyeliner and lashes */}
      <Almond x={164} y={246} w={28} h={8.5} droop={1} f={-1} iris="#3a2418" px={look * 3} lid={0.4} id={`${id}-el`} open={open} />
      <Almond x={236} y={246} w={28} h={8.5} droop={1} f={1} iris="#3a2418" px={look * 3} lid={0.4} id={`${id}-er`} open={open} />
      <path d="M 148 242 l -6 -4 M 252 242 l 6 -4 M 151 238 l -4 -5 M 249 238 l 4 -5" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <path d="M 152 258 Q 164 263 176 258 M 248 258 Q 236 263 224 258" stroke={INK} strokeWidth={1.8} fill="none" opacity={0.35} strokeLinecap="round" />
      {/* long, prominent nose with a rounded tip */}
      <path d="M 196 242 C 195 268 191 288 183 302 C 182 314 194 318 200 316 C 206 318 218 314 217 302 C 209 288 205 268 204 242" fill={SKIN} stroke={INK} strokeWidth={3.8} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 188 307 q 5 4 9 1 M 203 308 q 5 3 9 -1" stroke={INK} strokeWidth={2.3} fill="none" strokeLinecap="round" />
      <Blush y={292} dx={58} o={0.28} />
      {/* thin lips with red lipstick, pressed together */}
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={340} w={16} /> : (
        <g>
          <path d={mood === "scared" ? "M 180 344 Q 200 334 220 344 Q 200 352 180 344 Z" : "M 180 342 Q 190 336 200 339 Q 210 336 220 342 Q 200 352 180 342 Z"} fill="#b8424a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M 182 342 Q 200 345 218 342" stroke="#7a2228" strokeWidth={2} fill="none" />
        </g>
      )}
    </svg>
  );
};

// the 1965–1989 flag: blue-yellow-red with the socialist coat of arms (or the hole cut out of it in Dec 1989)
export const RomaniaFlag: React.FC<{ w: number; t?: number; hole?: boolean; pole?: boolean }> = ({ w, t = 0, hole, pole = true }) => {
  const h = w * (2 / 3);
  const wv = (x: number) => Math.sin(x / w * 5 + t * 4) * h * 0.04 * (x / w);
  const band = (a: number, b: number) => {
    const xa = w * a, xb = w * b;
    return `M ${xa} ${wv(xa)} L ${xb} ${wv(xb)} L ${xb} ${h + wv(xb)} L ${xa} ${h + wv(xa)} Z`;
  };
  const cx = w / 2, cy = h / 2 + wv(cx), r = h * 0.2;
  return (
    <svg viewBox={`${pole ? -16 : -4} -10 ${w + (pole ? 24 : 12)} ${h + (pole ? 500 : 24)}`} width={w + (pole ? 24 : 12)} height={h + (pole ? 500 : 24)} style={{ overflow: "visible" }}>
      {pole && <rect x={-12} y={-8} width={10} height={h + 490} rx={4} fill="#6b5a44" stroke={INK} strokeWidth={3} />}
      <path d={band(0, 1 / 3)} fill="#0b3c9e" /><path d={band(1 / 3, 2 / 3)} fill="#f7d116" /><path d={band(2 / 3, 1)} fill="#ce1126" />
      {hole ? <circle cx={cx} cy={cy} r={r} fill="#f4efe4" stroke={INK} strokeWidth={3} /> : (
        <g transform={`translate(${cx} ${cy})`}>
          {/* wreath of wheat, a forested mountain, the rising sun, an oil derrick, the red star */}
          <ellipse rx={r * 0.95} ry={r * 1.05} fill="none" stroke="#d9a520" strokeWidth={r * 0.22} />
          <path d={`M ${-r * 0.7} ${r * 0.4} L ${-r * 0.2} ${-r * 0.3} L ${r * 0.1} ${r * 0.1} L ${r * 0.4} ${-r * 0.2} L ${r * 0.7} ${r * 0.4} Z`} fill="#2a6a3a" />
          <circle cx={0} cy={-r * 0.35} r={r * 0.22} fill="#f7a516" />
          <path d={`M ${r * 0.25} ${r * 0.4} L ${r * 0.35} ${-r * 0.4} L ${r * 0.45} ${r * 0.4}`} stroke="#222" strokeWidth={2} fill="none" />
          <path d={`M 0 ${-r * 1.18} l ${r * 0.08} ${r * 0.16} l ${r * 0.17} 0 l ${-r * 0.13} ${r * 0.1} l ${r * 0.05} ${r * 0.17} l ${-r * 0.17} ${-r * 0.1} l ${-r * 0.17} ${r * 0.1} l ${r * 0.05} ${-r * 0.17} l ${-r * 0.13} ${-r * 0.1} l ${r * 0.17} 0 Z`} fill="#ce1126" stroke={INK} strokeWidth={1} />
          <path d={`M ${-r * 0.5} ${r * 0.85} H ${r * 0.5}`} stroke="#0b3c9e" strokeWidth={r * 0.14} />
        </g>
      )}
      <path d={`M 0 ${wv(0)} L ${w} ${wv(w)} L ${w} ${h + wv(w)} L 0 ${h + wv(0)} Z`} fill="none" stroke={INK} strokeWidth={4} />
    </svg>
  );
};

// ── minor characters: new faces, new clothes ─────────────────────────────────────────────────────────────────────
// face shapes for the minor cast (each a 400x800-rig head outline); picked by seed so a crowd isn't all one face
const FACES = [
  // square, wide jaw
  "M 200 110 C 258 110 290 146 290 206 C 290 262 286 300 270 330 C 252 362 230 378 200 378 C 170 378 148 362 130 330 C 114 300 110 262 110 206 C 110 146 142 110 200 110 Z",
  // long, narrow
  "M 200 100 C 252 100 280 140 280 204 C 280 262 272 310 252 344 C 236 370 220 384 200 384 C 180 384 164 370 148 344 C 128 310 120 262 120 204 C 120 140 148 100 200 100 Z",
  // round, full cheeks
  "M 200 116 C 266 116 298 158 296 220 C 294 280 276 326 248 352 C 232 366 218 372 200 372 C 182 372 168 366 152 352 C 124 326 106 280 104 220 C 102 158 134 116 200 116 Z",
  // heart-shaped, pointed chin
  "M 200 108 C 262 108 294 148 292 210 C 290 258 276 298 252 332 C 236 356 220 380 200 384 C 180 380 164 356 148 332 C 124 298 110 258 108 210 C 106 148 138 108 200 108 Z",
];
// a nose per seed: button, straight, broad, aquiline
const NoseFor: React.FC<{ k: number; skin: string }> = ({ k, skin }) => {
  const d = [
    "M 196 250 C 194 268 188 280 186 290 C 190 300 210 300 214 290 C 212 280 206 268 204 250",
    "M 196 236 C 196 262 194 282 186 296 C 192 304 208 304 214 296 C 206 282 204 262 204 236",
    "M 194 244 C 192 266 182 282 178 292 C 186 306 214 306 222 292 C 218 282 208 266 206 244",
    "M 198 234 C 204 254 210 276 212 290 C 206 302 190 302 186 294 C 190 282 194 262 194 236",
  ][k % 4];
  return <path d={d} fill={skin} stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />;
};

// a party official of 1989 on the balcony / in the background: felt hat (or bare head), belted overcoat, own face
export const Official: React.FC<Base & { tone?: number; glasses?: boolean; hat?: boolean; seed?: number }> = ({ tone = 0, glasses, hat = true, seed = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#e8bf9c", "#d8aa86", "#c69470"][Math.round(cl(tone) * 2)], SHADE = "#b08060";
  const open = 1 - cl(blink);
  const id = `eoff-${seed}`;
  const coat = ["#3e4638", "#2c3446", "#5a4a3c"][seed % 3];
  const face = FACES[(seed + 1) % 4];
  const hair = ["#6a645c", "#2e2620", "#b0aaa2"][seed % 3];
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#26262c" />
      <Overcoat coat={coat} fur={coat} furHi="#ffffff00" tie={["#5a2a2a", "#2a3a5a", "#3a4a2a"][seed % 3]} id={id} />
      <rect x={92} y={560} width={216} height={20} fill="#00000033" stroke={INK} strokeWidth={3} />
      <Arms color={coat} skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <path d="M 172 330 L 170 400 L 230 400 L 228 330 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {[110, 290].map((x, i) => <ellipse key={x} cx={x} cy={250} rx={14} ry={22} fill={SKIN} stroke={INK} strokeWidth={4.5} transform={`rotate(${i ? 8 : -8} ${x} 250)`} />)}
      <path d={face} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* side-parted hair */}
      <path d="M 114 208 C 106 144 146 102 204 102 C 258 102 296 142 286 208 C 278 170 256 150 226 146 C 196 160 150 164 128 176 C 120 186 116 196 114 208 Z" fill={hair} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 226 146 C 212 128 196 118 176 114" stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} />
      {hat && (
        <g>
          {/* grey felt hat with a band (not karakul) */}
          <path d="M 96 176 Q 200 150 304 176 Q 300 192 200 190 Q 100 192 96 176 Z" fill="#4a4c52" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          <path d="M 126 172 C 124 128 140 96 200 92 C 260 96 276 128 274 172 Q 200 160 126 172 Z" fill="#55575e" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          <path d="M 170 100 Q 200 118 230 100" stroke={INK} strokeWidth={3} fill="none" opacity={0.5} />
          <path d="M 128 156 Q 200 144 272 156 L 273 170 Q 200 158 127 170 Z" fill="#26262a" />
        </g>
      )}
      <g stroke="#3a3230" strokeWidth={8} strokeLinecap="round" fill="none"><path d="M 138 226 Q 160 216 186 224" /><path d="M 262 226 Q 240 216 214 224" /></g>
      <Almond x={162} y={244} w={28} h={9} f={-1} iris={["#4a3a2c", "#5a6a7a", "#3a2a1c"][seed % 3]} px={look * 3} lid={0.35} id={`${id}-el`} open={open} />
      <Almond x={238} y={244} w={28} h={9} f={1} iris={["#4a3a2c", "#5a6a7a", "#3a2a1c"][seed % 3]} px={look * 3} lid={0.35} id={`${id}-er`} open={open} />
      {glasses && <g fill="none" stroke="#3a2a1a" strokeWidth={4}><circle cx={162} cy={244} r={24} /><circle cx={238} cy={244} r={24} /><path d="M 186 242 Q 200 234 214 242" /></g>}
      <NoseFor k={seed + 1} skin={SKIN} />
      {seed % 3 !== 1 && <path d="M 168 314 Q 184 304 200 310 Q 216 304 232 314 Q 216 322 200 318 Q 184 322 168 314 Z" fill={hair} stroke={INK} strokeWidth={2.5} />}
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={330} w={16} /> : <path d="M 182 332 Q 200 336 218 332" stroke={INK} strokeWidth={3.6} fill="none" strokeLinecap="round" />}
    </svg>
  );
};

// ordinary Romanians of the 1980s and soldiers of 1989 (crowds, queues, the trial guards). New faces and clothes.
//   kind "man" / "woman" / "soldier"; seed varies face, colours and hat; back = seen from behind; rifle raises the AKM.
export const Romanian: React.FC<Base & { kind?: "man" | "woman" | "soldier"; seed?: number; mood?: Mood; back?: boolean; fist?: number; candle?: boolean; helmet?: boolean; rifle?: number }> = ({ kind = "man", seed = 0, mood = "neutral", back, fist = 0, candle, helmet, rifle = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const woman = kind === "woman", soldier = kind === "soldier";
  const SKIN = ["#eac6a6", "#d8aa84", "#c89a74", "#e2b48e"][seed % 4], SHADE = "#b4826a";
  const coat = soldier ? "#6a6644" : woman ? ["#2e5a5a", "#7a3a4a", "#5a5a6e", "#8a6a3a", "#3a4a2e"][seed % 5] : ["#3e3a46", "#5a4636", "#2e4048", "#4a4a3a", "#6a3e32"][seed % 5];
  const hair = ["#4a3424", "#1a1410", "#7a6a56", "#a49a8e"][seed % 4];
  const hatKind = soldier ? (helmet ? "helmet" : "cap") : woman ? (seed % 3 === 2 ? "fur" : "scarf") : ["ushanka", "cap", "beanie", "none", "ushanka"][seed % 5];
  const scarfC = ["#c8a23a", "#4a6a8a", "#9a3a3a", "#8a8a8a", "#3a7a5a"][seed % 5];
  const open = (1 - cl(blink)) * (mood === "scared" ? 1.3 : 1);
  const id = `ero-${kind}-${seed}-${back ? "b" : "f"}`;
  const head = FACES[seed % 4];
  const Hat = () => hatKind === "ushanka" ? (
    <g>
      <Curls id={`${id}-ush`} base={seed % 2 ? "#6a5a48" : "#3a3430"} hi={seed % 2 ? "#a08a70" : "#6a625a"} r={7} d="M 104 196 C 98 140 128 90 200 88 C 272 90 302 140 296 196 C 270 176 240 170 200 170 C 160 170 130 176 104 196 Z" />
      <path d="M 104 196 C 96 230 98 268 112 290 L 128 280 C 120 256 120 222 126 200 Z M 296 196 C 304 230 302 268 288 290 L 272 280 C 280 256 280 222 274 200 Z" fill={seed % 2 ? "#6a5a48" : "#3a3430"} stroke={INK} strokeWidth={4} />
      <path d="M 120 176 Q 200 156 280 176" stroke="#4a4038" strokeWidth={10} fill="none" />
    </g>
  ) : hatKind === "cap" ? (
    soldier ? (
      <g>
        {/* side cap (garrison cap) with a red-yellow-blue roundel */}
        <path d="M 116 176 L 128 128 Q 200 112 272 128 L 284 176 Q 200 166 116 176 Z" fill="#5e5a3a" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
        <path d="M 128 128 Q 200 150 272 128" stroke={INK} strokeWidth={3} fill="none" opacity={0.6} />
        <circle cx={160} cy={156} r={9} fill="#ce1126" stroke={INK} strokeWidth={2} /><circle cx={160} cy={156} r={5.5} fill="#f7d116" /><circle cx={160} cy={156} r={2.5} fill="#0b3c9e" />
      </g>
    ) : (
      <path d="M 108 182 C 108 128 150 106 206 106 C 264 106 296 134 296 168 L 304 186 Q 210 202 108 186 Z" fill={["#6a6a62", "#4a3e32", "#2e3440"][seed % 3]} stroke={INK} strokeWidth={4.5} />
    )
  ) : hatKind === "helmet" ? (
    <g>
      <path d="M 98 204 C 94 128 140 88 200 88 C 260 88 306 128 302 204 L 288 208 Q 200 192 112 208 Z" fill="#5a5c3e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 130 150 Q 200 130 270 150" stroke="#46482e" strokeWidth={4} fill="none" />
    </g>
  ) : hatKind === "beanie" ? (
    <g>
      <path d="M 112 190 C 104 128 146 92 200 92 C 254 92 296 128 288 190 Z" fill={scarfC} stroke={INK} strokeWidth={4.5} />
      <rect x={108} y={170} width={184} height={28} rx={10} fill={scarfC} stroke={INK} strokeWidth={4} />
      {[130, 160, 190, 220, 250, 276].map((x) => <path key={x} d={`M ${x} 172 V 196`} stroke="#000" strokeWidth={2} opacity={0.2} />)}
      <circle cx={200} cy={86} r={16} fill={scarfC} stroke={INK} strokeWidth={3.5} />
    </g>
  ) : hatKind === "fur" ? (
    <Curls id={`${id}-fh`} base="#3a3430" hi="#6a625a" r={7} d="M 108 186 C 100 140 130 92 200 90 C 270 92 300 140 292 186 C 260 172 140 172 108 186 Z" />
  ) : hatKind === "scarf" ? (
    <g>
      <path d="M 200 92 C 120 92 96 160 104 240 C 108 300 124 340 140 360 L 160 352 C 140 300 134 240 140 196 C 150 150 176 136 200 136 C 224 136 250 150 260 196 C 266 240 260 300 240 352 L 260 360 C 276 340 292 300 296 240 C 304 160 280 92 200 92 Z" fill={scarfC} stroke={INK} strokeWidth={5} />
      {/* small flower print on the headscarf */}
      {[[150, 130], [200, 112], [250, 130], [124, 210], [276, 210], [130, 290], [270, 290]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#fff" opacity={0.55} />)}
      <path d="M 196 372 L 176 410 L 210 404 Z" fill={scarfC} stroke={INK} strokeWidth={3.5} />
    </g>
  ) : null;
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color={soldier ? "#545034" : "#2a2a32"} shoe={soldier ? "#141410" : "#1a1612"} />
      {/* coat (to the knees) */}
      <path d="M 200 396 C 296 396 314 482 310 566 C 308 640 302 690 294 722 L 106 722 C 98 690 92 640 90 566 C 86 482 104 396 200 396 Z" fill={coat} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      {!back && <path d="M 200 410 L 204 722" stroke={INK} strokeWidth={3.5} opacity={0.5} />}
      {!back && !soldier && <g><path d="M 120 600 L 164 596 M 236 596 L 280 600" stroke={INK} strokeWidth={3} opacity={0.5} />{[520, 580, 640].map((y) => <rect key={y} x={208} y={y - 6} width={12} height={12} rx={3} fill="#1a1a1a" />)}</g>}
      {soldier && <g><rect x={92} y={556} width={216} height={22} fill="#2e2418" stroke={INK} strokeWidth={3.5} /><rect x={188} y={554} width={24} height={26} fill="#b8a050" stroke={INK} strokeWidth={3} /></g>}
      {soldier && !back && <g fill="#5a5638" stroke={INK} strokeWidth={3}><rect x={118} y={462} width={54} height={40} rx={4} /><rect x={228} y={462} width={54} height={40} rx={4} /></g>}
      {soldier && <path d="M 106 404 L 142 404 M 258 404 L 294 404" stroke="#2a3a6a" strokeWidth={8} />}
      {/* knitted scarf with stripes */}
      {!soldier && !back && <g><path d="M 160 396 Q 200 424 240 396 L 244 414 Q 200 444 156 414 Z M 214 424 L 224 500 L 206 502 L 200 432 Z" fill={scarfC} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" /><path d="M 206 470 L 222 468 M 204 486 L 223 484" stroke="#fff" strokeWidth={3} opacity={0.5} /></g>}
      {soldier && !back && <path d="M 166 398 L 200 440 L 234 398 Z" fill="#5a5638" stroke={INK} strokeWidth={3.5} />}
      {soldier && (rifle > 0.5 ? (
        <g transform="translate(250 470)"><path d="M -60 10 L 150 -4 L 152 6 L -40 22 L -70 40 Z" fill="#2a2420" stroke={INK} strokeWidth={4} /><path d="M 20 12 L 30 52 L 44 50 L 38 10 Z" fill="#2a2420" stroke={INK} strokeWidth={3} /><path d="M -60 12 L -92 30 L -84 46 L -50 30 Z" fill="#8a5a32" stroke={INK} strokeWidth={3} /></g>
      ) : (
        <g transform="rotate(-18 300 480)"><rect x={290} y={400} width={14} height={220} fill="#2a2420" stroke={INK} strokeWidth={3} /><rect x={286} y={560} width={22} height={70} rx={4} fill="#8a5a32" stroke={INK} strokeWidth={3} /></g>
      ))}
      <Arms color={coat} skin={SKIN} wave={wave} />
      {fist > 0 && <g transform={`rotate(${-150 * fist} 296 470)`}><path d="M 296 470 Q 320 540 310 612" stroke={coat} strokeWidth={26} fill="none" strokeLinecap="round" /><circle cx={310} cy={622} r={16} fill={SKIN} stroke={INK} strokeWidth={4} /></g>}
      {candle && <g><rect x={300} y={560} width={14} height={60} fill="#f4ecd8" stroke={INK} strokeWidth={2.5} /><path d="M 307 556 Q 296 536 307 516 Q 318 536 307 556 Z" fill="#ffcc4a" /><circle cx={307} cy={540} r={34} fill="#ffcc4a" opacity={0.25} /></g>}
      <path d="M 172 330 L 170 400 L 230 400 L 228 330 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {[110, 290].map((x, i) => <ellipse key={x} cx={x} cy={248} rx={14} ry={22} fill={SKIN} stroke={INK} strokeWidth={4.5} transform={`rotate(${i ? 8 : -8} ${x} 248)`} />)}
      {back ? (
        <g>
          <path d={head} fill={hair} stroke={INK} strokeWidth={LINE} />
          <path d="M 150 330 Q 200 350 250 330 L 246 360 Q 200 380 154 360 Z" fill={SKIN} opacity={0.9} />
          {!soldier && <path d="M 150 392 Q 200 420 250 392 L 252 410 Q 200 438 148 410 Z" fill={scarfC} stroke={INK} strokeWidth={3.5} />}
          <Hat />
        </g>
      ) : (
        <g>
          <path d={head} fill={SKIN} stroke={INK} strokeWidth={LINE} />
          {hatKind !== "scarf" && <path d={woman ? "M 112 214 C 104 146 146 104 200 104 C 254 104 296 146 288 214 C 276 170 252 150 200 150 C 148 150 124 170 112 214 Z" : "M 116 200 C 112 146 150 108 200 108 C 250 108 288 146 284 200 C 262 168 236 158 200 160 C 164 158 138 168 116 200 Z"} fill={hair} stroke={INK} strokeWidth={4} />}
          <Hat />
          <g stroke={woman ? hair : "#2a2018"} strokeWidth={woman ? 4.5 : 8} strokeLinecap="round" fill="none">
            <path d={mood === "scared" ? "M 140 228 Q 160 212 184 218" : "M 138 222 Q 160 216 186 224"} /><path d={mood === "scared" ? "M 260 228 Q 240 212 216 218" : "M 262 222 Q 240 216 214 224"} />
          </g>
          <Almond x={162} y={244} w={26} h={10} f={-1} iris={["#4a3a2c", "#4a6a5a", "#3a2a1c", "#5a6a7a"][seed % 4]} px={look * 3} lid={0.2} id={`${id}-el`} open={open} />
          <Almond x={238} y={244} w={26} h={10} f={1} iris={["#4a3a2c", "#4a6a5a", "#3a2a1c", "#5a6a7a"][seed % 4]} px={look * 3} lid={0.2} id={`${id}-er`} open={open} />
          <NoseFor k={seed} skin={SKIN} />
          {woman ? <Blush y={302} dx={56} o={0.28} /> : <Blush y={300} dx={60} o={0.12} />}
          {!woman && !soldier && seed % 3 === 0 && <path d="M 164 314 Q 200 300 236 314 L 232 322 Q 200 312 168 322 Z" fill={hair} stroke={INK} strokeWidth={2.5} />}
          {soldier && <path d="M 150 300 Q 160 350 200 360 Q 240 350 250 300" stroke="#00000022" strokeWidth={14} fill="none" />}
          <Mouth m={cl(talk)} y={330} w={16} mood={mood === "scared" ? "scared" : mood === "smile" ? "smile" : "neutral"} lip={woman ? "#b8484a" : "#b46a5a"} />
        </g>
      )}
    </svg>
  );
};

// the party leader before him (1947–1965), here a minor character with a new face: broad, balding, round glasses,
// grey moustache; brown three-piece suit, or prison stripes (grey-blue, vertical) in the 1930s cell
export const Dej: React.FC<Base & { mood?: Mood; prison?: boolean }> = ({ mood = "neutral", prison, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e0b08c", SHADE = "#bc8a6a";
  const open = 1 - cl(blink);
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color={prison ? "#5a6470" : "#3e3026"} />
      {prison ? <g><path d="M 200 396 C 300 396 320 482 314 566 C 310 640 268 678 200 678 C 132 678 90 640 86 566 C 80 482 100 396 200 396 Z" fill="#7a8694" stroke={INK} strokeWidth={LINE} />{[120, 160, 200, 240, 280].map((x) => <path key={x} d={`M ${x} 404 V 672`} stroke="#4e5864" strokeWidth={12} opacity={0.7} />)}</g>
        : <g><Suit jacket="#4a3a2c" lapel="#3e3024" tie="#2a4a3a" broad /><path d="M 168 450 L 232 450 L 228 540 L 172 540 Z" fill="#5a4836" stroke={INK} strokeWidth={3} opacity={0.9} /><path d="M 230 480 q 20 10 12 30" stroke="#d4af37" strokeWidth={3} fill="none" /></g>}
      <Arms color={prison ? "#7a8694" : "#4a3a2c"} skin={SKIN} wave={wave} cuff={prison ? undefined : "#f4f4f0"} />
      <path d="M 166 330 L 164 400 L 236 400 L 234 330 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {[100, 300].map((x, i) => <ellipse key={x} cx={x} cy={250} rx={15} ry={23} fill={SKIN} stroke={INK} strokeWidth={4.5} transform={`rotate(${i ? 8 : -8} ${x} 250)`} />)}
      <path d={FACES[2]} fill={SKIN} stroke={INK} strokeWidth={LINE} transform="translate(200 244) scale(1.04 1) translate(-200 -244)" />
      {/* balding: a fringe of grey-brown hair at the sides, a few strands on top */}
      <path d="M 106 236 C 98 196 106 160 128 140 L 142 152 C 126 176 120 204 122 236 Z M 294 236 C 302 196 294 160 272 140 L 258 152 C 274 176 280 204 278 236 Z" fill="#6a5e52" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 170 124 Q 200 112 232 122 M 176 136 Q 204 126 228 134" stroke="#6a5e52" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M 150 170 Q 200 160 250 170" stroke={SHADE} strokeWidth={2.5} fill="none" />
      <g stroke="#4a4038" strokeWidth={7} strokeLinecap="round" fill="none"><path d="M 136 226 Q 160 216 186 222" /><path d="M 264 226 Q 240 216 214 222" /></g>
      <Almond x={162} y={246} w={26} h={9} f={-1} iris="#5a4a3a" px={look * 3} lid={0.3} id="edej-el" open={open} />
      <Almond x={238} y={246} w={26} h={9} f={1} iris="#5a4a3a" px={look * 3} lid={0.3} id="edej-er" open={open} />
      <g fill="none" stroke="#2a2420" strokeWidth={4}><circle cx={162} cy={246} r={23} /><circle cx={238} cy={246} r={23} /><path d="M 185 244 Q 200 236 215 244" /></g>
      <NoseFor k={2} skin={SKIN} />
      <path d="M 162 314 Q 182 302 200 310 Q 218 302 238 314 Q 230 328 200 322 Q 170 328 162 314 Z" fill="#8a8078" stroke={INK} strokeWidth={3} />
      <Mouth m={cl(talk)} y={336} w={18} mood={mood === "smile" ? "smile" : "neutral"} />
    </svg>
  );
};
