import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { IntroScene } from "./scenes/IntroScene";
import { PresentationScene } from "./scenes/PresentationScene";
import { AutomationScene } from "./scenes/AutomationScene";
import { ManagementScene } from "./scenes/ManagementScene";
import { PaymentScene } from "./scenes/PaymentScene";
import { BenefitsScene } from "./scenes/BenefitsScene";
import { ConclusionScene } from "./scenes/ConclusionScene";
import { Background } from "./components/Background";

// Durées des scènes en frames (30 fps)
const SCENE_DURATIONS = {
  intro: 460,
  presentation: 430,
  automation: 490,
  management: 460,
  payment: 460,
  benefits: 460,
  conclusion: 390,
};

// Calculer les positions de départ
const SCENE_STARTS = {
  intro: 0,
  presentation: SCENE_DURATIONS.intro,
  automation: SCENE_DURATIONS.intro + SCENE_DURATIONS.presentation,
  management: SCENE_DURATIONS.intro + SCENE_DURATIONS.presentation + SCENE_DURATIONS.automation,
  payment: SCENE_DURATIONS.intro + SCENE_DURATIONS.presentation + SCENE_DURATIONS.automation + SCENE_DURATIONS.management,
  benefits: SCENE_DURATIONS.intro + SCENE_DURATIONS.presentation + SCENE_DURATIONS.automation + SCENE_DURATIONS.management + SCENE_DURATIONS.payment,
  conclusion: SCENE_DURATIONS.intro + SCENE_DURATIONS.presentation + SCENE_DURATIONS.automation + SCENE_DURATIONS.management + SCENE_DURATIONS.payment + SCENE_DURATIONS.benefits,
};

export const TOTAL_DURATION = Object.values(SCENE_DURATIONS).reduce((a, b) => a + b, 0);

// Props pour contrôler le mode
interface TomyaVideoProps {
  includeVoiceover?: boolean;
}

// Composant pour le volume dynamique de la musique (ducking lissé)
const BackgroundMusic: React.FC<{ withVoice: boolean }> = ({ withVoice }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  // Fade in au début (2.5 secondes)
  const fadeInDuration = fps * 2.5;
  const fadeIn = interpolate(frame, [0, fadeInDuration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade out à la fin (3.5 secondes)
  const fadeOutStart = durationInFrames - fps * 3.5;
  const fadeOut = interpolate(frame, [fadeOutStart, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Points de transition entre les scènes
  const transitionPoints = [
    SCENE_STARTS.presentation,
    SCENE_STARTS.automation,
    SCENE_STARTS.management,
    SCENE_STARTS.payment,
    SCENE_STARTS.benefits,
    SCENE_STARTS.conclusion,
  ];

  // Ducking lissé avec interpolation douce (60 frames = 2 secondes)
  const transitionWindow = 60;

  // Calculer le volume de ducking de manière fluide
  let duckingVolume = withVoice ? 0.15 : 0.7; // Volume bas quand voix, haut sinon (réduit de 10%)

  if (withVoice) {
    // Pour chaque point de transition, créer une courbe douce
    for (const point of transitionPoints) {
      if (frame >= point - transitionWindow && frame <= point + transitionWindow) {
        // Courbe en cloche centrée sur le point de transition
        const distance = Math.abs(frame - point);
        const transitionFactor = interpolate(
          distance,
          [0, transitionWindow],
          [1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        // Volume monte à 0.5 au centre de la transition (réduit de 10%)
        duckingVolume = 0.15 + (0.35 * transitionFactor);
        break;
      }
    }
  }

  // Appliquer les fades
  const finalVolume = duckingVolume * fadeIn * fadeOut;

  return (
    <Audio
      src={staticFile("audio/background-music.mp3")}
      volume={finalVolume}
    />
  );
};

// Composant principal avec voix
export const TomyaVideo: React.FC<TomyaVideoProps> = ({ includeVoiceover = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      {/* Background animé */}
      <Background frame={frame} fps={fps} />

      {/* Musique de fond avec ducking lissé */}
      <BackgroundMusic withVoice={includeVoiceover} />

      {/* Voice-over avec volume +20% et vitesse 1.05x */}
      {includeVoiceover && (
        <Audio
          src={staticFile("audio/voiceover.mp3")}
          volume={1.2}
          playbackRate={1.05}
        />
      )}

      {/* Scènes */}
      <Sequence from={SCENE_STARTS.intro} durationInFrames={SCENE_DURATIONS.intro}>
        <IntroScene />
      </Sequence>

      <Sequence from={SCENE_STARTS.presentation} durationInFrames={SCENE_DURATIONS.presentation}>
        <PresentationScene />
      </Sequence>

      <Sequence from={SCENE_STARTS.automation} durationInFrames={SCENE_DURATIONS.automation}>
        <AutomationScene />
      </Sequence>

      <Sequence from={SCENE_STARTS.management} durationInFrames={SCENE_DURATIONS.management}>
        <ManagementScene />
      </Sequence>

      <Sequence from={SCENE_STARTS.payment} durationInFrames={SCENE_DURATIONS.payment}>
        <PaymentScene />
      </Sequence>

      <Sequence from={SCENE_STARTS.benefits} durationInFrames={SCENE_DURATIONS.benefits}>
        <BenefitsScene />
      </Sequence>

      <Sequence from={SCENE_STARTS.conclusion} durationInFrames={SCENE_DURATIONS.conclusion}>
        <ConclusionScene />
      </Sequence>
    </AbsoluteFill>
  );
};

// Version instrumentale (sans voix)
export const TomyaVideoInstrumental: React.FC = () => {
  return <TomyaVideo includeVoiceover={false} />;
};
