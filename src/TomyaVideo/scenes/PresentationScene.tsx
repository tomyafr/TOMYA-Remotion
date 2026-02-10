import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../components/Background";

export const PresentationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fade in de la scène
  const sceneOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade out à la fin
  const fadeOut = interpolate(frame, [380, 420], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity * fadeOut,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Logo centré */}
      <LogoSection frame={frame} fps={fps} />

      {/* Cards de fonctionnalités */}
      <FeatureCards frame={frame} fps={fps} />
    </AbsoluteFill>
  );
};

const LogoSection: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const scale = spring({
    fps,
    frame: frame - 10,
    config: { damping: 100 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 120,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          fontSize: 80,
          fontWeight: 800,
          color: COLORS.white,
          letterSpacing: 6,
          fontFamily: "'Arial Black', Arial, sans-serif",
          textShadow: `0 0 30px ${COLORS.primary}50`,
        }}
      >
        TOMYA
      </div>
      <div
        style={{
          fontSize: 24,
          color: COLORS.primary,
          marginTop: 15,
          letterSpacing: 8,
          textTransform: "uppercase",
        }}
      >
        Plateforme sur-mesure
      </div>
    </div>
  );
};

const FeatureCards: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const features = [
    {
      icon: "📊",
      title: "Gestion centralisée",
      desc: "Tous vos outils en un seul endroit",
    },
    {
      icon: "🤖",
      title: "IA Intelligente",
      desc: "Automatisation des tâches répétitives",
    },
    {
      icon: "📱",
      title: "Multi-plateforme",
      desc: "Accessible partout, tout le temps",
    },
  ];

  return (
    <div
      style={{
        position: "absolute",
        bottom: 150,
        display: "flex",
        gap: 50,
        padding: "0 100px",
      }}
    >
      {features.map((feature, i) => {
        const delay = 60 + i * 25;
        const cardScale = spring({
          fps,
          frame: frame - delay,
          config: { damping: 100, mass: 0.8 },
        });

        const cardOpacity = interpolate(frame, [delay, delay + 20], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={i}
            style={{
              width: 340,
              padding: 40,
              background: `linear-gradient(135deg, ${COLORS.primary}15, ${COLORS.secondary}10)`,
              borderRadius: 20,
              border: `1px solid ${COLORS.primary}30`,
              backdropFilter: "blur(10px)",
              transform: `scale(${cardScale})`,
              opacity: cardOpacity,
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 50, marginBottom: 20 }}>{feature.icon}</div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 600,
                color: COLORS.white,
                marginBottom: 12,
              }}
            >
              {feature.title}
            </div>
            <div
              style={{
                fontSize: 18,
                color: COLORS.lightGray,
                opacity: 0.8,
              }}
            >
              {feature.desc}
            </div>
          </div>
        );
      })}
    </div>
  );
};
