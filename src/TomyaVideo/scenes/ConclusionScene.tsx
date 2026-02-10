import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../components/Background";

export const ConclusionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      {/* Logo principal */}
      <Logo frame={frame} fps={fps} />

      {/* Tagline */}
      <Tagline frame={frame} fps={fps} />

      {/* Call to Action */}
      <CallToAction frame={frame} fps={fps} />

      {/* Contact info */}
      <ContactInfo frame={frame} fps={fps} />
    </AbsoluteFill>
  );
};

const Logo: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const scale = spring({
    fps,
    frame,
    config: { damping: 80, mass: 0.8 },
  });

  const glowPulse = Math.sin(frame * 0.08) * 10 + 30;

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        marginBottom: 30,
      }}
    >
      <div
        style={{
          fontSize: 120,
          fontWeight: 800,
          color: COLORS.white,
          letterSpacing: 10,
          fontFamily: "'Arial Black', Arial, sans-serif",
          textShadow: `
            0 0 ${glowPulse}px ${COLORS.primary},
            0 0 ${glowPulse * 2}px ${COLORS.primary}60,
            0 0 ${glowPulse * 3}px ${COLORS.primary}30
          `,
        }}
      >
        TOMYA
      </div>
    </div>
  );
};

const Tagline: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const opacity = interpolate(frame, [30, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const y = interpolate(frame, [30, 60], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        marginBottom: 50,
      }}
    >
      <div
        style={{
          fontSize: 32,
          color: COLORS.lightGray,
          textAlign: "center",
          maxWidth: 800,
          lineHeight: 1.5,
        }}
      >
        Prêt à{" "}
        <span style={{ color: COLORS.primary, fontWeight: 600 }}>
          booster
        </span>{" "}
        votre auto-école avec l'
        <span style={{ color: COLORS.primary, fontWeight: 600 }}>
          Intelligence Artificielle
        </span>{" "}
        ?
      </div>
    </div>
  );
};

const CallToAction: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const scale = spring({
    fps,
    frame: frame - 60,
    config: { damping: 100, mass: 0.6 },
  });

  const pulse = Math.sin(frame * 0.1) * 0.03 + 1;

  return (
    <div
      style={{
        transform: `scale(${scale * pulse})`,
        marginBottom: 60,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 15,
          padding: "25px 60px",
          background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`,
          borderRadius: 60,
          boxShadow: `0 10px 40px ${COLORS.primary}50`,
        }}
      >
        <span style={{ fontSize: 28 }}>📞</span>
        <div
          style={{
            fontSize: 26,
            fontWeight: 700,
            color: COLORS.white,
            letterSpacing: 1,
          }}
        >
          Contactez-nous dès aujourd'hui
        </div>
      </div>
    </div>
  );
};

const ContactInfo: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const opacity = interpolate(frame, [100, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const contacts = [
    { icon: "🌐", text: "www.tomya.fr" },
    { icon: "✉️", text: "contact@tomya.fr" },
  ];

  return (
    <div
      style={{
        position: "absolute",
        bottom: 80,
        display: "flex",
        gap: 60,
        opacity,
      }}
    >
      {contacts.map((contact, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "15px 30px",
            background: `${COLORS.primary}10`,
            borderRadius: 30,
            border: `1px solid ${COLORS.primary}30`,
          }}
        >
          <span style={{ fontSize: 20 }}>{contact.icon}</span>
          <span
            style={{
              color: COLORS.lightGray,
              fontSize: 18,
            }}
          >
            {contact.text}
          </span>
        </div>
      ))}
    </div>
  );
};
