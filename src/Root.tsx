import "./index.css";
import "./fonts";
import { Composition, Still } from "remotion";
import { binladenCover, ceausescuCover, EnCover, erdoganCover, hitlerCover, putinCover } from "./covers/EnCover";
import { BinLadenCastSheet } from "./en-binladen/CastSheet";
import { CeausescuCastSheet } from "./en-ceausescu/CastSheet";
import { MaduroSplitCover, NapoleonSplitCover, PrigozhinSplitCover, EscobarSplitCover, ChapoSplitCover, AtaturkSplitCover, HashashinSplitCover, BinLadenSplitCover, CeausescuSplitCover, HitlerSplitCover } from "./covers/SplitCoverEN";
import { HitlerPainterCover } from "./covers/HitlerPainterCover";
import { binladenQuestion, ceausescuQuestion, EndQuestion } from "./covers/EndQuestion";
import { HitlerCastSheet } from "./en-hitler/CastSheet";
import { AtaturkCastSheet } from "./en-ataturk/CastSheet";
import { HashashinCastSheet } from "./en-hashashin/CastSheet";
import { MaduroCastSheet } from "./en-maduro/CastSheet";
import { NapoleonCastSheet } from "./en-napoleon/CastSheet";
import { PrigozhinCastSheet } from "./en-prigozhin/CastSheet";
import { EscobarCastSheet } from "./en-escobar/CastSheet";
import { ChapoCastSheet } from "./en-chapo/CastSheet";
import { ChapoEN, CH_FRAMES } from "./en-chapo/Video";
import { EscobarEN, ESC_FRAMES } from "./en-escobar/Video";
import { PrigozhinEN, PRG_FRAMES } from "./en-prigozhin/Video";
import { NapoleonEN, NAP_FRAMES } from "./en-napoleon/Video";
import { MaduroEN, MAD_FRAMES } from "./en-maduro/Video";
import { HashashinEN, HASH_FRAMES } from "./en-hashashin/Video";
import { ATA_FRAMES, AtaturkEN } from "./en-ataturk/Video";
import { HITLER_FRAMES, HitlerEN } from "./en-hitler/Video";
import { CEAU_FRAMES, CeausescuEN } from "./en-ceausescu/Video";
import { BinLadenEN, BL_FRAMES } from "./en-binladen/Video";
import { Demo, demoSchema } from "./demo/Demo";

// Every video = one <Composition>. Add yours below (import it, give it an id, size, fps and length).
export const RemotionRoot: React.FC = () => (
  <>
    {/* Vertical reel 1080x1920, 30fps, 8 s */}
    <Composition id="Demo" component={Demo} width={1080} height={1920} fps={30} durationInFrames={240}
      defaultProps={demoSchema} />
    {/* Same scene, horizontal 1920x1080 (YouTube) */}
    <Composition id="Demo-Wide" component={Demo} width={1920} height={1080} fps={30} durationInFrames={240}
      defaultProps={demoSchema} />
    {/* English covers (stills) */}
    <Still id="Putin-EN-Cover" component={EnCover} width={1080} height={1920} defaultProps={putinCover} />
    <Still id="Erdogan-EN-Cover" component={EnCover} width={1080} height={1920} defaultProps={erdoganCover} />
    <Still id="BinLaden-EN-Cover" component={EnCover} width={1080} height={1920} defaultProps={binladenCover} />
    <Still id="Ceausescu-EN-Cover" component={EnCover} width={1080} height={1920} defaultProps={ceausescuCover} />
    <Still id="BinLaden-EN-EndQ" component={EndQuestion} width={1080} height={1920} defaultProps={binladenQuestion} />
    <Still id="Ceausescu-EN-EndQ" component={EndQuestion} width={1080} height={1920} defaultProps={ceausescuQuestion} />
    <Still id="Hitler-EN-PainterCover" component={HitlerPainterCover} width={1080} height={1920} />
    <Still id="Hitler-EN-SplitCover" component={HitlerSplitCover} width={1080} height={1920} />
    <Still id="Ceausescu-EN-SplitCover" component={CeausescuSplitCover} width={1080} height={1920} />
    <Still id="Hashashin-EN-SplitCover" component={HashashinSplitCover} width={1080} height={1920} />
    <Still id="Maduro-EN-SplitCover" component={MaduroSplitCover} width={1080} height={1920} />
    <Still id="Napoleon-EN-SplitCover" component={NapoleonSplitCover} width={1080} height={1920} />
    <Still id="Chapo-EN-SplitCover" component={ChapoSplitCover} width={1080} height={1920} />
    <Still id="Escobar-EN-SplitCover" component={EscobarSplitCover} width={1080} height={1920} />
    <Still id="Prigozhin-EN-SplitCover" component={PrigozhinSplitCover} width={1080} height={1920} />
    <Still id="Ataturk-EN-SplitCover" component={AtaturkSplitCover} width={1080} height={1920} />
    <Still id="BinLaden-EN-HookCover" component={BinLadenSplitCover} width={1080} height={1920} defaultProps={{ title: ["$25 Million Bounty…", "Hiding in Plain Sight"] as [string, string], sizes: [88, 94] as [number, number] }} />
    <Still id="Ceausescu-EN-HookCover" component={CeausescuSplitCover} width={1080} height={1920} defaultProps={{ title: ["100,000 Cheered Him…", "4 Days Later: Shot"] as [string, string], sizes: [88, 108] as [number, number] }} />
    <Still id="BinLaden-EN-SplitCover" component={BinLadenSplitCover} width={1080} height={1920} />
    <Still id="Hitler-EN-Cover" component={EnCover} width={1080} height={1920} defaultProps={hitlerCover} />
    {/* Bin Laden (English) */}
    <Composition id="BinLaden-EN-YT" component={BinLadenEN} width={1080} height={1920} fps={30} durationInFrames={BL_FRAMES} defaultProps={{ withAudio: true }} />
    <Still id="BinLaden-EN-Cast" component={BinLadenCastSheet} width={1800} height={1960} defaultProps={{ version: "en" as const }} />
    <Composition id="Ceausescu-EN-YT" component={CeausescuEN} width={1080} height={1920} fps={30} durationInFrames={CEAU_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="Hitler-EN-YT" component={HitlerEN} width={1080} height={1920} fps={30} durationInFrames={HITLER_FRAMES} defaultProps={{ withAudio: true }} />
    <Still id="Hitler-EN-Cast" component={HitlerCastSheet} width={1800} height={1960} defaultProps={{ version: "en" as const }} />
    <Still id="Hitler-FA-Cast" component={HitlerCastSheet} width={1800} height={1960} defaultProps={{ version: "fa" as const }} />
    <Still id="Ceausescu-EN-Cast" component={CeausescuCastSheet} width={1800} height={1960} defaultProps={{ version: "en" as const }} />
    <Still id="Ceausescu-FA-Cast" component={CeausescuCastSheet} width={1800} height={1960} defaultProps={{ version: "fa" as const }} />
    <Composition id="Ataturk-EN-YT" component={AtaturkEN} width={1080} height={1920} fps={30} durationInFrames={ATA_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="Hashashin-EN-YT" component={HashashinEN} width={1080} height={1920} fps={30} durationInFrames={HASH_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="Maduro-EN-YT" component={MaduroEN} width={1080} height={1920} fps={30} durationInFrames={MAD_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="Napoleon-EN-YT" component={NapoleonEN} width={1080} height={1920} fps={30} durationInFrames={NAP_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="Prigozhin-EN-YT" component={PrigozhinEN} width={1080} height={1920} fps={30} durationInFrames={PRG_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="Escobar-EN-YT" component={EscobarEN} width={1080} height={1920} fps={30} durationInFrames={ESC_FRAMES} defaultProps={{ withAudio: true }} />
    <Composition id="Chapo-EN-YT" component={ChapoEN} width={1080} height={1920} fps={30} durationInFrames={CH_FRAMES} defaultProps={{ withAudio: true }} />
    <Still id="Chapo-EN-Cast" component={ChapoCastSheet} width={1800} height={1340} />
    <Still id="Escobar-EN-Cast" component={EscobarCastSheet} width={1800} height={1960} />
    <Still id="Prigozhin-EN-Cast" component={PrigozhinCastSheet} width={1800} height={1960} />
    <Still id="Napoleon-EN-Cast" component={NapoleonCastSheet} width={1800} height={1960} />
    <Still id="Maduro-EN-Cast" component={MaduroCastSheet} width={1800} height={1960} defaultProps={{ version: "en" as const }} />
    <Still id="Maduro-FA-Cast" component={MaduroCastSheet} width={1800} height={1960} defaultProps={{ version: "fa" as const }} />
    <Still id="Hashashin-EN-Cast" component={HashashinCastSheet} width={1800} height={1960} defaultProps={{ version: "en" as const }} />
    <Still id="Hashashin-FA-Cast" component={HashashinCastSheet} width={1800} height={1960} defaultProps={{ version: "fa" as const }} />
    <Still id="Ataturk-EN-Cast" component={AtaturkCastSheet} width={1800} height={1960} defaultProps={{ version: "en" as const }} />
    <Still id="Ataturk-FA-Cast" component={AtaturkCastSheet} width={1800} height={1960} defaultProps={{ version: "fa" as const }} />
    <Still id="BinLaden-FA-Cast" component={BinLadenCastSheet} width={1800} height={1960} defaultProps={{ version: "fa" as const }} />
    {/* your videos */}
  </>
);
