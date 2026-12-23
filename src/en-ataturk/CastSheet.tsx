import React from "react";
import { AbsoluteFill } from "remotion";
import * as EN from "./cast";
import * as FA from "./_ref/AtaturkCast";

const H = 560;

// Cast sheet for the English Atatürk video. version="fa" shows the Persian V13 cast in the same layout, for comparison.
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 300, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: H, overflow: "hidden" }}>{children}</div>
    <div style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: 26, color: "#2a1f18", marginTop: 8, lineHeight: 1.1 }}>{label}</div>
  </div>
);
export const AtaturkCastSheet: React.FC<{ version: "en" | "fa" }> = ({ version }) => {
  const en = version === "en";
  const C = (en ? EN : FA) as typeof EN & typeof FA;
  const Teacher = en ? EN.Teacher : FA.Hoca;
  return (
    <AbsoluteFill style={{ background: en ? "linear-gradient(180deg,#e6e9ee,#c9d0d9)" : "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
      <div style={{ position: "absolute", top: 18, width: "100%", textAlign: "center", fontFamily: "Oswald", fontWeight: 700, fontSize: 44, color: "#1d1512" }}>
        {en ? "ENGLISH CAST (NEW)" : "PERSIAN CAST (REFERENCE)"}
      </div>
      <Cell x={0} y={80} label="KEMAL · BOY"><C.Kemal variant="boy" mood="smile" height={H} /></Cell>
      <Cell x={300} y={80} label="KEMAL · CADET"><C.Kemal variant="cadet" mood="neutral" height={H} /></Cell>
      <Cell x={600} y={80} label="KEMAL · GALLIPOLI"><C.Kemal variant="officer" binoculars height={H} /></Cell>
      <Cell x={900} y={80} label="KEMAL · 1919–22"><C.Kemal variant="kalpak" height={H} /></Cell>
      <Cell x={1200} y={80} label="KEMAL · PRESIDENT"><C.Kemal variant="suit" mood="smile" height={H} /></Cell>
      <Cell x={1500} y={80} label="KEMAL · HAT"><C.Kemal variant="suit" hat="panama" wave={0.7} height={H} /></Cell>
      <Cell x={0} y={700} label="SULTAN MEHMED VI"><C.Sultan height={H} /></Cell>
      <Cell x={300} y={700} label="MATHS TEACHER"><Teacher wave={0.4} height={H} /></Cell>
      <Cell x={600} y={700} label="OTTOMAN SOLDIER"><C.Askar seed={0} height={H} /></Cell>
      <Cell x={900} y={700} label="OTTOMAN SOLDIER"><C.Askar seed={1} rifle={false} height={H} /></Cell>
      <Cell x={1200} y={700} label="BRITISH SOLDIER"><C.Tommy seed={0} height={H} /></Cell>
      <Cell x={1500} y={700} label="ANZAC"><C.Tommy anzac seed={1} height={H} /></Cell>
      <Cell x={0} y={1320} label="GREEK SOLDIER"><C.Greek seed={0} height={H} /></Cell>
      <Cell x={300} y={1320} label="TURKISH MAN"><C.Turk seed={0} height={H} /></Cell>
      <Cell x={600} y={1320} label="TURKISH MAN · HAT"><C.Turk seed={1} hat="fedora" height={H} /></Cell>
      <Cell x={900} y={1320} label="TURKISH WOMAN"><C.Turk kind="woman" seed={0} height={H} /></Cell>
      <Cell x={1200} y={1320} label="WOMAN · 1930s"><C.Turk kind="woman" modern seed={1} mood="smile" height={H} /></Cell>
      <Cell x={1500} y={1320} label="TURKISH FLAG"><svg width={280} height={H} viewBox="-20 -40 300 560"><C.TRFlag w={240} t={0.5} /></svg></Cell>
    </AbsoluteFill>
  );
};
