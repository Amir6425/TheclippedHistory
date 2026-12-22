import React from "react";
import { INK } from "./props";

// Helpers carried over from earlier videos (helicopter, explosion, drone), restyled for the English Bin Laden video.
export const Place: React.FC<{ x: number; y: number; h: number; flip?: boolean; children: React.ReactNode; opacity?: number; rot?: number }> = ({ x, y, h, flip, children, opacity = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -1 : 1} 1) translate(${-h / 4} ${-h * 0.965})`} opacity={opacity}>
    {children}
  </g>
);

// ── helicopters (side view, MH-47 Chinook-like twin rotor or MH-60 like single rotor)
export const Heli: React.FC<{ x: number; y: number; s?: number; t: number; lights?: number; kind?: "chinook" | "hawk"; flip?: boolean }> = ({ x, y, s = 1, t, lights = 0, kind = "hawk", flip }) => {
  const blur = (Math.sin(t * 60) + 1) / 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {kind === "chinook" ? (
        <g>
          <path d="M -220 -20 Q -230 -70 -170 -76 L 170 -76 Q 230 -70 220 -20 L 200 30 L -190 30 Z" fill="#1d2230" stroke="#0a0c12" strokeWidth={5} />
          <path d="M -180 -76 L -150 -120 L -120 -76 M 150 -76 L 170 -130 L 200 -76" fill="#1d2230" stroke="#0a0c12" strokeWidth={5} />
          <ellipse cx={-150} cy={-124} rx={220} ry={10 + blur * 4} fill="#3a4258" opacity={0.55} />
          <ellipse cx={175} cy={-134} rx={220} ry={10 + (1 - blur) * 4} fill="#3a4258" opacity={0.55} />
          {[-120, -60, 0, 60, 120].map((dx) => <rect key={dx} x={dx - 14} y={-50} width={28} height={22} rx={6} fill="#2f3a52" />)}
          <path d="M -170 30 v 18 M 160 30 v 18" stroke="#0a0c12" strokeWidth={8} />
        </g>
      ) : (
        <g>
          <path d="M -150 -10 Q -160 -60 -90 -66 L 60 -66 Q 110 -60 120 -20 L 330 -36 L 338 -14 L 120 10 L 100 30 L -120 30 Z" fill="#1d2230" stroke="#0a0c12" strokeWidth={5} />
          <path d="M 318 -36 L 340 -90 L 356 -86 L 338 -14" fill="#1d2230" stroke="#0a0c12" strokeWidth={4} />
          <path d="M -120 -40 Q -110 -60 -70 -60 L -60 -20 L -126 -16 Z" fill="#33405e" />
          <rect x={-20} y={-96} width={40} height={30} fill="#1d2230" />
          <ellipse cx={0} cy={-100} rx={260} ry={9 + blur * 5} fill="#3a4258" opacity={0.6} />
          <ellipse cx={346} cy={-62} rx={10} ry={46} fill="#3a4258" opacity={0.5} />
          <path d="M -110 30 v 20 H 80 M -60 30 v 20" stroke="#0a0c12" strokeWidth={7} fill="none" />
        </g>
      )}
      {lights > 0 && (
        <g opacity={lights}>
          <circle cx={-140} cy={0} r={10} fill="#ff4d4d" />
          <circle cx={100} cy={20} r={9} fill="#5dff7a" />
          <circle cx={0} cy={-70} r={9} fill="#fff" />
          <circle cx={-140} cy={0} r={30} fill="#ff4d4d" opacity={0.3} />
        </g>
      )}
    </g>
  );
};

// ── olive tree (round, silvery green)

// cartoon explosion: flash, fireball, smoke puffs (no gore)
export const Boom: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => {
  if (k <= 0 || k >= 1) return null;
  const r = 60 + k * 340;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - Math.max(0, k - 0.6) / 0.4}>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <path key={i} d={`M 0 0 L ${Math.cos(a - 0.12) * r * 1.2} ${Math.sin(a - 0.12) * r * 1.2} L ${Math.cos(a) * r * 1.6} ${Math.sin(a) * r * 1.6} L ${Math.cos(a + 0.12) * r * 1.2} ${Math.sin(a + 0.12) * r * 1.2} Z`} fill="#ffd34a" opacity={0.85} />;
      })}
      <circle r={r} fill="#ff8a2a" />
      <circle r={r * 0.7} fill="#ffcf4a" />
      <circle r={r * 0.4} fill="#fff6d6" />
      {Array.from({ length: 9 }, (_, i) => <circle key={`s${i}`} cx={Math.cos(i * 0.7) * r * 1.1} cy={Math.sin(i * 0.7) * r * 0.9 - k * 60} r={r * 0.35} fill="#5a5560" opacity={k * 0.8} />)}
    </g>
  );
};

// DNA double helix

// ── vehicles and aircraft (side views face LEFT unless flipped)
export const Plane: React.FC<{ x: number; y: number; s?: number; rot?: number; color?: string; flip?: boolean }> = ({ x, y, s = 1, rot = 0, color = "#f4f1ea", flip }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
    <path d="M -150 0 Q -150 -22 -120 -24 L 120 -20 L 160 -60 L 180 -60 L 160 -16 Q 176 -4 160 8 L -120 20 Q -150 18 -150 0 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -20 0 L 40 70 L 70 70 L 40 0 Z M -10 -10 L 30 -50 L 50 -50 L 34 -10 Z" fill="#c9c4b6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={-100 + i * 30} cy={-6} r={5} fill="#5a7a9a" />)}
  </g>
);
export const Jet: React.FC<{ x: number; y: number; s?: number; rot?: number; flip?: boolean }> = ({ x, y, s = 1, rot = 0, flip }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
    <path d="M -170 0 L -110 -16 L 110 -16 L 150 -70 L 172 -70 L 160 -14 L 176 0 L 160 14 L 110 16 L -110 16 Z" fill="#6f7a86" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -30 0 L 60 80 L 90 80 L 50 0 Z" fill="#5c6670" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -130 -8 Q -110 -26 -80 -16 Z" fill="#2c3a4a" stroke={INK} strokeWidth={3} />
    <path d="M 176 -6 L 230 -2 L 230 4 L 176 8 Z" fill="#ffb84a" opacity={0.85} />
  </g>
);
// top-down drone (Predator-like) with a red tail light
export const Drone: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 -90 Q 14 -80 14 -40 L 14 60 L 34 90 L -34 90 L -14 60 L -14 -40 Q -14 -80 0 -90 Z" fill="#8a929c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -170 -10 L 170 -10 L 170 6 L -170 6 Z" fill="#9aa2ac" stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-62} r={10} fill="#2c3a4a" />
    <circle cx={0} cy={92} r={7} fill="#ff3b30" />
  </g>
);
