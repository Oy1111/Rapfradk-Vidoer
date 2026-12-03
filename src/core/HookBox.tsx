import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ACCENT_FONT } from "./fonts";

/** Valgfri hook-boks øverst i starten (fx "VENT PÅ DROPPET"). */
export const HookBox: React.FC<{ text: string; duration: number }> = ({ text, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inP = spring({ frame, fps, config: { damping: 14 } });
  const out = interpolate(frame, [(duration - 0.3) * fps, duration * fps], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        top: 230,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: out,
        transform: `translateY(${(1 - inP) * -80}px)`,
      }}
    >
      <div
        style={{
          fontFamily: ACCENT_FONT,
          fontSize: 72,
          letterSpacing: 4,
          color: "#111",
          background: "#fff",
          padding: "14px 34px 8px",
          borderRadius: 14,
          boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
          maxWidth: 860,
          textAlign: "center",
        }}
      >
        {text}
      </div>
    </div>
  );
};
