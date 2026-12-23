import React from "react";
import { AbsoluteFill } from "remotion";

// End-of-video engagement question, rendered as a transparent PNG and laid over the last seconds of a video that is
// already voiced (newer videos have the narrator ask it). Sits above the captions (which are at the bottom).
export type EndQuestionProps = { lines: [string, string]; sub?: string };

export const EndQuestion: React.FC<EndQuestionProps> = ({ lines, sub = "Tell us in the comments" }) => (
  <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center" }}>
    <div style={{ marginTop: 560, width: 940, background: "rgba(16,12,10,0.86)", border: "8px solid #ffcc33", borderRadius: 40,
      padding: "46px 40px 40px", textAlign: "center", fontFamily: "Oswald", fontWeight: 700, textTransform: "uppercase", boxShadow: "0 18px 0 rgba(0,0,0,0.45)" }}>
      <div style={{ fontSize: 92, lineHeight: 1.08, color: "#fff", WebkitTextStroke: "10px #000", paintOrder: "stroke fill" }}>{lines[0]}</div>
      <div style={{ fontSize: 104, lineHeight: 1.08, color: "#ffcc33", WebkitTextStroke: "10px #000", paintOrder: "stroke fill" }}>{lines[1]}</div>
      <div style={{ marginTop: 26, display: "inline-flex", alignItems: "center", gap: 18, background: "#e2372b", border: "5px solid #000", borderRadius: 18,
        padding: "4px 30px", fontSize: 48, color: "#fff", letterSpacing: 2 }}>
        {sub}
        <svg width={46} height={46} viewBox="0 0 46 46"><path d="M 23 4 V 36 M 9 24 L 23 40 L 37 24" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
    </div>
  </AbsoluteFill>
);

export const binladenQuestion: EndQuestionProps = { lines: ["Did Pakistan know", "he was there?"] };
export const ceausescuQuestion: EndQuestionProps = { lines: ["Was it justice…", "or revenge?"] };
