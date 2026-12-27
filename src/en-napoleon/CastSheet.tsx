import React from "react";
import { AbsoluteFill } from "remotion";
import * as C from "./cast";

const H = 560;

// Cast sheet for the English Napoleon video (a new video: no Persian reference).
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 300, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: H, overflow: "hidden" }}>{children}</div>
    <div style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: 26, color: "#2a1f18", marginTop: 8, lineHeight: 1.1 }}>{label}</div>
  </div>
);
export const NapoleonCastSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#ece6da,#d2c6ae)" }}>
    <div style={{ position: "absolute", top: 18, width: "100%", textAlign: "center", fontFamily: "Oswald", fontWeight: 700, fontSize: 44, color: "#1d1512" }}>NAPOLEON — CAST</div>
    <Cell x={0} y={80} label="NAPOLEON · CADET"><C.Napoleon variant="cadet" mood="stern" height={H} /></Cell>
    <Cell x={300} y={80} label="NAPOLEON · GENERAL 1796"><C.Napoleon variant="general" mood="stern" height={H} /></Cell>
    <Cell x={600} y={80} label="NAPOLEON · EMPEROR 1804"><C.Napoleon variant="emperor" height={H} /></Cell>
    <Cell x={900} y={80} label="NAPOLEON · CAMPAIGN"><C.Napoleon variant="campaign" mood="stern" height={H} /></Cell>
    <Cell x={1200} y={80} label="NAPOLEON · NO HAT"><C.Napoleon variant="campaign" hat={false} mood="smile" height={H} /></Cell>
    <Cell x={1500} y={80} label="NAPOLEON · SAINT HELENA"><C.Napoleon variant="exile" height={H} /></Cell>
    <Cell x={0} y={700} label="SOLDIER · LINE 1815"><C.Soldier seed={0} height={H} /></Cell>
    <Cell x={300} y={700} label="SOLDIER · LINE 1815"><C.Soldier seed={1} height={H} /></Cell>
    <Cell x={600} y={700} label="OLD GUARD GRENADIER"><C.Soldier kind="guard" seed={2} height={H} /></Cell>
    <Cell x={900} y={700} label="RETREAT FROM RUSSIA"><C.Soldier kind="ragged" seed={3} height={H} /></Cell>
    <Cell x={1200} y={700} label="CLASSMATE"><C.Classmate seed={0} height={H} /></Cell>
    <Cell x={1500} y={700} label="CLASSMATE"><C.Classmate seed={1} talk={0.6} height={H} /></Cell>
    <Cell x={0} y={1320} label="ROYALIST RIOTER 1795"><C.Royalist seed={0} height={H} /></Cell>
    <Cell x={300} y={1320} label="POPE PIUS VII"><C.Pope height={H} /></Cell>
    <Cell x={600} y={1320} label="KING LOUIS XVIII"><C.KingLouis height={H} /></Cell>
    <Cell x={900} y={1320} label="BRITISH REDCOAT"><C.Redcoat seed={0} height={H} /></Cell>
    <Cell x={1200} y={1320} label="PRUSSIAN"><C.Prussian seed={0} height={H} /></Cell>
    <Cell x={1500} y={1320} label="TRICOLORE · ROYAL FLAG"><svg width={300} height={H} viewBox="-30 -40 260 480"><C.Tricolore w={180} pole={false} /><g transform="translate(0 200)"><C.RoyalFlag w={180} pole={false} /></g></svg></Cell>
  </AbsoluteFill>
);
