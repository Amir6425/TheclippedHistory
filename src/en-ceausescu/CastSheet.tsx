import React from "react";
import { AbsoluteFill } from "remotion";
import * as EN from "./cast";
import * as FA from "./_ref/RomaniaCast";

const H = 560;

// Cast sheet for the English Ceaușescu video. version="fa" shows the Persian V05 cast in the same layout, for comparison.
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 300, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: H, overflow: "hidden" }}>{children}</div>
    <div style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: 26, color: "#2a1f18", marginTop: 8, lineHeight: 1.1 }}>{label}</div>
  </div>
);
export const CeausescuCastSheet: React.FC<{ version: "en" | "fa" }> = ({ version }) => {
  const C = version === "en" ? EN : FA;
  return (
    <AbsoluteFill style={{ background: version === "en" ? "linear-gradient(180deg,#e6e9ee,#c9d0d9)" : "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
      <div style={{ position: "absolute", top: 18, width: "100%", textAlign: "center", fontFamily: "Oswald", fontWeight: 700, fontSize: 44, color: "#1d1512" }}>
        {version === "en" ? "ENGLISH CAST (NEW)" : "PERSIAN CAST (REFERENCE)"}
      </div>
      <Cell x={0} y={80} label="CEAUȘESCU · 1930s"><C.Ceausescu variant="young" mood="neutral" height={H} /></Cell>
      <Cell x={300} y={80} label="CEAUȘESCU · LEADER"><C.Ceausescu variant="leader" mood="smile" height={H} /></Cell>
      <Cell x={600} y={80} label="CEAUȘESCU · RALLY"><C.Ceausescu variant="rally" wave={1} height={H} /></Cell>
      <Cell x={900} y={80} label="CEAUȘESCU · TRIAL"><C.Ceausescu variant="trial" mood="scared" height={H} /></Cell>
      <Cell x={1200} y={80} label="ELENA · LEADER"><C.Elena variant="leader" mood="smile" height={H} /></Cell>
      <Cell x={1500} y={80} label="ELENA · RALLY"><C.Elena variant="rally" height={H} /></Cell>
      <Cell x={0} y={700} label="ELENA · TRIAL"><C.Elena variant="trial" mood="scared" height={H} /></Cell>
      <Cell x={300} y={700} label="PARTY LEADER (DEJ)"><C.Dej height={H} /></Cell>
      <Cell x={600} y={700} label="DEJ · PRISON"><C.Dej prison height={H} /></Cell>
      <Cell x={900} y={700} label="OFFICIAL"><C.Official seed={0} glasses height={H} /></Cell>
      <Cell x={1200} y={700} label="OFFICIAL"><C.Official seed={1} height={H} /></Cell>
      <Cell x={1500} y={700} label="OFFICIAL (NO HAT)"><C.Official seed={2} hat={false} glasses height={H} /></Cell>
      <Cell x={0} y={1320} label="MAN"><C.Romanian kind="man" seed={0} height={H} /></Cell>
      <Cell x={300} y={1320} label="MAN (FIST)"><C.Romanian kind="man" seed={1} fist={1} height={H} /></Cell>
      <Cell x={600} y={1320} label="WOMAN"><C.Romanian kind="woman" seed={1} height={H} /></Cell>
      <Cell x={900} y={1320} label="WOMAN (CANDLE)"><C.Romanian kind="woman" seed={2} candle height={H} /></Cell>
      <Cell x={1200} y={1320} label="SOLDIER"><C.Romanian kind="soldier" seed={1} height={H} /></Cell>
      <Cell x={1500} y={1320} label="SOLDIER (HELMET)"><C.Romanian kind="soldier" seed={3} helmet rifle={1} height={H} /></Cell>
    </AbsoluteFill>
  );
};
