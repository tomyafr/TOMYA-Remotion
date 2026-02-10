import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";

// Couleurs TOMYA
const COLORS = {
  primary: "#00FFFF",
  dark: "#0A1420",
  darkBlue: "#0C1E2E",
  white: "#FFFFFF",
};

// Configuration SFX - mettre à true quand les fichiers sont disponibles
// Fichiers requis: public/audio/whoosh.mp3 et public/audio/ding.mp3
const SFX_ENABLED = false;

// Durée totale estimée pour le script (~50 secondes de voix + marge)
// Le script fait environ 200 mots, à 1.0x speed = ~80 secondes
// On ajoute 1 seconde de marge à la fin
export const TIKTOK_DURATION = 2500; // ~83 secondes à 30fps

// Timestamps des scènes (en frames, 30fps)
const SCENES = {
  intro: { start: 0, duration: 90 },           // 0-3s: Musique 100%
  question: { start: 90, duration: 180 },       // 3-9s: "Tu gères une autoécole..."
  problemes: { start: 270, duration: 270 },     // 9-18s: Les problèmes quotidiens
  tomya: { start: 540, duration: 120 },         // 18-22s: "C'est là que TOMYA entre en scène"
  automatisation: { start: 660, duration: 240 }, // 22-30s: Automatisation
  resultats: { start: 900, duration: 300 },     // 30-40s: Résultats (DING à ~45s = frame 1350)
  cta: { start: 1200, duration: 300 },          // 40-50s: Call to action
  outro: { start: 1500, duration: 1000 },       // 50s+: Fin avec logo
};

// Points de pause dans la voix (pour le ducking)
const VOICE_PAUSES = [
  { start: 0, end: 90 },      // Intro sans voix
  { start: 270, end: 285 },   // Pause 0.5s
  { start: 540, end: 555 },   // Pause 0.5s
  { start: 900, end: 915 },   // Pause 0.5s
  { start: 1200, end: 1215 }, // Pause 0.5s
  { start: 1500, end: 2500 }, // Outro
];

// Composant pour le background vertical animé
const VerticalBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const gradientRotation = interpolate(frame, [0, 600], [0, 360], {
    extrapolateRight: "extend",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${gradientRotation}deg, ${COLORS.dark} 0%, ${COLORS.darkBlue} 50%, #001828 100%)`,
      }}
    >
      {/* Particules animées */}
      {[...Array(15)].map((_, i) => {
        const baseY = (i * 150) % 1920;
        const x = 100 + (i * 73) % 880;
        const speed = 0.3 + (i % 5) * 0.15;
        const size = 3 + (i % 4) * 2;
        const yOffset = (frame * speed) % 1920;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: (baseY + yOffset) % 1920,
              width: size,
              height: size,
              borderRadius: "50%",
              background: COLORS.primary,
              opacity: 0.3 + (i % 3) * 0.2,
              boxShadow: `0 0 ${size * 3}px ${COLORS.primary}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Composant pour les légendes TikTok
interface CaptionProps {
  text: string;
  highlight?: string;
  delay?: number;
  style?: "default" | "impact" | "question";
}

const TikTokCaption: React.FC<CaptionProps> = ({
  text,
  highlight,
  delay = 0,
  style = "default",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const animatedFrame = frame - delay;
  if (animatedFrame < 0) return null;

  // Animation d'entrée avec spring
  const scale = spring({
    fps,
    frame: animatedFrame,
    config: { damping: 12, stiffness: 100 },
  });

  const opacity = interpolate(animatedFrame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Styles selon le type
  const fontSize = style === "impact" ? 72 : style === "question" ? 64 : 56;
  const fontWeight = style === "impact" ? 900 : 700;

  // Découper le texte pour mettre en évidence certains mots
  let content;
  if (highlight && text.includes(highlight)) {
    const parts = text.split(highlight);
    content = (
      <>
        {parts[0]}
        <span style={{ color: COLORS.primary, textShadow: `0 0 30px ${COLORS.primary}` }}>
          {highlight}
        </span>
        {parts[1]}
      </>
    );
  } else {
    content = text;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        textAlign: "center",
        width: "90%",
        padding: "0 40px",
      }}
    >
      <div
        style={{
          fontFamily: "Arial Black, sans-serif",
          fontSize,
          fontWeight,
          color: COLORS.white,
          textShadow: `
            2px 2px 0 #000,
            -2px -2px 0 #000,
            2px -2px 0 #000,
            -2px 2px 0 #000,
            0 4px 20px rgba(0,0,0,0.8)
          `,
          lineHeight: 1.3,
          letterSpacing: "-1px",
        }}
      >
        {content}
      </div>
    </div>
  );
};

// Composant Logo TOMYA
const TomyaLogo: React.FC<{ size?: number }> = ({ size = 200 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pulse = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.95, 1.05]);
  const glow = interpolate(Math.sin(frame * 0.15), [-1, 1], [20, 40]);

  return (
    <div
      style={{
        fontFamily: "Arial Black, sans-serif",
        fontSize: size,
        fontWeight: 900,
        color: COLORS.primary,
        textShadow: `0 0 ${glow}px ${COLORS.primary}, 0 0 ${glow * 2}px ${COLORS.primary}`,
        transform: `scale(${pulse})`,
        letterSpacing: "8px",
      }}
    >
      TOMYA
    </div>
  );
};

// Composant musique avec ducking dynamique
const BackgroundMusicTikTok: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  // Fade in au début (1 seconde)
  const fadeIn = interpolate(frame, [0, fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade out à la fin (2 secondes)
  const fadeOutStart = durationInFrames - fps * 2;
  const fadeOut = interpolate(frame, [fadeOutStart, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Ducking: 100% intro, 15% voix, 80% pauses
  let baseVolume = 0.15; // Par défaut: voix active

  // Vérifier si on est dans une pause
  for (const pause of VOICE_PAUSES) {
    if (frame >= pause.start && frame <= pause.end) {
      if (pause.start === 0 && pause.end === 90) {
        // Intro: 100%
        baseVolume = 1.0;
      } else {
        // Autres pauses: 80%
        baseVolume = 0.8;
      }
      break;
    }
  }

  // Transitions lisses (30 frames)
  const transitionWindow = 30;
  for (const pause of VOICE_PAUSES) {
    // Transition vers la pause
    if (frame >= pause.start - transitionWindow && frame < pause.start) {
      const targetVolume = pause.start === 0 ? 1.0 : 0.8;
      baseVolume = interpolate(
        frame,
        [pause.start - transitionWindow, pause.start],
        [0.15, targetVolume],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      );
    }
    // Transition après la pause
    if (frame > pause.end && frame <= pause.end + transitionWindow) {
      const fromVolume = pause.start === 0 ? 1.0 : 0.8;
      baseVolume = interpolate(
        frame,
        [pause.end, pause.end + transitionWindow],
        [fromVolume, 0.15],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      );
    }
  }

  const finalVolume = baseVolume * fadeIn * fadeOut;

  return (
    <Audio
      src={staticFile("audio/tiktok-music.mp3")}
      volume={finalVolume}
    />
  );
};

// Composant principal TikTok
export const TikTokVideo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <VerticalBackground />

      {/* Musique de fond avec ducking */}
      <BackgroundMusicTikTok />

      {/* Voice-over */}
      <Sequence from={90}>
        <Audio
          src={staticFile("audio/tiktok-voiceover.mp3")}
          volume={1.1}
        />
      </Sequence>

      {/* SFX Whoosh sur changements de scène (activer SFX_ENABLED quand les fichiers sont prêts) */}
      {SFX_ENABLED && [SCENES.tomya.start, SCENES.automatisation.start, SCENES.resultats.start, SCENES.cta.start].map((startFrame, i) => (
        <Sequence key={i} from={startFrame}>
          <Audio
            src={staticFile("audio/whoosh.mp3")}
            volume={0.5}
          />
        </Sequence>
      ))}

      {/* SFX Ding au moment des gains (~frame 1050) */}
      {SFX_ENABLED && (
        <Sequence from={1050}>
          <Audio
            src={staticFile("audio/ding.mp3")}
            volume={0.6}
          />
        </Sequence>
      )}

      {/* SCÈNE 1: Intro musique seule + Logo */}
      <Sequence from={0} durationInFrames={90}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <TomyaLogo size={150} />
        </AbsoluteFill>
      </Sequence>

      {/* SCÈNE 2: Question provocante */}
      <Sequence from={SCENES.question.start} durationInFrames={180}>
        <TikTokCaption
          text="Tu gères une autoécole ou un secrétariat d'archives ?"
          highlight="autoécole"
          style="question"
        />
      </Sequence>

      {/* SCÈNE 3: Les problèmes */}
      <Sequence from={SCENES.problemes.start} durationInFrames={90}>
        <TikTokCaption
          text="Appels à 21h..."
          style="impact"
        />
      </Sequence>
      <Sequence from={SCENES.problemes.start + 90} durationInFrames={90}>
        <TikTokCaption
          text="Élèves qui oublient leurs heures..."
          style="impact"
        />
      </Sequence>
      <Sequence from={SCENES.problemes.start + 180} durationInFrames={90}>
        <TikTokCaption
          text="Paiements à réclamer 3 fois..."
          highlight="3 fois"
          style="impact"
        />
      </Sequence>

      {/* SCÈNE 4: TOMYA entre en scène */}
      <Sequence from={SCENES.tomya.start} durationInFrames={120}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <div style={{ textAlign: "center" }}>
            <TomyaLogo size={180} />
            <div
              style={{
                fontFamily: "Arial, sans-serif",
                fontSize: 36,
                color: COLORS.white,
                marginTop: 30,
                opacity: 0.9,
              }}
            >
              entre en scène
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* SCÈNE 5: Automatisation */}
      <Sequence from={SCENES.automatisation.start} durationInFrames={80}>
        <TikTokCaption
          text="Ton planning ? Il se remplit SEUL"
          highlight="SEUL"
          style="impact"
        />
      </Sequence>
      <Sequence from={SCENES.automatisation.start + 80} durationInFrames={80}>
        <TikTokCaption
          text="Tes rappels ? AUTOMATIQUES"
          highlight="AUTOMATIQUES"
          style="impact"
        />
      </Sequence>
      <Sequence from={SCENES.automatisation.start + 160} durationInFrames={80}>
        <TikTokCaption
          text="Ta compta ? ON S'EN OCCUPE"
          highlight="ON S'EN OCCUPE"
          style="impact"
        />
      </Sequence>

      {/* SCÈNE 6: Résultats (DING ici) */}
      <Sequence from={SCENES.resultats.start} durationInFrames={100}>
        <TikTokCaption
          text="10 HEURES gagnées par semaine"
          highlight="10 HEURES"
          style="impact"
        />
      </Sequence>
      <Sequence from={SCENES.resultats.start + 100} durationInFrames={100}>
        <TikTokCaption
          text="Moins de stress, plus de clarté"
          style="default"
        />
      </Sequence>
      <Sequence from={SCENES.resultats.start + 200} durationInFrames={100}>
        <TikTokCaption
          text="Un business qui tourne même quand tu dors"
          highlight="quand tu dors"
          style="impact"
        />
      </Sequence>

      {/* SCÈNE 7: Call to action */}
      <Sequence from={SCENES.cta.start} durationInFrames={150}>
        <TikTokCaption
          text="Arrête de conduire avec le frein à main"
          highlight="frein à main"
          style="impact"
        />
      </Sequence>
      <Sequence from={SCENES.cta.start + 150} durationInFrames={150}>
        <TikTokCaption
          text="Rejoins la révolution TOMYA"
          highlight="TOMYA"
          style="impact"
        />
      </Sequence>

      {/* SCÈNE 8: Outro avec Logo et CTA */}
      <Sequence from={SCENES.outro.start} durationInFrames={1000}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <div style={{ textAlign: "center" }}>
            <TomyaLogo size={200} />
            <div
              style={{
                fontFamily: "Arial Black, sans-serif",
                fontSize: 42,
                color: COLORS.white,
                marginTop: 50,
                textShadow: "0 2px 10px rgba(0,0,0,0.8)",
              }}
            >
              Lien en bio
            </div>
            <div
              style={{
                fontFamily: "Arial, sans-serif",
                fontSize: 28,
                color: COLORS.primary,
                marginTop: 20,
              }}
            >
              Transforme ton autoécole dès aujourd'hui
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

// Musique instrumentale (volume constant, pas de ducking)
const BackgroundMusicInstrumental: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOutStart = durationInFrames - fps * 2;
  const fadeOut = interpolate(frame, [fadeOutStart, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const finalVolume = 0.7 * fadeIn * fadeOut;

  return (
    <Audio
      src={staticFile("audio/tiktok-music.mp3")}
      volume={finalVolume}
    />
  );
};

// Version instrumentale TikTok (sans voix - pour ajouter ta propre voix)
export const TikTokVideoInstrumental: React.FC = () => {
  return (
    <AbsoluteFill>
      <VerticalBackground />
      <BackgroundMusicInstrumental />

      {/* SFX optionnels */}
      {SFX_ENABLED && [SCENES.tomya.start, SCENES.automatisation.start, SCENES.resultats.start, SCENES.cta.start].map((startFrame, i) => (
        <Sequence key={i} from={startFrame}>
          <Audio src={staticFile("audio/whoosh.mp3")} volume={0.5} />
        </Sequence>
      ))}
      {SFX_ENABLED && (
        <Sequence from={1050}>
          <Audio src={staticFile("audio/ding.mp3")} volume={0.6} />
        </Sequence>
      )}

      {/* Scènes visuelles identiques */}
      <Sequence from={0} durationInFrames={90}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <TomyaLogo size={150} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={SCENES.question.start} durationInFrames={180}>
        <TikTokCaption text="Tu gères une autoécole ou un secrétariat d'archives ?" highlight="autoécole" style="question" />
      </Sequence>

      <Sequence from={SCENES.problemes.start} durationInFrames={90}>
        <TikTokCaption text="Appels à 21h..." style="impact" />
      </Sequence>
      <Sequence from={SCENES.problemes.start + 90} durationInFrames={90}>
        <TikTokCaption text="Élèves qui oublient leurs heures..." style="impact" />
      </Sequence>
      <Sequence from={SCENES.problemes.start + 180} durationInFrames={90}>
        <TikTokCaption text="Paiements à réclamer 3 fois..." highlight="3 fois" style="impact" />
      </Sequence>

      <Sequence from={SCENES.tomya.start} durationInFrames={120}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <div style={{ textAlign: "center" }}>
            <TomyaLogo size={180} />
            <div style={{ fontFamily: "Arial, sans-serif", fontSize: 36, color: COLORS.white, marginTop: 30, opacity: 0.9 }}>
              entre en scène
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={SCENES.automatisation.start} durationInFrames={80}>
        <TikTokCaption text="Ton planning ? Il se remplit SEUL" highlight="SEUL" style="impact" />
      </Sequence>
      <Sequence from={SCENES.automatisation.start + 80} durationInFrames={80}>
        <TikTokCaption text="Tes rappels ? AUTOMATIQUES" highlight="AUTOMATIQUES" style="impact" />
      </Sequence>
      <Sequence from={SCENES.automatisation.start + 160} durationInFrames={80}>
        <TikTokCaption text="Ta compta ? ON S'EN OCCUPE" highlight="ON S'EN OCCUPE" style="impact" />
      </Sequence>

      <Sequence from={SCENES.resultats.start} durationInFrames={100}>
        <TikTokCaption text="10 HEURES gagnées par semaine" highlight="10 HEURES" style="impact" />
      </Sequence>
      <Sequence from={SCENES.resultats.start + 100} durationInFrames={100}>
        <TikTokCaption text="Moins de stress, plus de clarté" style="default" />
      </Sequence>
      <Sequence from={SCENES.resultats.start + 200} durationInFrames={100}>
        <TikTokCaption text="Un business qui tourne même quand tu dors" highlight="quand tu dors" style="impact" />
      </Sequence>

      <Sequence from={SCENES.cta.start} durationInFrames={150}>
        <TikTokCaption text="Arrête de conduire avec le frein à main" highlight="frein à main" style="impact" />
      </Sequence>
      <Sequence from={SCENES.cta.start + 150} durationInFrames={150}>
        <TikTokCaption text="Rejoins la révolution TOMYA" highlight="TOMYA" style="impact" />
      </Sequence>

      <Sequence from={SCENES.outro.start} durationInFrames={1000}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <div style={{ textAlign: "center" }}>
            <TomyaLogo size={200} />
            <div style={{ fontFamily: "Arial Black, sans-serif", fontSize: 42, color: COLORS.white, marginTop: 50, textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
              Lien en bio
            </div>
            <div style={{ fontFamily: "Arial, sans-serif", fontSize: 28, color: COLORS.primary, marginTop: 20 }}>
              Transforme ton autoécole dès aujourd'hui
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
