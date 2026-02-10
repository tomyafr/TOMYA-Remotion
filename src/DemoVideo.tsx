import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from "remotion";

export const DemoVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background gradient animation
  const hue = interpolate(frame, [0, 150], [220, 320], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, hsl(${hue}, 70%, 15%), hsl(${hue + 40}, 80%, 25%))`,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Animated circles in background */}
      <AbsoluteFill>
        {[0, 1, 2, 3, 4].map((i) => {
          const delay = i * 8;
          const circleScale = spring({
            fps,
            frame: frame - delay,
            config: { damping: 100, mass: 0.5 },
          });
          const x = [15, 75, 45, 85, 25][i];
          const y = [20, 70, 50, 30, 80][i];
          const size = [120, 80, 100, 60, 90][i];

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
                background: `hsla(${hue + i * 30}, 60%, 60%, 0.15)`,
                transform: `scale(${circleScale})`,
              }}
            />
          );
        })}
      </AbsoluteFill>

      {/* Title - appears first */}
      <Sequence from={0} durationInFrames={150}>
        <AbsoluteFill
          style={{ justifyContent: "center", alignItems: "center" }}
        >
          <TitleText frame={frame} fps={fps} />
        </AbsoluteFill>
      </Sequence>

      {/* Subtitle - appears after */}
      <Sequence from={30} durationInFrames={120}>
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingTop: 160,
          }}
        >
          <SubtitleText frame={frame - 30} fps={fps} />
        </AbsoluteFill>
      </Sequence>

      {/* Badge - appears last */}
      <Sequence from={60} durationInFrames={90}>
        <AbsoluteFill
          style={{
            justifyContent: "flex-end",
            alignItems: "center",
            paddingBottom: 120,
          }}
        >
          <Badge frame={frame - 60} fps={fps} />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

const TitleText: React.FC<{ frame: number; fps: number }> = ({
  frame,
  fps,
}) => {
  const scale = spring({
    fps,
    frame,
    config: { damping: 200 },
  });

  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        fontSize: 90,
        fontWeight: "bold",
        color: "white",
        textAlign: "center",
        transform: `scale(${scale})`,
        opacity,
        textShadow: "0 4px 30px rgba(0,0,0,0.3)",
        letterSpacing: -2,
      }}
    >
      Remotion + Claude
    </div>
  );
};

const SubtitleText: React.FC<{ frame: number; fps: number }> = ({
  frame,
  fps,
}) => {
  const translateY = spring({
    fps,
    frame,
    config: { damping: 100, mass: 0.8 },
  });

  const y = interpolate(translateY, [0, 1], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        fontSize: 36,
        color: "rgba(255,255,255,0.85)",
        textAlign: "center",
        transform: `translateY(${y}px)`,
        opacity,
        letterSpacing: 4,
        textTransform: "uppercase",
      }}
    >
      Video generation powered by AI
    </div>
  );
};

const Badge: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const scale = spring({
    fps,
    frame,
    config: { damping: 150, mass: 0.6 },
  });

  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        background: "rgba(255,255,255,0.1)",
        backdropFilter: "blur(10px)",
        padding: "16px 32px",
        borderRadius: 50,
        transform: `scale(${scale})`,
        opacity,
        border: "1px solid rgba(255,255,255,0.2)",
      }}
    >
      <div
        style={{
          width: 12,
          height: 12,
          borderRadius: "50%",
          background: "#4ade80",
          boxShadow: "0 0 10px #4ade80",
        }}
      />
      <span
        style={{
          fontSize: 20,
          color: "rgba(255,255,255,0.9)",
          fontWeight: 500,
        }}
      >
        Installation successful
      </span>
    </div>
  );
};
