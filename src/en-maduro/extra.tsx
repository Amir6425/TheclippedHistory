import React from "react";
import { INK } from "../en-hitler/props";

// Props for the English Maduro video that the Persian V12 borrowed from older videos; redrawn here with new colours.
export const USFlag: React.FC<{ x: number; y: number; w: number; t?: number; pole?: boolean }> = ({ x, y, w, t = 0, pole = true }) => {
  const h = w * 0.53;
  const wv = (px: number) => Math.sin(t * 3 + px / 60) * (px / w) * 10;
  const band = (y0: number, y1: number, x0 = 0, x1 = w) => `M ${x0} ${y0 + wv(x0)} C ${x0 + (x1 - x0) * 0.33} ${y0 + wv(x0 + (x1 - x0) * 0.33)} ${x0 + (x1 - x0) * 0.66} ${y0 + wv(x0 + (x1 - x0) * 0.66)} ${x1} ${y0 + wv(x1)} L ${x1} ${y1 + wv(x1)} C ${x0 + (x1 - x0) * 0.66} ${y1 + wv(x0 + (x1 - x0) * 0.66)} ${x0 + (x1 - x0) * 0.33} ${y1 + wv(x0 + (x1 - x0) * 0.33)} ${x0} ${y1 + wv(x0)} Z`;
  const sh = h / 13;
  return (
    <g transform={`translate(${x} ${y})`}>
      {pole && <path d={`M -10 -20 V ${h * 2.6}`} stroke="#6a6a72" strokeWidth={10} strokeLinecap="round" />}
      {pole && <path d={`M -22 -22 L -10 -40 L 2 -22 Z`} fill="#c8a040" stroke={INK} strokeWidth={3} />}
      <path d={band(0, h)} fill="#fff" />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={band(i * 2 * sh, i * 2 * sh + sh)} fill="#b8202e" />)}
      <path d={band(0, sh * 7, 0, w * 0.4)} fill="#1a2c64" />
      {Array.from({ length: 20 }, (_, i) => { const cx = w * 0.04 + (i % 5) * w * 0.075 + (Math.floor(i / 5) % 2) * w * 0.035, cy = sh * 0.9 + Math.floor(i / 5) * sh * 1.6; return <circle key={`s${i}`} cx={cx} cy={cy + wv(cx)} r={w * 0.012} fill="#fff" />; })}
      <path d={band(0, h)} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
};
// a square wall clock (digital-green hands when dark)
export const Clock: React.FC<{ x: number; y: number; r?: number; h: number; m: number; dark?: boolean }> = ({ x, y, r = 120, h, m, dark }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-r - 18} y={-r - 18} width={2 * r + 36} height={2 * r + 36} rx={r * 0.3} fill="#000" opacity={0.3} transform="translate(8 10)" />
    <rect x={-r - 18} y={-r - 18} width={2 * r + 36} height={2 * r + 36} rx={r * 0.3} fill={dark ? "#30343c" : "#5a6a7a"} stroke={INK} strokeWidth={6} />
    <circle r={r} fill={dark ? "#101216" : "#f4f1ea"} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cy={-r + 20} r={i % 3 ? 4 : 8} fill={dark ? "#ffb84a" : INK} transform={`rotate(${i * 30})`} />)}
    <path d={`M 0 0 V ${-r * 0.5}`} stroke={dark ? "#ffe2a8" : INK} strokeWidth={12} strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m * 0.5})`} />
    <path d={`M 0 0 V ${-r * 0.78}`} stroke={dark ? "#ffe2a8" : INK} strokeWidth={7} strokeLinecap="round" transform={`rotate(${m * 6})`} />
    <circle r={10} fill="#ffb84a" stroke={INK} strokeWidth={3} />
  </g>
);
// a framed certificate (navy frame, blue ribbon seal)
export const Diploma: React.FC<{ x: number; y: number; s?: number; rot?: number; title: string; sub?: string }> = ({ x, y, s = 1, rot = 0, title, sub }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-250} y={-180} width={500} height={360} rx={6} fill="#000" opacity={0.25} transform="translate(10 12)" />
    <rect x={-250} y={-180} width={500} height={360} rx={6} fill="#1e2c4a" stroke={INK} strokeWidth={6} />
    <rect x={-222} y={-152} width={444} height={304} fill="#fbf7ec" stroke="#8a9ab8" strokeWidth={5} />
    <path d="M -206 -136 h 40 M -206 -136 v 40 M 206 -136 h -40 M 206 -136 v 40 M -206 136 h 40 M -206 136 v -40 M 206 136 h -40 M 206 136 v -40" stroke="#8a9ab8" strokeWidth={4} />
    <text x={0} y={-62} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={40} fill="#1e2c4a">{title}</text>
    {sub && <text x={0} y={-14} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={28} fill="#5a6a8a">{sub}</text>}
    {[24, 52, 80].map((yy) => <path key={yy} d={`M -160 ${yy} H 120`} stroke="#c8cede" strokeWidth={4} />)}
    <g transform="translate(150 96)">
      <path d="M -16 10 L -26 70 L -6 58 L 0 76 L 6 58 L 26 70 L 16 10 Z" fill="#2a4a9a" stroke={INK} strokeWidth={3} />
      <path d="M 0 -38 L 11 -26 L 28 -28 L 26 -11 L 38 0 L 26 11 L 28 28 L 11 26 L 0 38 L -11 26 L -28 28 L -26 11 L -38 0 L -26 -11 L -28 -28 L -11 -26 Z" fill="#d8b04a" stroke={INK} strokeWidth={3} />
    </g>
  </g>
);
// a twin-engine airliner, grey with a red tail
export const Airliner: React.FC<{ x: number; y: number; s?: number; rot?: number; flip?: boolean; color?: string }> = ({ x, y, s = 1, rot = 0, flip, color = "#f4f1ea" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
    <path d="M -176 -20 L -214 -92 L -186 -92 L -116 -22 Z" fill="#b8202e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -200 -4 Q -200 -24 -170 -24 L 150 -24 Q 200 -22 214 0 Q 200 22 150 22 L -170 22 Q -196 18 -200 -4 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -200 8 L 210 8" stroke="#b8202e" strokeWidth={5} />
    <path d="M 168 -12 L 196 -12 Q 204 -6 206 0 L 172 0 Z" fill="#2c3a4a" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-130 + i * 30} y={-11} width={10} height={10} rx={3} fill="#4a6a8a" />)}
    <path d="M -10 6 L -96 74 L -64 74 L 50 8 Z" fill="#c8ccd4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={-42} cy={38} rx={28} ry={12} fill="#a8acb4" stroke={INK} strokeWidth={3} />
    <path d="M -170 0 L -206 22 L -186 22 L -150 4 Z" fill="#c8ccd4" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
  </g>
);
