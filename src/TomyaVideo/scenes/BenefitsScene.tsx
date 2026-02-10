import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../components/Background";

export const BenefitsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [410, 450], [1, 0], {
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
      <Title frame={frame} fps={fps} />
      <Statistics frame={frame} fps={fps} />
      <Testimonial frame={frame} fps={fps} />
    </AbsoluteFill>
  );
};

const Title: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const scale = spring({
    fps,
    frame,
    config: { damping: 100 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 80,
        textAlign: "center",
        transform: `scale(${scale})`,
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
        Les avantages
      </div>
      <div
        style={{
          fontSize: 48,
          fontWeight: 700,
          color: COLORS.white,
        }}
      >
        Résultats{" "}
        <span style={{ color: COLORS.primary }}>prouvés</span>
      </div>
    </div>
  );
};

const Statistics: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const stats = [
    { value: 70, unit: "%", label: "Temps de gestion économisé", icon: "⏱️" },
    { value: 40, unit: "%", label: "Augmentation des réservations", icon: "📈" },
    { value: 95, unit: "%", label: "Satisfaction client", icon: "⭐" },
  ];

  return (
    <div
      style={{
        display: "flex",
        gap: 60,
        marginTop: 60,
      }}
    >
      {stats.map((stat, i) => {
        const delay = 40 + i * 40;
        const cardScale = spring({
          fps,
          frame: frame - delay,
          config: { damping: 100, mass: 0.8 },
        });

        const animatedValue = interpolate(
          frame,
          [delay + 20, delay + 100],
          [0, stat.value],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        );

        return (
          <div
            key={i}
            style={{
              width: 300,
              padding: 40,
              background: `linear-gradient(135deg, ${COLORS.primary}15, ${COLORS.secondary}10)`,
              borderRadius: 24,
              border: `1px solid ${COLORS.primary}30`,
              textAlign: "center",
              transform: `scale(${cardScale})`,
            }}
          >
            <div style={{ fontSize: 50, marginBottom: 20 }}>{stat.icon}</div>
            <div
              style={{
                fontSize: 64,
                fontWeight: 800,
                color: COLORS.primary,
                lineHeight: 1,
              }}
            >
              {Math.round(animatedValue)}
              <span style={{ fontSize: 36 }}>{stat.unit}</span>
            </div>
            <div
              style={{
                fontSize: 18,
                color: COLORS.lightGray,
                marginTop: 15,
                lineHeight: 1.4,
              }}
            >
              {stat.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Testimonial: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const opacity = interpolate(frame, [200, 250], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const y = interpolate(frame, [200, 250], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 100,
        maxWidth: 900,
        textAlign: "center",
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      <div
        style={{
          fontSize: 60,
          color: COLORS.primary,
          opacity: 0.3,
          marginBottom: -20,
        }}
      >
        "
      </div>
      <div
        style={{
          fontSize: 24,
          color: COLORS.white,
          fontStyle: "italic",
          lineHeight: 1.6,
          padding: "0 60px",
        }}
      >
        Depuis que nous utilisons TOMYA, notre auto-école a complètement changé.
        Moins de stress, plus de temps pour nos élèves.
      </div>
      <div
        style={{
          marginTop: 25,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 15,
        }}
      >
        <div
          style={{
            width: 50,
            height: 50,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: 24,
          }}
        >
          👨
        </div>
        <div style={{ textAlign: "left" }}>
          <div style={{ color: COLORS.white, fontSize: 16, fontWeight: 600 }}>
            Jean-Pierre M.
          </div>
          <div style={{ color: COLORS.primary, fontSize: 14 }}>
            Directeur - Auto-École du Centre
          </div>
        </div>
      </div>
    </div>
  );
};
