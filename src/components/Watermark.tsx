import { AbsoluteFill, Img, staticFile } from "remotion";

// TheClippedHistory watermark. Put <Watermark /> as the last child of a composition.
// variant: "h-color" | "h-white" | "s-color" | "s-white" (files in public/brand/)
export const Watermark: React.FC<{
  variant?: "h-color" | "h-white" | "s-color" | "s-white";
  width?: number;
  opacity?: number;
  position?: "top" | "bottom";
  margin?: number;
}> = ({ variant = "h-color", width = 560, opacity = 0.85, position = "top", margin = 110 }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: position === "top" ? "flex-start" : "flex-end", pointerEvents: "none" }}>
    <Img src={staticFile(`brand/watermark-${variant}.png`)} style={{ width, opacity, [position === "top" ? "marginTop" : "marginBottom"]: margin }} />
  </AbsoluteFill>
);
