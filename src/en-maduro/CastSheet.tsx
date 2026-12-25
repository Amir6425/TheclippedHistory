import React from "react";
import { AbsoluteFill } from "remotion";
import * as EN from "./cast";
import * as FA from "./_ref/MaduroCast";
import { Seal } from "../en-binladen/cast";

const H = 560;

// Cast sheet for the English Maduro video. version="fa" shows the Persian V12 cast in the same layout, for comparison.
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 300, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: H, overflow: "hidden" }}>{children}</div>
    <div style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: 26, color: "#2a1f18", marginTop: 8, lineHeight: 1.1 }}>{label}</div>
  </div>
);
export const MaduroCastSheet: React.FC<{ version: "en" | "fa" }> = ({ version }) => {
  const en = version === "en";
  const C = en ? EN : FA;
  return (
    <AbsoluteFill style={{ background: en ? "linear-gradient(180deg,#e6e9ee,#c9d0d9)" : "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
      <div style={{ position: "absolute", top: 18, width: "100%", textAlign: "center", fontFamily: "Oswald", fontWeight: 700, fontSize: 44, color: "#1d1512" }}>
        {en ? "ENGLISH CAST (NEW)" : "PERSIAN CAST (REFERENCE)"}
      </div>
      <Cell x={0} y={80} label="MADURO · DRIVER"><C.Maduro variant="driver" height={H} /></Cell>
      <Cell x={300} y={80} label="MADURO · PRESIDENT"><C.Maduro variant="power" height={H} /></Cell>
      <Cell x={600} y={80} label="MADURO · RALLY"><C.Maduro variant="track" mood="smile" height={H} /></Cell>
      <Cell x={900} y={80} label="MADURO · CAPTURED"><C.Maduro variant="captured" height={H} /></Cell>
      <Cell x={1200} y={80} label="MADURO · JAIL"><C.Maduro variant="jail" mood="stern" height={H} /></Cell>
      <Cell x={1500} y={80} label="CILIA FLORES"><C.Cilia height={H} /></Cell>
      <Cell x={0} y={700} label="CILIA · CAPTURED"><C.Cilia variant="captured" mood="scared" height={H} /></Cell>
      <Cell x={300} y={700} label="HUGO CHÁVEZ"><C.Chavez height={H} /></Cell>
      <Cell x={600} y={700} label="CHÁVEZ · RED SHIRT"><C.Chavez variant="red" height={H} /></Cell>
      <Cell x={900} y={700} label="MARÍA CORINA MACHADO"><C.Machado height={H} /></Cell>
      <Cell x={1200} y={700} label="PROTESTER"><C.VenCivilian kind="man" flag seed={0} height={H} /></Cell>
      <Cell x={1500} y={700} label="PROTESTER"><C.VenCivilian kind="man" seed={1} height={H} /></Cell>
      <Cell x={0} y={1320} label="PROTESTER"><C.VenCivilian kind="woman" seed={2} height={H} /></Cell>
      <Cell x={300} y={1320} label="OLD MAN"><C.VenCivilian kind="old" seed={3} height={H} /></Cell>
      <Cell x={600} y={1320} label="NATIONAL GUARD"><C.Guard height={H} /></Cell>
      <Cell x={900} y={1320} label="NATIONAL GUARD"><C.Guard seed={1} shield={false} height={H} /></Cell>
      <Cell x={1200} y={1320} label="US COMMANDO"><Seal height={H} id="s1" /></Cell>
      <Cell x={1500} y={1320} label="VENEZUELA FLAG"><div style={{ width: 300, height: H, display: "flex", alignItems: "center", justifyContent: "center" }}><svg width={260} height={300} viewBox="-20 -20 260 300"><C.VenFlag w={200} /></svg></div></Cell>
    </AbsoluteFill>
  );
};
