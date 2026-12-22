import { AbsoluteFill, Img, random, staticFile } from "remotion";

// English cover (1080x1920 still) in our style: Oswald title (white + yellow #ffcc33, black outline),
// optional typewriter line, and a crop of a clean frame from the final video below it.
export type EnCoverProps = {
  frame: string; // file in public/
  cropTop: number; // y in the source frame where the crop starts
  placeAt: number; // y on the cover where the crop is placed
  bgTop: string;
  bgBottom: string;
  lines: { text: string; size: number; color: "white" | "yellow" }[];
  sub?: string;
  titleTop: number;
  stars?: boolean;
};

const OUTLINE = "#0b0b0b";

export const EnCover: React.FC<EnCoverProps> = ({ frame, cropTop, placeAt, bgTop, bgBottom, lines, sub, titleTop, stars }) => (
  <AbsoluteFill style={{ background: `linear-gradient(${bgTop}, ${bgBottom} ${placeAt + 80}px)` }}>
    {stars &&
      new Array(60).fill(0).map((_, i) => (
        <div key={i} style={{
          position: "absolute", left: random(`x${i}`) * 1080, top: random(`y${i}`) * (placeAt + 40),
          width: 2 + random(`s${i}`) * 4, height: 2 + random(`s${i}`) * 4, borderRadius: 99,
          background: "#fff", opacity: 0.25 + random(`o${i}`) * 0.6,
        }} />
      ))}
    <div style={{
      position: "absolute", left: 0, top: placeAt, width: 1080, height: 1920 - placeAt, overflow: "hidden",
      WebkitMaskImage: "linear-gradient(transparent, #000 140px)", maskImage: "linear-gradient(transparent, #000 140px)",
    }}>
      <Img src={staticFile(frame)} style={{ position: "absolute", left: 0, top: -cropTop, width: 1080, height: 1920 }} />
    </div>
    <div style={{ position: "absolute", top: titleTop, width: "100%", textAlign: "center", fontFamily: "Oswald", fontWeight: 700 }}>
      {lines.map((l, i) => (
        <div key={i} style={{
          fontSize: l.size, lineHeight: 1.08, textTransform: "uppercase", letterSpacing: 1,
          color: l.color === "yellow" ? "#ffcc33" : "#ffffff",
          WebkitTextStroke: `${Math.round(l.size / 9)}px ${OUTLINE}`, paintOrder: "stroke fill",
          textShadow: "0 8px 0 rgba(0,0,0,0.35)",
        }}>{l.text}</div>
      ))}
      {sub && (
        <div style={{ marginTop: 34, fontFamily: "Special Elite", fontWeight: 400, fontSize: 50, color: "#e9e1c8", letterSpacing: 2 }}>{sub}</div>
      )}
    </div>
  </AbsoluteFill>
);

export const putinCover: EnCoverProps = {
  frame: "cover-frames/putin-en.jpg", cropTop: 470, placeAt: 760, bgTop: "#1d1233", bgBottom: "#4a2b55",
  stars: true, titleTop: 230,
  lines: [
    { text: "From KGB Officer", size: 104, color: "white" },
    { text: "to Ruler of Russia", size: 104, color: "white" },
    { text: "25+ Years", size: 200, color: "yellow" },
  ],
};

export const erdoganCover: EnCoverProps = {
  frame: "cover-frames/erdogan-en.jpg", cropTop: 470, placeAt: 880, bgTop: "#0d1730", bgBottom: "#1c2d52",
  stars: false, titleTop: 345,
  lines: [
    { text: "From Street Seller", size: 112, color: "white" },
    { text: "to President", size: 168, color: "yellow" },
  ],
  sub: "ISTANBUL, 1954",
};

export const binladenCover: EnCoverProps = {
  frame: "cover-frames/binladen-en.jpg", cropTop: 380, placeAt: 720, bgTop: "#141c26", bgBottom: "#2e3a48",
  stars: false, titleTop: 250,
  lines: [
    { text: "The World's", size: 112, color: "white" },
    { text: "Most Wanted", size: 176, color: "yellow" },
  ],
  sub: "ABBOTTABAD, 2011",
};

export const ceausescuCover: EnCoverProps = {
  frame: "cover-frames/ceausescu-en.jpg", cropTop: 230, placeAt: 760, bgTop: "#1a1416", bgBottom: "#3a1e22",
  stars: false, titleTop: 250,
  lines: [
    { text: "All-Powerful…", size: 120, color: "white" },
    { text: "Dead in 4 Days", size: 156, color: "yellow" },
  ],
  sub: "BUCHAREST, 1989",
};

export const hitlerCover: EnCoverProps = {
  frame: "cover-frames/hitler-en.jpg", cropTop: 360, placeAt: 700, bgTop: "#1a1210", bgBottom: "#4a2414",
  stars: false, titleTop: 240,
  lines: [
    { text: "The Rejected Painter", size: 100, color: "white" },
    { text: "Who Burned the World", size: 96, color: "yellow" },
  ],
  sub: "1889 – 1945",
};
