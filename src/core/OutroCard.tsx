import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ACCENT_FONT, MAIN_FONT } from "./fonts";

/** Fast outro: titel, kunstner og LIKE / FØLG / SKRIV. Rendres i en <Sequence>. */
export const OutroCard: React.FC<{ title: string; artist: string; text?: string }> = ({
  title,
  artist,
  text = "LIKE · FØLG · SKRIV",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bg = interpolate(frame, [0, 0.4 * fps], [0, 0.82], { extrapolateRight: "clamp" });
  const pop = (delay: number) =>
    spring({ frame: frame - delay * fps, fps, config: { damping: 12 } });

  return (
    <AbsoluteFill
      style={{
        background: `rgba(0,0,0,${bg})`,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: 30,
      }}
    >
      <div
        style={{
          fontFamily: MAIN_FONT,
          fontSize: 130,
          color: "#fff",
          textTransform: "uppercase",
          textAlign: "center",
          lineHeight: 0.95,
          padding: "0 60px",
          transform: `scale(${pop(0.1)})`,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: ACCENT_FONT,
          fontSize: 64,
          letterSpacing: 8,
          color: "#ffd23f",
          transform: `scale(${pop(0.25)})`,
        }}
      >
        {artist}
      </div>
      <div
        style={{
          marginTop: 60,
          fontFamily: ACCENT_FONT,
          fontSize: 70,
          letterSpacing: 6,
          color: "#111",
          background: "#fff",
          padding: "14px 40px 6px",
          borderRadius: 12,
          transform: `scale(${pop(0.45)})`,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};
