import { Composition } from "remotion";
import { DemoVideo } from "./DemoVideo";
import { TomyaVideo, TomyaVideoInstrumental, TOTAL_DURATION } from "./TomyaVideo";
import { TikTokVideo, TikTokVideoInstrumental, TIKTOK_DURATION } from "./TikTokVideo";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="DemoVideo"
        component={DemoVideo}
        durationInFrames={150}
        width={1920}
        height={1080}
        fps={30}
        defaultProps={{}}
      />
      <Composition
        id="TomyaFinalIA"
        component={TomyaVideo}
        durationInFrames={TOTAL_DURATION}
        width={1920}
        height={1080}
        fps={30}
        defaultProps={{ includeVoiceover: true }}
      />
      <Composition
        id="TomyaInstrumental"
        component={TomyaVideoInstrumental}
        durationInFrames={TOTAL_DURATION}
        width={1920}
        height={1080}
        fps={30}
        defaultProps={{}}
      />
      <Composition
        id="TikTokTomya"
        component={TikTokVideo}
        durationInFrames={TIKTOK_DURATION}
        width={1080}
        height={1920}
        fps={30}
        defaultProps={{}}
      />
      <Composition
        id="TikTokInstrumental"
        component={TikTokVideoInstrumental}
        durationInFrames={TIKTOK_DURATION}
        width={1080}
        height={1920}
        fps={30}
        defaultProps={{}}
      />
    </>
  );
};
