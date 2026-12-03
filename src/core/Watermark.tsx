import React from "react";
import { AbsoluteFill } from "remotion";
import { ACCENT_FONT } from "./fonts";

/** Fast, diskret center-watermark på alle videoer. */
export const Watermark: React.FC<{ opacity?: number }> = ({ opacity = 0.16 }) => (
  <AbsoluteFill
    style={{ justifyContent: "center", alignItems: "center", pointerEvents: "none" }}
  >
    <div
      style={{
        fontFamily: ACCENT_FONT,
        fontSize: 54,
        letterSpacing: 14,
        color: "#ffffff",
        opacity,
        userSelect: "none",
      }}
    >
      RAPFRADK
    </div>
  </AbsoluteFill>
);
