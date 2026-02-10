import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../components/Background";

export const AutomationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [440, 480], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity * fadeOut,
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
      }}
    >
      {/* Titre de section */}
      <SectionTitle frame={frame} fps={fps} />

      {/* Interface simulée */}
      <MockInterface frame={frame} fps={fps} />

      {/* Points clés */}
      <KeyPoints frame={frame} fps={fps} />
    </AbsoluteFill>
  );
};

const SectionTitle: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const titleY = spring({
    fps,
    frame,
    config: { damping: 100 },
  });

  const y = interpolate(titleY, [0, 1], [-50, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 80,
        transform: `translateY(${y}px)`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: 18,
          color: COLORS.primary,
          letterSpacing: 6,
          textTransform: "uppercase",
          marginBottom: 15,
        }}
      >
        Automatisation intelligente
      </div>
      <div
        style={{
          fontSize: 52,
          fontWeight: 700,
          color: COLORS.white,
          maxWidth: 900,
        }}
      >
        Gérez vos rendez-vous{" "}
        <span style={{ color: COLORS.primary }}>sans effort</span>
      </div>
    </div>
  );
};

const MockInterface: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const scale = spring({
    fps,
    frame: frame - 40,
    config: { damping: 100, mass: 0.8 },
  });

  // Animation de progression
  const progress = interpolate(frame, [80, 300], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: 800,
        background: `linear-gradient(135deg, ${COLORS.dark}ee, ${COLORS.darkBlue}ee)`,
        borderRadius: 20,
        border: `1px solid ${COLORS.primary}30`,
        padding: 30,
        transform: `scale(${scale})`,
        boxShadow: `0 20px 60px ${COLORS.dark}80`,
      }}
    >
      {/* Barre de titre */}
      <div
        style={{
          display: "flex",
          gap: 8,
          marginBottom: 25,
        }}
      >
        {["#ff5f57", "#ffbd2e", "#28ca42"].map((color, i) => (
          <div
            key={i}
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: color,
            }}
          />
        ))}
        <div
          style={{
            marginLeft: 20,
            color: COLORS.lightGray,
            opacity: 0.6,
            fontSize: 14,
          }}
        >
          TOMYA - Tableau de bord
        </div>
      </div>

      {/* Contenu simulé */}
      <div style={{ display: "flex", gap: 20 }}>
        {/* Calendrier */}
        <div
          style={{
            flex: 1,
            background: `${COLORS.primary}10`,
            borderRadius: 12,
            padding: 20,
          }}
        >
          <div
            style={{
              color: COLORS.white,
              fontSize: 16,
              fontWeight: 600,
              marginBottom: 15,
            }}
          >
            📅 Calendrier des RDV
          </div>
          {[1, 2, 3].map((_, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 0",
                borderBottom: `1px solid ${COLORS.primary}20`,
                opacity: frame > 100 + i * 20 ? 1 : 0,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: COLORS.primary,
                }}
              />
              <div style={{ color: COLORS.lightGray, fontSize: 14 }}>
                {["Marie D. - 10:00", "Lucas M. - 11:30", "Emma R. - 14:00"][i]}
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div
          style={{
            width: 200,
            display: "flex",
            flexDirection: "column",
            gap: 15,
          }}
        >
          <div
            style={{
              background: `${COLORS.primary}15`,
              borderRadius: 12,
              padding: 20,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 36,
                fontWeight: 700,
                color: COLORS.primary,
              }}
            >
              {Math.round(progress)}%
            </div>
            <div style={{ color: COLORS.lightGray, fontSize: 12 }}>
              Tâches automatisées
            </div>
          </div>
          <div
            style={{
              background: `${COLORS.secondary}15`,
              borderRadius: 12,
              padding: 20,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: COLORS.accent,
              }}
            >
              24/7
            </div>
            <div style={{ color: COLORS.lightGray, fontSize: 12 }}>
              Rappels automatiques
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const KeyPoints: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const points = [
    "Rappels automatiques par SMS/Email",
    "Synchronisation en temps réel",
    "Zéro oubli, zéro stress",
  ];

  return (
    <div
      style={{
        position: "absolute",
        bottom: 100,
        display: "flex",
        gap: 60,
      }}
    >
      {points.map((point, i) => {
        const delay = 200 + i * 40;
        const opacity = interpolate(frame, [delay, delay + 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              opacity,
            }}
          >
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                background: COLORS.primary,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: 14,
                color: COLORS.dark,
                fontWeight: 700,
              }}
            >
              ✓
            </div>
            <div style={{ color: COLORS.white, fontSize: 18 }}>{point}</div>
          </div>
        );
      })}
    </div>
  );
};
