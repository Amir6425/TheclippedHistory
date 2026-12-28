import React from "react";
import { AbsoluteFill } from "remotion";
import * as C from "./cast";
import { Putin, RussiaFlag } from "../en-ceausescu/_ref/SyriaCast";

const H = 560;

// Cast sheet for the English Prigozhin video (a new video: no Persian reference).
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 300, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: H, overflow: "hidden" }}>{children}</div>
    <div style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: 26, color: "#2a1f18", marginTop: 8, lineHeight: 1.1 }}>{label}</div>
  </div>
);
export const PrigozhinCastSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e6e6e2,#c6c8c2)" }}>
    <div style={{ position: "absolute", top: 18, width: "100%", textAlign: "center", fontFamily: "Oswald", fontWeight: 700, fontSize: 44, color: "#1d1512" }}>PRIGOZHIN — CAST</div>
    <Cell x={0} y={80} label="PRIGOZHIN · CONVICT 1981"><C.Prigozhin variant="convict" height={H} /></Cell>
    <Cell x={300} y={80} label="PRIGOZHIN · HOT DOGS 1990"><C.Prigozhin variant="hotdog" mood="smile" height={H} /></Cell>
    <Cell x={600} y={80} label="PRIGOZHIN · RESTAURANT"><C.Prigozhin variant="chef" mood="smile" height={H} /></Cell>
    <Cell x={900} y={80} label="PRIGOZHIN · TYCOON"><C.Prigozhin variant="boss" height={H} /></Cell>
    <Cell x={1200} y={80} label="PRIGOZHIN · WAGNER 2023"><C.Prigozhin variant="commander" height={H} /></Cell>
    <Cell x={1500} y={80} label="PRIGOZHIN · FURIOUS"><C.Prigozhin variant="commander" mood="stern" talk={0.8} height={H} /></Cell>
    <Cell x={0} y={700} label="VLADIMIR PUTIN"><Putin height={H} /></Cell>
    <Cell x={300} y={700} label="WAGNER FIGHTER"><C.Fighter seed={0} height={H} /></Cell>
    <Cell x={600} y={700} label="WAGNER FIGHTER"><C.Fighter seed={1} gear="mask" height={H} /></Cell>
    <Cell x={900} y={700} label="WAGNER FIGHTER"><C.Fighter seed={2} gear="cap" height={H} /></Cell>
    <Cell x={1200} y={700} label="PRISONER"><C.Convict seed={0} height={H} /></Cell>
    <Cell x={1500} y={700} label="PRISONER"><C.Convict seed={1} capOn={false} height={H} /></Cell>
    <Cell x={0} y={1320} label="SERGEI SHOIGU"><C.Shoigu height={H} /></Cell>
    <Cell x={300} y={1320} label="VALERY GERASIMOV"><C.Gerasimov height={H} /></Cell>
    <Cell x={600} y={1320} label="ALEXANDER LUKASHENKO"><C.Lukashenko height={H} /></Cell>
    <Cell x={900} y={1320} label="RUSSIAN SOLDIER"><C.RuSoldier seed={0} height={H} /></Cell>
    <Cell x={1200} y={1320} label="ROSTOV CIVILIANS"><svg width={300} height={H} viewBox="0 0 400 800" style={{ overflow: "visible" }}><g transform="translate(-60 40) scale(0.95)"><C.Civilian seed={1} kind="woman" mood="smile" height={800} /></g><g transform="translate(120 0)"><C.Civilian seed={2} height={800} /></g></svg></Cell>
    <Cell x={1500} y={1320} label="WAGNER · RUSSIA FLAGS"><svg width={300} height={H} viewBox="-30 -40 260 480"><C.WagnerFlag w={180} pole={false} /><g transform="translate(0 200)"><RussiaFlag w={180} pole={false} /></g></svg></Cell>
  </AbsoluteFill>
);
