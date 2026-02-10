import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../components/Background";

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animation du logo
  const logoScale = spring({
    fps,
    frame,
    config: { damping: 100, mass: 0.8 },
  });

  const logoOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animation du texte principal
  const textOpacity = interpolate(frame, [40, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const textY = interpolate(frame, [40, 70], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animation du tagline
  const taglineOpacity = interpolate(frame, [80, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Effet de glow pulsant
  const glowPulse = Math.sin(frame * 0.05) * 5 + 20;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      {/* Logo TOMYA */}
      <div
        style={{
          transform: `scale(${logoScale})`,
          opacity: logoOpacity,
          marginBottom: 40,
        }}
      >
        <div
          style={{
            fontSize: 140,
            fontWeight: 800,
            color: COLORS.white,
            letterSpacing: 8,
            textShadow: `0 0 ${glowPulse}px ${COLORS.primary}, 0 0 ${glowPulse * 2}px ${COLORS.primary}40`,
            fontFamily: "'Arial Black', Arial, sans-serif",
          }}
        >
          TOMYA
        </div>
      </div>

      {/* Ligne décorative */}
      <div
        style={{
          width: interpolate(frame, [30, 60], [0, 400], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          height: 3,
          background: `linear-gradient(90deg, transparent, ${COLORS.primary}, transparent)`,
          marginBottom: 40,
        }}
      />

      {/* Texte principal */}
      <div
        style={{
          opacity: textOpacity,
          transform: `translateY(${textY}px)`,
          textAlign: "center",
          maxWidth: 1200,
          padding: "0 60px",
        }}
      >
        <div
          style={{
            fontSize: 42,
            color: COLORS.lightGray,
            lineHeight: 1.5,
            fontWeight: 400,
            fontFamily: "Arial, sans-serif",
          }}
        >
          L'agence qui transforme votre manière de gérer une{" "}
          <span style={{ color: COLORS.primary, fontWeight: 600 }}>
            auto-école
          </span>
        </div>
      </div>

      {/* Tagline */}
      <div
        style={{
          opacity: taglineOpacity,
          marginTop: 60,
          display: "flex",
          gap: 30,
          alignItems: "center",
        }}
      >
        {["Intelligence Artificielle", "Automatisation", "Innovation"].map(
          (text, i) => (
            <React.Fragment key={text}>
              {i > 0 && (
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: COLORS.primary,
                  }}
                />
              )}
              <div
                style={{
                  fontSize: 22,
                  color: COLORS.primary,
                  textTransform: "uppercase",
                  letterSpacing: 4,
                  fontWeight: 500,
                }}
              >
                {text}
              </div>
            </React.Fragment>
          )
        )}
      </div>
    </AbsoluteFill>
  );
};
