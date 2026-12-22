import React from "react";
import { AbsoluteFill } from "remotion";
import * as EN from "./cast";
import * as FA from "./_ref/BinLadenCast";
import { Delta } from "./_ref/Delta";

const H = 560;

// Cast sheet for the English Bin Laden video. version="fa" shows the Persian V06 cast in the same layout, for comparison.
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 300, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: H, overflow: "hidden" }}>{children}</div>
    <div style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: 26, color: "#2a1f18", marginTop: 8, lineHeight: 1.1 }}>{label}</div>
  </div>
);
export const BinLadenCastSheet: React.FC<{ version: "en" | "fa" }> = ({ version }) => {
  const C = version === "en" ? EN : FA;
  const Soldier = version === "en" ? EN.Seal : Delta;
  return (
    <AbsoluteFill style={{ background: version === "en" ? "linear-gradient(180deg,#e6e9ee,#c9d0d9)" : "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
      <div style={{ position: "absolute", top: 18, width: "100%", textAlign: "center", fontFamily: "Oswald", fontWeight: 700, fontSize: 44, color: "#1d1512" }}>
        {version === "en" ? "ENGLISH CAST (NEW)" : "PERSIAN CAST (REFERENCE)"}
      </div>
      <Cell x={0} y={80} label="BIN LADEN · STUDENT"><C.BinLaden variant="student" height={H} /></Cell>
      <Cell x={300} y={80} label="BIN LADEN · 1980s"><C.BinLaden variant="young" rifle height={H} /></Cell>
      <Cell x={600} y={80} label="BIN LADEN · 1998–2001"><C.BinLaden variant="leader" rifle height={H} /></Cell>
      <Cell x={900} y={80} label="BIN LADEN · 2011"><C.BinLaden variant="home" height={H} /></Cell>
      <Cell x={1200} y={80} label="OBAMA · SITUATION ROOM"><C.Obama variant="situation" mood="tense" height={H} /></Cell>
      <Cell x={1500} y={80} label="OBAMA · SPEECH"><C.Obama variant="speech" height={H} /></Cell>
      <Cell x={0} y={700} label="FATHER"><C.Family kind="father" height={H} /></Cell>
      <Cell x={300} y={700} label="MOTHER"><C.Family kind="mother" height={H} /></Cell>
      <Cell x={600} y={700} label="LITTLE OSAMA"><C.Family kind="kid" height={H} /></Cell>
      <Cell x={900} y={700} label="SIBLINGS">
        <div style={{ display: "flex", gap: 0 }}><C.Family kind="sib" seed={1} height={H * 0.62} /><C.Family kind="sib" seed={2} height={H * 0.62} /></div>
      </Cell>
      <Cell x={1200} y={700} label="COURIER"><C.Courier height={H} /></Cell>
      <Cell x={1500} y={700} label="SEAL"><Soldier id="s1" nvgDown height={H} /></Cell>
      <Cell x={0} y={1320} label="FIGHTER"><C.Fighter seed={0} height={H} /></Cell>
      <Cell x={300} y={1320} label="FIGHTER (MASK)"><C.Fighter seed={1} mask height={H} /></Cell>
      <Cell x={600} y={1320} label="SUPPORTER (FIST)"><C.Fighter seed={2} fist={1} rifle={false} height={H} /></Cell>
      <Cell x={900} y={1320} label="SEAL (TAN)"><Soldier id="s2" skin="tan" height={H} /></Cell>
      {version === "en" && <>
        <Cell x={1200} y={1320} label="OFFICIAL"><EN.Official hair="grey" glasses tie="#2a4a8a" height={H} /></Cell>
        <Cell x={1500} y={1320} label="OFFICIAL"><EN.Official woman hair="blond" suit="#4a3a5a" height={H} /></Cell>
      </>}
    </AbsoluteFill>
  );
};
