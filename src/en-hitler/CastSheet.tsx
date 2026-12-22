import React from "react";
import { AbsoluteFill } from "remotion";
import * as EN from "./cast";
import * as FA from "./_ref/HitlerCast";

const H = 560;

// Cast sheet for the English Hitler video. version="fa" shows the Persian V07 cast in the same layout, for comparison.
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 300, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: H, overflow: "hidden" }}>{children}</div>
    <div style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: 26, color: "#2a1f18", marginTop: 8, lineHeight: 1.1 }}>{label}</div>
  </div>
);
export const HitlerCastSheet: React.FC<{ version: "en" | "fa" }> = ({ version }) => {
  const C = version === "en" ? EN : FA;
  return (
    <AbsoluteFill style={{ background: version === "en" ? "linear-gradient(180deg,#e6e9ee,#c9d0d9)" : "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
      <div style={{ position: "absolute", top: 18, width: "100%", textAlign: "center", fontFamily: "Oswald", fontWeight: 700, fontSize: 44, color: "#1d1512" }}>
        {version === "en" ? "ENGLISH CAST (NEW)" : "PERSIAN CAST (REFERENCE)"}
      </div>
      <Cell x={0} y={80} label="HITLER · VIENNA"><C.Hitler variant="young" height={H} /></Cell>
      <Cell x={300} y={80} label="HITLER · WWI"><C.Hitler variant="soldier" height={H} /></Cell>
      <Cell x={600} y={80} label="HITLER · SPEAKER"><C.Hitler variant="speaker" mood="angry" wave={0.8} fist={1} height={H} /></Cell>
      <Cell x={900} y={80} label="HITLER · LEADER"><C.Hitler variant="leader" mood="smug" height={H} /></Cell>
      <Cell x={1200} y={80} label="HITLER · LEADER (CAP)"><C.Hitler variant="leader" mood="angry" cap height={H} /></Cell>
      <Cell x={1500} y={80} label="HITLER · BUNKER"><C.Hitler variant="bunker" mood="tired" height={H} /></Cell>
      <Cell x={0} y={700} label="EVA BRAUN"><C.EvaBraun mood="smile" height={H} /></Cell>
      <Cell x={300} y={700} label="EVA BRAUN · WEDDING"><C.EvaBraun dark mood="smile" height={H} /></Cell>
      <Cell x={600} y={700} label="STAUFFENBERG"><C.Stauffenberg height={H} /></Cell>
      <Cell x={900} y={700} label="ART PROFESSOR"><C.Professor stern height={H} /></Cell>
      <Cell x={1200} y={700} label="GERMAN SOLDIER"><C.GermanSoldier seed={0} height={H} /></Cell>
      <Cell x={1500} y={700} label="GERMAN SOLDIER"><C.GermanSoldier seed={1} rifle={false} height={H} /></Cell>
      <Cell x={0} y={1320} label="GERMAN SOLDIER"><C.GermanSoldier seed={2} height={H} /></Cell>
      <Cell x={300} y={1320} label="GERMAN SOLDIER"><C.GermanSoldier seed={3} rifle={false} height={H} /></Cell>
      <Cell x={600} y={1320} label="SOVIET SOLDIER"><C.RedSoldier seed={0} height={H} /></Cell>
      <Cell x={900} y={1320} label="SOVIET SOLDIER (CHEER)"><C.RedSoldier seed={1} cheer height={H} /></Cell>
      <Cell x={1200} y={1320} label="SOVIET SOLDIER"><C.RedSoldier seed={2} height={H} /></Cell>
      <Cell x={1500} y={1320} label="SOVIET SOLDIER"><C.RedSoldier seed={3} gun={false} height={H} /></Cell>
    </AbsoluteFill>
  );
};
