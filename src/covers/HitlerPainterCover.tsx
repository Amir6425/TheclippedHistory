import React from "react";
import { AbsoluteFill } from "remotion";
import { Hitler } from "../en-hitler/cast";
import { Flames, INK, Painting, Smoke, WCDefs } from "../en-hitler/props";

// Hitler cover, painter version: the scene of the video's first shot (the young painter, his canvas burning on the easel,
// the dictator's portrait pinned above), drawn directly for the cover — no red wash, film grain or vignette over the
// characters, so everything stays sharp and saturated. 1080x1920; key content inside the 4:5 crop (y 285–1635).
export const HitlerPainterCover: React.FC = () => (
  <AbsoluteFill style={{ background: "#1e120c", overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <WCDefs />
      <defs>
        <linearGradient id="hpBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24120a" /><stop offset="0.36" stopColor="#5a1e0c" /><stop offset="0.62" stopColor="#d2501e" /><stop offset="1" stopColor="#f08a30" /></linearGradient>
        <radialGradient id="hpGlow" cx="640" cy="1200" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffd27a" stopOpacity="0.55" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#hpBg)" />
      <rect width={1080} height={1920} fill="url(#hpGlow)" />
      {/* wooden floor */}
      <rect x={0} y={1700} width={1080} height={220} fill="#7a4424" />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${i * 150 - 60} 1700 L ${i * 190 - 300} 1920`} stroke="#5a3018" strokeWidth={5} />)}
      <path d="M 0 1700 H 1080" stroke="#4a2614" strokeWidth={6} />
      {/* easel and the burning canvas */}
      <path d="M 470 1300 L 390 1880 M 790 1300 L 870 1880 M 630 1280 L 630 1840" stroke="#8a5a32" strokeWidth={20} strokeLinecap="round" />
      <path d="M 470 1300 L 390 1880 M 790 1300 L 870 1880 M 630 1280 L 630 1840" stroke={INK} strokeWidth={3} opacity={0.35} />
      <rect x={340} y={1420} width={580} height={24} fill="#8a5a32" stroke={INK} strokeWidth={4} />
      <Painting x={630} y={1150} w={580} kind="opera" frame="card" burn={0.55} t={1.2} />
      <Flames x={630} y={1420} w={620} h={300} t={1.2} />
      <Smoke x={600} y={960} t={1.2} s={0.7} o={0.5} />
      {/* palette on the floor */}
      <ellipse cx={900} cy={1800} rx={120} ry={38} fill="#e2c49a" stroke={INK} strokeWidth={4} />
      {["#d8261c", "#2a8ad0", "#f2c81a", "#3a9a4a"].map((c, i) => <circle key={i} cx={846 + i * 36} cy={1794} r={13} fill={c} stroke={INK} strokeWidth={2} />)}
      {/* embers */}
      {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={(i * 173) % 1080} cy={700 + ((i * 397) % 1150)} r={3 + (i % 4)} fill="#ffc04a" opacity={0.85} />)}
      {/* the dictator's portrait pinned above */}
      <g transform="translate(880 830) rotate(5)">
        <rect x={-130} y={-170} width={260} height={360} fill="#000" opacity={0.3} transform="translate(10 12)" />
        <rect x={-130} y={-170} width={260} height={360} fill="#f6f2e6" stroke={INK} strokeWidth={5} />
        <rect x={-110} y={-150} width={220} height={250} fill="#d8ccb4" stroke={INK} strokeWidth={3} />
        <svg x={-110} y={-150} width={220} height={250} viewBox="90 150 220 250" preserveAspectRatio="xMidYMin slice"><Hitler variant="leader" mood="angry" height={800} /></svg>
        <text x={0} y={160} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={38} letterSpacing={2} fill={INK}>ADOLF HITLER</text>
      </g>
    </svg>
    {/* the young painter, big and sharp */}
    <div style={{ position: "absolute", left: -110, top: 1050 }}><Hitler variant="young" mood="angry" look={0.8} height={1000} /></div>
    {/* title */}
    <div style={{ position: "absolute", top: 250, width: "100%", textAlign: "center", fontFamily: "Oswald", fontWeight: 700, textTransform: "uppercase",
      WebkitTextStroke: "16px #000", paintOrder: "stroke fill", lineHeight: 1.08, textShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>
      <div style={{ fontSize: 104, color: "#fff" }}>The Rejected Painter</div>
      <div style={{ fontSize: 100, color: "#ffcc33" }}>Who Burned the World</div>
    </div>
    <div style={{ position: "absolute", top: 520, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: 52, color: "#fff", background: "#e2372b", padding: "2px 36px", borderRadius: 18, border: "5px solid #000", letterSpacing: 2 }}>1889 – 1945</div>
    </div>
  </AbsoluteFill>
);
