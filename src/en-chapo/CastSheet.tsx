import React from "react";
import { AbsoluteFill } from "remotion";
import * as C from "./cast";

const H = 560;

// Cast sheet for the English El Chapo short (a new video: no Persian reference).
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 300, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: H, overflow: "hidden" }}>{children}</div>
    <div style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: 26, color: "#2a1f18", marginTop: 8, lineHeight: 1.1 }}>{label}</div>
  </div>
);
export const ChapoCastSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#ece6da,#cfc6b4)" }}>
    <div style={{ position: "absolute", top: 18, width: "100%", textAlign: "center", fontFamily: "Oswald", fontWeight: 700, fontSize: 44, color: "#1d1512" }}>EL CHAPO — CAST</div>
    <Cell x={0} y={80} label="CHAPO · INMATE 2015"><C.Chapo variant="inmate" height={H} /></Cell>
    <Cell x={300} y={80} label="CHAPO · CARTEL BOSS"><C.Chapo variant="boss" mood="smile" height={H} /></Cell>
    <Cell x={600} y={80} label="CHAPO · CAUGHT 2016"><C.Chapo variant="caught" mood="stern" height={H} /></Cell>
    <Cell x={900} y={80} label="CHAPO · ADX TODAY"><C.Chapo variant="adx" mood="neutral" height={H} /></Cell>
    <Cell x={1200} y={80} label="PRISON GUARD"><C.Guard seed={0} height={H} /></Cell>
    <Cell x={1500} y={80} label="PRISON GUARD"><C.Guard seed={1} mood="scared" height={H} /></Cell>
    <Cell x={300} y={700} label="MEXICAN MARINE"><C.Marine seed={0} height={H} /></Cell>
    <Cell x={600} y={700} label="MEXICAN MARINE"><C.Marine seed={1} height={H} /></Cell>
    <Cell x={900} y={700} label="LAUNDRY WORKER"><C.Worker height={H} /></Cell>
  </AbsoluteFill>
);
