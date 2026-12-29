import React from "react";
import { AbsoluteFill } from "remotion";
import * as C from "./cast";

const H = 560;

// Cast sheet for the English Escobar video (a new video: no Persian reference).
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 300, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: H, overflow: "hidden" }}>{children}</div>
    <div style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: 26, color: "#2a1f18", marginTop: 8, lineHeight: 1.1 }}>{label}</div>
  </div>
);
export const EscobarCastSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#ece6da,#cfc6b4)" }}>
    <div style={{ position: "absolute", top: 18, width: "100%", textAlign: "center", fontFamily: "Oswald", fontWeight: 700, fontSize: 44, color: "#1d1512" }}>ESCOBAR — CAST</div>
    <Cell x={0} y={80} label="ESCOBAR · YOUNG THIEF"><C.Escobar variant="young" height={H} /></Cell>
    <Cell x={300} y={80} label="ESCOBAR · CARTEL BOSS"><C.Escobar variant="boss" mood="smile" height={H} /></Cell>
    <Cell x={600} y={80} label="ESCOBAR · CONGRESS 1982"><C.Escobar variant="congress" mood="smile" height={H} /></Cell>
    <Cell x={900} y={80} label="ESCOBAR · LA CATEDRAL"><C.Escobar variant="prison" height={H} /></Cell>
    <Cell x={1200} y={80} label="ESCOBAR · FUGITIVE 1993"><C.Escobar variant="fugitive" mood="scared" height={H} /></Cell>
    <Cell x={1500} y={80} label="ESCOBAR · ANGRY"><C.Escobar variant="boss" mood="stern" talk={0.7} height={H} /></Cell>
    <Cell x={0} y={700} label="JUSTICE MINISTER"><C.Minister height={H} /></Cell>
    <Cell x={300} y={700} label="COLOMBIAN POLICE"><C.Police seed={0} height={H} /></Cell>
    <Cell x={600} y={700} label="SEARCH BLOC"><C.SearchBloc seed={0} height={H} /></Cell>
    <Cell x={900} y={700} label="SEARCH BLOC"><C.SearchBloc seed={1} height={H} /></Cell>
    <Cell x={1200} y={700} label="DEA AGENT"><C.DEA height={H} /></Cell>
    <Cell x={1500} y={700} label="SICARIO (HITMAN)"><C.Sicario height={H} /></Cell>
    <Cell x={0} y={1320} label="MEDELLÍN SLUMS"><C.Villager seed={0} height={H} /></Cell>
    <Cell x={300} y={1320} label="MEDELLÍN SLUMS"><C.Villager seed={1} kind="woman" height={H} /></Cell>
    <Cell x={600} y={1320} label="KIDS"><svg width={300} height={H} viewBox="0 0 400 800" style={{ overflow: "visible" }}><g transform="translate(0 270) scale(0.66)"><C.Villager seed={2} kind="kid" height={800} /></g><g transform="translate(170 270) scale(0.66)"><C.Villager seed={3} kind="kid" mood="smile" wave={0.7} height={800} /></g></svg></Cell>
    <Cell x={900} y={1320} label="POLICE (2)"><C.Police seed={1} height={H} /></Cell>
    <Cell x={1200} y={1320} label="ESCOBAR · TALKING"><C.Escobar variant="congress" talk={0.6} wave={0.4} height={H} /></Cell>
    <Cell x={1500} y={1320} label="COLOMBIA FLAG"><svg width={300} height={H} viewBox="-30 -40 260 480"><C.ColombiaFlag w={180} pole={false} /></svg></Cell>
  </AbsoluteFill>
);
