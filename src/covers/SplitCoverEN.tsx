import React from "react";
import { AbsoluteFill } from "remotion";
import { BinLaden } from "../en-binladen/cast";
import { Ceausescu, RomaniaFlag } from "../en-ceausescu/cast";
import { Hitler } from "../en-hitler/cast";
import { Kemal, Sultan, TRFlag } from "../en-ataturk/cast";
import { Fidai, Sanjar } from "../en-hashashin/cast";
import { Alamut, Khanjar } from "../en-hashashin/props";
import { Maduro } from "../en-maduro/cast";
import { Caracas, NYSkyline } from "../en-maduro/props";
import { Napoleon } from "../en-napoleon/cast";
import { Crown, RockIsland } from "../en-napoleon/props";
import { Fireball, Flames, Painting, Reichstag, WCDefs } from "../en-hitler/props";

// The house split cover (as on the Persian covers): 1080x1920, diagonal split with a gold line, warm glow in the middle,
// two big characters (then / now), a two-line title (white, then big yellow, thick black outline) and a red label.
// English: Oswald, upper case. Everything that matters sits inside the 4:5 grid crop (y 285–1635).
export const SplitCoverEN: React.FC<{
  id: string; left: [string, string, string]; right: [string, string, string]; target?: "left" | "right";
  title: [string, string]; sizes?: [number, number]; label: string; back?: React.ReactNode; charLeft: React.ReactNode; charRight: React.ReactNode;
}> = ({ id, left, right, target, title, sizes = [104, 140], label, back, charLeft, charRight }) => (
  <AbsoluteFill style={{ background: "#120c0a", overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id={`${id}L`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={left[0]} /><stop offset="0.55" stopColor={left[1]} /><stop offset="1" stopColor={left[2]} /></linearGradient>
        <linearGradient id={`${id}R`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={right[0]} /><stop offset="0.55" stopColor={right[1]} /><stop offset="1" stopColor={right[2]} /></linearGradient>
        <radialGradient id={`${id}G`} cx="540" cy="1050" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff2c8" stopOpacity="0.25" /><stop offset="1" stopColor="#fff2c8" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${id}T`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0.45" /><stop offset="1" stopColor="#000" stopOpacity="0" /></linearGradient>
        <clipPath id={`${id}cl`}><path d="M 0 0 L 640 0 L 440 1920 L 0 1920 Z" /></clipPath>
        <clipPath id={`${id}cr`}><path d="M 640 0 L 1080 0 L 1080 1920 L 440 1920 Z" /></clipPath>
      </defs>
      <rect width={1080} height={1920} fill={`url(#${id}L)`} />
      <path d="M 640 0 L 1080 0 L 1080 1920 L 440 1920 Z" fill={`url(#${id}R)`} />
      {back}
      <rect width={1080} height={1920} fill={`url(#${id}G)`} />
      {target && (
        <g transform={`translate(${target === "left" ? 290 : 800} 1060)`} fill="none" stroke="#e2372b" opacity={0.8}>
          <circle r={300} strokeWidth={10} /><circle r={200} strokeWidth={8} />
          <path d="M -360 0 H -230 M 230 0 H 360 M 0 -360 V -230 M 0 230 V 360" strokeWidth={10} />
        </g>
      )}
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 263) % 1080} cy={300 + ((i * 397) % 1500)} r={2 + (i % 4)} fill="#fff" opacity={0.18} />)}
      {/* bright light rays from behind the right-hand character, like the Persian covers */}
      <g clipPath={`url(#${id}cr)`} opacity={0.16}>{Array.from({ length: 9 }, (_, i) => { const a0 = -Math.PI * 0.95 + i * 0.24; return <path key={i} d={`M 790 1250 L ${790 + Math.cos(a0) * 1800} ${1250 + Math.sin(a0) * 1800} L ${790 + Math.cos(a0 + 0.1) * 1800} ${1250 + Math.sin(a0 + 0.1) * 1800} Z`} fill="#fff" />; })}</g>
      <rect width={1080} height={700} fill={`url(#${id}T)`} />
    </svg>
    {charLeft}
    {charRight}
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <path d="M 640 0 L 440 1920" stroke="#ffd36a" strokeWidth={10} opacity={0.95} />
    </svg>
    
    <div style={{ position: "absolute", top: 320, left: 0, right: 0, textAlign: "center", fontFamily: "Oswald", fontWeight: 700, textTransform: "uppercase",
      WebkitTextStroke: "16px #000", paintOrder: "stroke fill", lineHeight: 1.08, textShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>
      <div style={{ fontSize: sizes[0], color: "#fff" }}>{title[0]}</div>
      <div style={{ fontSize: sizes[1], color: "#ffcc33" }}>{title[1]}</div>
    </div>
    <div style={{ position: "absolute", bottom: 330, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: 52, color: "#fff", background: "#e2372b", padding: "4px 36px", borderRadius: 18, border: "5px solid #000", letterSpacing: 2 }}>{label}</div>
    </div>
  </AbsoluteFill>
);

const ch = (x: number, top: number, h: number, el: React.ReactNode) => <div style={{ position: "absolute", left: x - h / 4, top }}>{el}</div>;

// Hitler: the would-be painter in warm Vienna light | the dictator under a burning sky over the Reichstag
export const HitlerSplitCover: React.FC = () => (
  <SplitCoverEN id="hc" left={["#7a4e26", "#d8984a", "#f6d898"]} right={["#3a0606", "#a01a10", "#f0581a"]}
    title={["Wanted to Paint…", "Burned the World"]} sizes={[100, 118]} label="ADOLF HITLER · 1889–1945"
    back={<g>
      <WCDefs />
      <g clipPath="url(#hccr)">
        <g opacity={0.55}><Reichstag x={830} y={1380} s={0.75} ruin={0.6} night /></g>
        <Flames x={440} y={1640} w={700} h={260} t={0.4} />
        {Array.from({ length: 36 }, (_, i) => <circle key={i} cx={600 + ((i * 131) % 480)} cy={300 + ((i * 397) % 1400)} r={3 + (i % 3)} fill="#ffb03a" opacity={0.6} />)}
      </g>
      <g clipPath="url(#hccl)">
        <Painting x={230} y={760} w={300} kind="karlskirche" frame="gold" rot={-7} />
        <path d="M 140 900 L 80 1620 M 330 900 L 400 1620" stroke="#6a4a2a" strokeWidth={16} />
      </g>
    </g>}
    charLeft={ch(250, 880, 1180, <Hitler variant="young" look={0.6} height={1180} />)}
    charRight={ch(800, 800, 1300, <Hitler variant="leader" mood="angry" cap look={-0.6} height={1300} />)}
  />
);

// Ceaușescu: all-powerful under the flag | four days later, at the trial in the snow
export const CeausescuSplitCover: React.FC<{ title?: [string, string]; sizes?: [number, number] }> = ({ title = ["All-Powerful…", "Dead in 4 Days"], sizes = [110, 140] }) => (
  <SplitCoverEN id="cc" left={["#5a0a10", "#b81e22", "#ee6a4a"]} right={["#0c1a34", "#2a4a78", "#9ab8dc"]}
    title={title} sizes={sizes} label="ROMANIA, DECEMBER 1989"
    back={<g>
      <g clipPath="url(#cccl)"><g transform="translate(40 640)"><RomaniaFlag w={440} t={0.3} /></g></g>
      <g clipPath="url(#cccr)">{Array.from({ length: 70 }, (_, i) => <circle key={i} cx={460 + ((i * 97) % 620)} cy={260 + ((i * 271) % 1500)} r={3 + (i % 4)} fill="#fff" opacity={0.75} />)}</g>
    </g>}
    charLeft={ch(260, 820, 1250, <Ceausescu variant="leader" mood="smile" look={0.5} height={1250} />)}
    charRight={ch(800, 820, 1250, <Ceausescu variant="trial" mood="scared" look={-0.5} height={1250} />)}
  />
);

// Bin Laden: the young student in warm sand | the hunted leader in the cold night, inside the target
export const BinLadenSplitCover: React.FC<{ title?: [string, string]; sizes?: [number, number] }> = ({ title = ["The World's", "Most Wanted"], sizes = [112, 150] }) => (
  <SplitCoverEN id="bc" left={["#7a4a1e", "#dc9a48", "#f8dca0"]} right={["#08142a", "#1a3a5e", "#3e7088"]} target="right"
    title={title} sizes={sizes} label="ABBOTTABAD, 2011"
    back={<g clipPath="url(#bccr)">{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={460 + ((i * 97) % 620)} cy={260 + ((i * 271) % 900)} r={2 + (i % 3)} fill="#fff" opacity={0.8} />)}</g>}
    charLeft={ch(260, 860, 1200, <BinLaden variant="student" mood="smile" look={0.5} height={1200} />)}
    charRight={ch(800, 800, 1300, <BinLaden variant="leader" mood="stern" look={-0.5} height={1300} />)}
  />
);

// Atatürk: the last Sultan of a 600-year empire on his gold throne | the soldier in the kalpak under the new flag at dawn
export const AtaturkSplitCover: React.FC = () => (
  <SplitCoverEN id="ac" left={["#3a0a0c", "#7a1a1a", "#c8903a"]} right={["#2a1a3a", "#c85a2a", "#f8c87a"]}
    title={["A 600-Year Empire…", "Ended by One Man"]} sizes={[96, 124]} label="MUSTAFA KEMAL ATATÜRK"
    back={<g>
      <g clipPath="url(#accl)">
        <g transform="translate(250 1560)">
          <path d="M -230 0 V -420 Q -230 -720 0 -770 Q 230 -720 230 -420 V 0 Z" fill="#c8a040" stroke="#1d1512" strokeWidth={8} />
          <path d="M -170 0 V -400 Q -170 -640 0 -680 Q 170 -640 170 -400 V 0 Z" fill="#8a1a20" stroke="#1d1512" strokeWidth={6} />
        </g>
        {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${-60 + i * 190} 1620 V 760 Q ${35 + i * 190} 600 ${130 + i * 190} 760 V 1620`} fill="none" stroke="#c8a040" strokeWidth={8} opacity={0.5} />)}
      </g>
      <g clipPath="url(#accr)"><g transform="translate(700 620)"><TRFlag w={330} t={0.6} /></g></g>
    </g>}
    charLeft={ch(250, 900, 1150, <Sultan mood="scared" look={0.5} height={1150} />)}
    charRight={ch(810, 800, 1300, <Kemal variant="kalpak" mood="stern" look={-0.5} height={1300} />)}
  />
);

export const HashashinSplitCover: React.FC = () => (
  <SplitCoverEN id="hc" left={["#0a0c1e", "#2a2a4a", "#8a7aa0"]} right={["#1a0a0a", "#7a1a14", "#e87a3a"]} target="left"
    title={["They Had No Army…", "Yet Sultans Trembled"]} sizes={[92, 98]} label="THE HASHASHIN"
    back={<g>
      <g clipPath="url(#hccl)">
        {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 137) % 600} cy={300 + ((i * 89) % 700)} r={2 + (i % 3)} fill="#fff" opacity={0.5} />)}
        <circle cx={140} cy={520} r={70} fill="#f4f0d0" opacity={0.9} />
      </g>
      <g clipPath="url(#hccr)"><Alamut x={760} y={1050} s={0.8} night lit={0.9} t={0} /></g>
    </g>}
    charLeft={<>{ch(250, 900, 1150, <Sanjar mood="scared" look={0.6} height={1150} />)}<svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}><Khanjar x={95} y={1150} rot={180} s={1.7} glint={1} /></svg></>}
    charRight={ch(800, 800, 1300, <Fidai mood="stern" wave={0.5} look={-0.5} height={1300} />)}
  />
);

// Maduro: the bus driver under the Caracas sun | the man in blackout goggles before New York at night
export const MaduroSplitCover: React.FC = () => (
  <SplitCoverEN id="mc" left={["#2a6ab0", "#7ab8e0", "#f8dca0"]} right={["#04060e", "#141a30", "#3a3a5a"]} target="right"
    title={["A President…", "Taken at 2 AM"]} sizes={[110, 140]} label="NICOLÁS MADURO"
    back={<g>
      <g clipPath="url(#mccl)"><circle cx={120} cy={560} r={80} fill="#fff4c0" opacity={0.9} /><Caracas y={1500} /></g>
      <g clipPath="url(#mccr)"><NYSkyline y={1500} c="#1a1e30" lit={0.6} /></g>
    </g>}
    charLeft={ch(270, 820, 1200, <Maduro variant="driver" mood="smile" look={0.4} height={1200} />)}
    charRight={ch(800, 780, 1260, <Maduro variant="captured" height={1260} />)}
  />
);

import { Prigozhin as Prig, WagnerFlag } from "../en-prigozhin/cast";
import { Escobar, Villager } from "../en-escobar/cast";
import { Airliner, MoneyPile } from "../en-escobar/props";
import { Chapo } from "../en-chapo/cast";
import { Bulb, Clover } from "../en-chapo/props";
import { HotDogCart, Tank } from "../en-prigozhin/props";

export const NapoleonSplitCover: React.FC = () => (
  <SplitCoverEN id="nc" left={["#a8601a", "#e8a840", "#f8e4b0"]} right={["#04060e", "#1a2440", "#2a4a6a"]}
    title={["Emperor of Europe…", "Died on a Rock"]} sizes={[96, 140]} label="NAPOLEON BONAPARTE"
    back={<g>
      <g clipPath="url(#nccl)"><g transform="translate(300 1000)" opacity={0.3}>{Array.from({ length: 16 }, (_, i) => <path key={i} d="M 0 0 L -60 -1100 L 60 -1100 Z" fill="#fff4c0" transform={`rotate(${i * 22.5})`} />)}</g><Crown x={120} y={760} s={0.8} rot={-14} glint={0.6} /></g>
      <g clipPath="url(#nccr)"><circle cx={960} cy={720} r={55} fill="#f4efe0" opacity={0.9} /><rect x={400} y={1380} width={700} height={600} fill="#13243a" /><RockIsland x={880} y={1400} s={0.75} /></g>
    </g>}
    charLeft={ch(280, 760, 1260, <Napoleon variant="emperor" mood="smile" look={0.3} height={1260} />)}
    charRight={ch(810, 820, 1160, <Napoleon variant="exile" mood="neutral" look={-0.3} height={1160} />)}
  />
);

export const PrigozhinSplitCover: React.FC = () => (
  <SplitCoverEN id="pc" left={["#a8601a", "#e8a840", "#f8e4b0"]} right={["#060608", "#2a1410", "#6a2a14"]}
    title={["Putin's Chef…", "Marched on Moscow"]} sizes={[110, 98]} label="YEVGENY PRIGOZHIN"
    back={<g>
      <g clipPath="url(#pccl)"><g transform="translate(300 1000)" opacity={0.3}>{Array.from({ length: 16 }, (_, i) => <path key={i} d="M 0 0 L -60 -1100 L 60 -1100 Z" fill="#fff4c0" transform={`rotate(${i * 22.5})`} />)}</g><HotDogCart x={170} y={1420} s={0.8} t={0} /></g>
      <g clipPath="url(#pccr)"><g transform="translate(830 640)"><WagnerFlag w={200} t={0.4} /></g><Tank x={880} y={1440} s={0.6} t={0} flag /></g>
    </g>}
    charLeft={ch(280, 780, 1220, <Prig variant="chef" mood="smile" look={0.3} height={1220} />)}
    charRight={ch(800, 800, 1200, <Prig variant="commander" mood="stern" look={-0.3} height={1200} />)}
  />
);

export const EscobarSplitCover: React.FC = () => (
  <SplitCoverEN id="ec" left={["#a8601a", "#e8a840", "#f8e4b0"]} right={["#060608", "#2a1410", "#6a2a14"]}
    title={["Robin Hood…", "or Terrorist?"]} sizes={[130, 130]} label="PABLO ESCOBAR"
    back={<g>
      <g clipPath="url(#eccl)"><g transform="translate(300 1000)" opacity={0.3}>{Array.from({ length: 16 }, (_, i) => <path key={i} d="M 0 0 L -60 -1100 L 60 -1100 Z" fill="#fff4c0" transform={`rotate(${i * 22.5})`} />)}</g><MoneyPile x={240} y={1600} k={1} s={0.7} /></g>
      <g clipPath="url(#eccr)"><Airliner x={860} y={720} s={0.5} fall={0.3} t={0.3} /><Fireball x={900} y={790} k={0.7} s={0.7} /><Flames x={820} y={1500} w={300} h={160} t={0.4} /></g>
    </g>}
    charLeft={<>{ch(110, 1160, 520, <Villager seed={3} kind="kid" mood="smile" wave={0.7} height={520} />)}{ch(290, 760, 1220, <Escobar variant="boss" mood="smile" look={0.3} height={1220} />)}</>}
    charRight={ch(800, 800, 1200, <Escobar variant="fugitive" mood="stern" look={-0.3} height={1200} />)}
  />
);

export const ChapoSplitCover: React.FC = () => (
  <SplitCoverEN id="cc" left={["#0e1a34", "#1c3a6a", "#3a5a8a"]} right={["#0a1a0a", "#1e4a1e", "#4a8a3a"]}
    title={["Escaped Through", "His Shower…"]} sizes={[120, 120]} label="EL CHAPO"
    back={<g>
      <g clipPath="url(#cccl)"><Bulb x={250} y={760} s={1} glow={1} /></g>
      <g clipPath="url(#cccr)"><Clover x={830} y={760} s={1} rot={15} /></g>
    </g>}
    charLeft={ch(290, 800, 1200, <Chapo variant="boss" mood="smile" look={0.3} height={1200} />)}
    charRight={ch(800, 820, 1180, <Chapo variant="inmate" mood="scared" look={-0.3} height={1180} />)}
  />
);
