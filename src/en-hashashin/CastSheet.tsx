import React from "react";
import { AbsoluteFill } from "remotion";
import * as EN from "./cast";
import * as FA from "./_ref/HashashinCast";

const H = 560;

// Cast sheet for the English Hashashin video. version="fa" shows the Persian V14 cast in the same layout, for comparison.
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 300, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: H, overflow: "hidden" }}>{children}</div>
    <div style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: 26, color: "#2a1f18", marginTop: 8, lineHeight: 1.1 }}>{label}</div>
  </div>
);
export const HashashinCastSheet: React.FC<{ version: "en" | "fa" }> = ({ version }) => {
  const en = version === "en";
  const C = en ? EN : FA;
  return (
    <AbsoluteFill style={{ background: en ? "linear-gradient(180deg,#e6e9ee,#c9d0d9)" : "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
      <div style={{ position: "absolute", top: 18, width: "100%", textAlign: "center", fontFamily: "Oswald", fontWeight: 700, fontSize: 44, color: "#1d1512" }}>
        {en ? "ENGLISH CAST (NEW)" : "PERSIAN CAST (REFERENCE)"}
      </div>
      <Cell x={0} y={80} label="HASSAN-I SABBAH"><C.Hassan height={H} /></Cell>
      <Cell x={300} y={80} label="HASSAN · BOOK"><C.Hassan book mood="neutral" height={H} /></Cell>
      <Cell x={600} y={80} label="NIZAM AL-MULK"><C.Nizam scroll height={H} /></Cell>
      <Cell x={900} y={80} label="SULTAN SANJAR"><C.Sanjar height={H} /></Cell>
      <Cell x={1200} y={80} label="SANJAR · NIGHT"><C.Sanjar bed mood="scared" height={H} /></Cell>
      <Cell x={1500} y={80} label="HULAGU KHAN"><C.Hulagu height={H} /></Cell>
      <Cell x={0} y={700} label="FIDA'I"><C.Fidai seed={0} height={H} /></Cell>
      <Cell x={300} y={700} label="FIDA'I"><C.Fidai seed={1} dagger={false} height={H} /></Cell>
      <Cell x={600} y={700} label="FIDA'I · DISGUISED"><C.Fidai disguise height={H} /></Cell>
      <Cell x={900} y={700} label="SELJUK GUARD"><C.Guard seed={0} height={H} /></Cell>
      <Cell x={1200} y={700} label="SELJUK GUARD"><C.Guard seed={1} spear={false} height={H} /></Cell>
      <Cell x={1500} y={700} label="QADI (JUDGE)"><C.Qadi height={H} /></Cell>
      <Cell x={450} y={1320} label="MONGOL SOLDIER"><C.Mongol seed={0} height={H} /></Cell>
      <Cell x={750} y={1320} label="MONGOL SOLDIER"><C.Mongol seed={1} bow={false} height={H} /></Cell>
      <Cell x={1050} y={1320} label="MONGOL SOLDIER"><C.Mongol seed={2} height={H} /></Cell>
    </AbsoluteFill>
  );
};
