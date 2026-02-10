import React from "react";
import { AbsoluteFill, interpolate, spring } from "remotion";

// Couleurs TOMYA - Harmonisées avec Cyan #00FFFF
export const COLORS = {
  primary: "#00FFFF",      // Cyan principal (harmonisé)
  secondary: "#00CCCC",    // Cyan moyen
  accent: "#00FFFF",       // Cyan accent
  highlight: "#66FFFF",    // Cyan clair pour accents
  dark: "#0A1420",         // Fond sombre profond
  darkBlue: "#0C1E2E",     // Bleu nuit
  white: "#FFFFFF",
  lightGray: "rgba(255, 255, 255, 0.92)",
  gradient1: "#001520",
  gradient2: "#002838",
};

interface BackgroundProps {
  frame: number;
  fps: number;
}

export const Background: React.FC<BackgroundProps> = ({ frame, fps }) => {
  // Animation subtile du gradient
  const gradientShift = interpolate(frame, [0, 3000], [0, 360], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${135 + gradientShift * 0.02}deg, ${COLORS.dark} 0%, ${COLORS.darkBlue} 50%, ${COLORS.gradient2} 100%)`,
      }}
    >
      {/* Particules flottantes */}
      <FloatingParticles frame={frame} fps={fps} />

      {/* Grille futuriste subtile */}
      <FuturisticGrid frame={frame} />

      {/* Cercles lumineux */}
      <GlowingOrbs frame={frame} fps={fps} />
    </AbsoluteFill>
  );
};

const FloatingParticles: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const particles = Array.from({ length: 20 }, (_, i) => {
    const seed = i * 137.5;
    const x = ((seed * 7) % 100);
    const y = ((seed * 13 + frame * 0.3) % 120) - 10;
    const size = 2 + (seed % 4);
    const opacity = 0.1 + (seed % 30) / 100;

    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: `${x}%`,
          top: `${y}%`,
          width: size,
          height: size,
          borderRadius: "50%",
          background: COLORS.primary,
          opacity,
          boxShadow: `0 0 ${size * 2}px ${COLORS.primary}`,
        }}
      />
    );
  });

  return <AbsoluteFill>{particles}</AbsoluteFill>;
};

const FuturisticGrid: React.FC<{ frame: number }> = ({ frame }) => {
  const opacity = interpolate(frame, [0, 60], [0, 0.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundImage: `
          linear-gradient(${COLORS.primary}22 1px, transparent 1px),
          linear-gradient(90deg, ${COLORS.primary}22 1px, transparent 1px)
        `,
        backgroundSize: "80px 80px",
      }}
    />
  );
};

const GlowingOrbs: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const orbs = [
    { x: 10, y: 20, size: 300, delay: 0 },
    { x: 85, y: 70, size: 250, delay: 30 },
    { x: 50, y: 90, size: 200, delay: 60 },
  ];

  return (
    <AbsoluteFill>
      {orbs.map((orb, i) => {
        const scale = spring({
          fps,
          frame: frame - orb.delay,
          config: { damping: 200, mass: 2 },
        });

        const pulse = Math.sin(frame * 0.02 + i) * 0.1 + 1;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${orb.x}%`,
              top: `${orb.y}%`,
              width: orb.size,
              height: orb.size,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${COLORS.primary}15 0%, transparent 70%)`,
              transform: `translate(-50%, -50%) scale(${scale * pulse})`,
              filter: "blur(40px)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
