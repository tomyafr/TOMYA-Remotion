import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../components/Background";

export const PaymentScene: React.FC = () => {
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
      <Header frame={frame} fps={fps} />
      <PaymentDashboard frame={frame} fps={fps} />
      <Features frame={frame} fps={fps} />
    </AbsoluteFill>
  );
};

const Header: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const y = spring({
    fps,
    frame,
    config: { damping: 100 },
  });

  const translateY = interpolate(y, [0, 1], [-40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 80,
        textAlign: "center",
        transform: `translateY(${translateY}px)`,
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
        Paiements automatisés
      </div>
      <div
        style={{
          fontSize: 48,
          fontWeight: 700,
          color: COLORS.white,
        }}
      >
        Suivi financier{" "}
        <span style={{ color: COLORS.primary }}>simplifié</span>
      </div>
    </div>
  );
};

const PaymentDashboard: React.FC<{ frame: number; fps: number }> = ({
  frame,
  fps,
}) => {
  const scale = spring({
    fps,
    frame: frame - 30,
    config: { damping: 100 },
  });

  const transactions = [
    { name: "Marie D.", amount: 450, status: "payé", date: "10/02" },
    { name: "Lucas M.", amount: 350, status: "en attente", date: "09/02" },
    { name: "Emma R.", amount: 600, status: "payé", date: "08/02" },
    { name: "Thomas B.", amount: 450, status: "payé", date: "07/02" },
  ];

  const totalRevenue = interpolate(frame, [80, 200], [0, 12450], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        gap: 40,
        transform: `scale(${scale})`,
      }}
    >
      {/* Stats cards */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <div
          style={{
            width: 280,
            padding: 30,
            background: `linear-gradient(135deg, ${COLORS.primary}20, ${COLORS.secondary}15)`,
            borderRadius: 20,
            border: `1px solid ${COLORS.primary}30`,
          }}
        >
          <div style={{ color: COLORS.lightGray, fontSize: 14, marginBottom: 10 }}>
            Chiffre d'affaires
          </div>
          <div
            style={{
              fontSize: 42,
              fontWeight: 700,
              color: COLORS.primary,
            }}
          >
            {Math.round(totalRevenue).toLocaleString("fr-FR")}€
          </div>
          <div style={{ color: "#4ade80", fontSize: 14, marginTop: 10 }}>
            ↗ +12% ce mois
          </div>
        </div>

        <div
          style={{
            width: 280,
            padding: 30,
            background: `${COLORS.dark}ee`,
            borderRadius: 20,
            border: `1px solid ${COLORS.primary}20`,
          }}
        >
          <div style={{ color: COLORS.lightGray, fontSize: 14, marginBottom: 10 }}>
            Factures envoyées
          </div>
          <div
            style={{
              fontSize: 36,
              fontWeight: 700,
              color: COLORS.white,
            }}
          >
            47
          </div>
          <div style={{ color: COLORS.primary, fontSize: 14, marginTop: 10 }}>
            100% automatique
          </div>
        </div>
      </div>

      {/* Transactions */}
      <div
        style={{
          width: 450,
          background: `${COLORS.dark}ee`,
          borderRadius: 20,
          padding: 30,
          border: `1px solid ${COLORS.primary}20`,
        }}
      >
        <div
          style={{
            color: COLORS.white,
            fontSize: 20,
            fontWeight: 600,
            marginBottom: 25,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span style={{ fontSize: 24 }}>💳</span> Transactions récentes
        </div>

        {transactions.map((tx, i) => {
          const delay = 60 + i * 25;
          const rowOpacity = interpolate(frame, [delay, delay + 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "15px 0",
                borderBottom: `1px solid ${COLORS.primary}15`,
                opacity: rowOpacity,
              }}
            >
              <div>
                <div style={{ color: COLORS.white, fontSize: 16 }}>{tx.name}</div>
                <div style={{ color: COLORS.lightGray, fontSize: 12, opacity: 0.6 }}>
                  {tx.date}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ color: COLORS.white, fontSize: 16, fontWeight: 600 }}>
                  {tx.amount}€
                </div>
                <div
                  style={{
                    fontSize: 11,
                    padding: "3px 10px",
                    borderRadius: 10,
                    background:
                      tx.status === "payé" ? "#4ade8030" : "#fbbf2430",
                    color: tx.status === "payé" ? "#4ade80" : "#fbbf24",
                  }}
                >
                  {tx.status}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Features: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const features = [
    "Factures automatiques",
    "Forfaits personnalisés",
    "Relances intelligentes",
  ];

  return (
    <div
      style={{
        position: "absolute",
        bottom: 100,
        display: "flex",
        gap: 50,
      }}
    >
      {features.map((feature, i) => {
        const delay = 200 + i * 35;
        const opacity = interpolate(frame, [delay, delay + 25], [0, 1], {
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
              padding: "12px 24px",
              background: `${COLORS.primary}10`,
              borderRadius: 30,
              border: `1px solid ${COLORS.primary}30`,
            }}
          >
            <div
              style={{
                fontSize: 18,
                color: COLORS.primary,
              }}
            >
              ✓
            </div>
            <div style={{ color: COLORS.white, fontSize: 16 }}>{feature}</div>
          </div>
        );
      })}
    </div>
  );
};
