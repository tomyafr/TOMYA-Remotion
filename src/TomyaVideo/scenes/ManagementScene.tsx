import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../components/Background";

export const ManagementScene: React.FC = () => {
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
      <SectionHeader frame={frame} fps={fps} />
      <UserProfiles frame={frame} fps={fps} />
      <CalendarPreview frame={frame} fps={fps} />
    </AbsoluteFill>
  );
};

const SectionHeader: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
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
        Gestion simplifiée
      </div>
      <div
        style={{
          fontSize: 48,
          fontWeight: 700,
          color: COLORS.white,
        }}
      >
        Élèves & Moniteurs{" "}
        <span style={{ color: COLORS.primary }}>connectés</span>
      </div>
    </div>
  );
};

const UserProfiles: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const students = [
    { name: "Marie D.", progress: 75, lessons: 18 },
    { name: "Lucas M.", progress: 45, lessons: 10 },
    { name: "Emma R.", progress: 90, lessons: 24 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        top: 250,
        width: 450,
      }}
    >
      <div
        style={{
          color: COLORS.white,
          fontSize: 22,
          fontWeight: 600,
          marginBottom: 25,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span style={{ fontSize: 28 }}>👨‍🎓</span> Profils Élèves
      </div>

      {students.map((student, i) => {
        const delay = 40 + i * 30;
        const cardOpacity = interpolate(frame, [delay, delay + 25], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const progressWidth = interpolate(
          frame,
          [delay + 30, delay + 80],
          [0, student.progress],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        );

        return (
          <div
            key={i}
            style={{
              background: `${COLORS.primary}10`,
              borderRadius: 16,
              padding: 20,
              marginBottom: 15,
              border: `1px solid ${COLORS.primary}20`,
              opacity: cardOpacity,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <div style={{ color: COLORS.white, fontSize: 18, fontWeight: 500 }}>
                {student.name}
              </div>
              <div style={{ color: COLORS.primary, fontSize: 14 }}>
                {student.lessons} leçons
              </div>
            </div>
            <div
              style={{
                height: 8,
                background: `${COLORS.dark}`,
                borderRadius: 4,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${progressWidth}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})`,
                  borderRadius: 4,
                }}
              />
            </div>
            <div
              style={{
                textAlign: "right",
                color: COLORS.lightGray,
                fontSize: 12,
                marginTop: 8,
              }}
            >
              Progression: {Math.round(progressWidth)}%
            </div>
          </div>
        );
      })}
    </div>
  );
};

const CalendarPreview: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const scale = spring({
    fps,
    frame: frame - 60,
    config: { damping: 100 },
  });

  const days = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
  const slots = [
    { day: 0, time: "9h", booked: true },
    { day: 0, time: "11h", booked: true },
    { day: 1, time: "10h", booked: false },
    { day: 2, time: "14h", booked: true },
    { day: 3, time: "9h", booked: false },
    { day: 4, time: "16h", booked: true },
  ];

  return (
    <div
      style={{
        position: "absolute",
        right: 100,
        top: 250,
        width: 500,
        background: `${COLORS.dark}ee`,
        borderRadius: 20,
        padding: 30,
        border: `1px solid ${COLORS.primary}20`,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          color: COLORS.white,
          fontSize: 22,
          fontWeight: 600,
          marginBottom: 25,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span style={{ fontSize: 28 }}>📅</span> Planning temps réel
      </div>

      {/* En-têtes des jours */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: 10,
          marginBottom: 15,
        }}
      >
        {days.map((day, i) => (
          <div
            key={i}
            style={{
              textAlign: "center",
              color: COLORS.primary,
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Créneaux */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: 10,
        }}
      >
        {days.map((_, dayIndex) => {
          const slot = slots.find((s) => s.day === dayIndex);
          const delay = 100 + dayIndex * 15;
          const slotOpacity = interpolate(frame, [delay, delay + 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={dayIndex}
              style={{
                height: 60,
                borderRadius: 8,
                background: slot?.booked
                  ? `${COLORS.primary}30`
                  : `${COLORS.dark}`,
                border: `1px solid ${slot?.booked ? COLORS.primary : COLORS.primary}30`,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                opacity: slotOpacity,
              }}
            >
              {slot && (
                <div
                  style={{
                    color: slot.booked ? COLORS.primary : COLORS.lightGray,
                    fontSize: 14,
                    fontWeight: slot.booked ? 600 : 400,
                  }}
                >
                  {slot.time}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 20,
          display: "flex",
          gap: 20,
          justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 4,
              background: `${COLORS.primary}30`,
              border: `1px solid ${COLORS.primary}`,
            }}
          />
          <span style={{ color: COLORS.lightGray, fontSize: 12 }}>Réservé</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 4,
              background: COLORS.dark,
              border: `1px solid ${COLORS.primary}30`,
            }}
          />
          <span style={{ color: COLORS.lightGray, fontSize: 12 }}>Disponible</span>
        </div>
      </div>
    </div>
  );
};
