import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import type { StyleDefinition, StyleProps } from "../core/types";

/**
 * Tælestreger & stramt fokus: lys papirbaggrund, en tælestreg tegnes for hver linje
 * og et lille ur tikker. Næsten nøgent, så ordene får fuldt fokus.
 */
const Background: React.FC<StyleProps> = ({ time, lineIndex, lineProgress }) => {
  const count = Math.max(0, lineIndex + 1);
  const shake = Math.sin(time * 40) * interpolate(lineProgress, [0, 0.1], [4, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#ece6da", overflow: "hidden" }}>
      {/* Papirlinjer */}
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute" }}>
        {Array.from({ length: 30 }).map((_, i) => (
          <line key={i} x1={0} x2={1080} y1={80 + i * 64} y2={80 + i * 64} stroke="#c9c1b1" strokeWidth={2} />
        ))}
        <line x1={150} x2={150} y1={0} y2={1920} stroke="#d46a6a" strokeWidth={3} />
      </svg>

      {/* Tælestreger */}
      <svg
        viewBox="0 0 1080 600"
        width="100%"
        style={{ position: "absolute", top: 260, transform: `translateX(${shake}px)` }}
      >
        {Array.from({ length: count }).map((_, i) => {
          const group = Math.floor(i / 5);
          const inGroup = i % 5;
          const gx = 200 + (group % 5) * 150;
          const gy = 60 + Math.floor(group / 5) * 190;
          const draw = i === count - 1 ? interpolate(lineProgress, [0, 0.2], [0, 1], { extrapolateRight: "clamp" }) : 1;
          if (inGroup === 4) {
            return (
              <line
                key={i}
                x1={gx - 20}
                y1={gy + 120}
                x2={gx - 20 + 130 * draw}
                y2={gy + 120 - 110 * draw}
                stroke="#1a1a1a"
                strokeWidth={9}
                strokeLinecap="round"
              />
            );
          }
          const x = gx + inGroup * 26;
          return (
            <line
              key={i}
              x1={x}
              y1={gy}
              x2={x + 4}
              y2={gy + 140 * draw}
              stroke="#1a1a1a"
              strokeWidth={9}
              strokeLinecap="round"
            />
          );
        })}
      </svg>

      {/* Ur */}
      <svg viewBox="0 0 200 200" width={200} style={{ position: "absolute", right: 80, bottom: 160 }}>
        <circle cx={100} cy={100} r={86} fill="none" stroke="#1a1a1a" strokeWidth={8} />
        <line
          x1={100}
          y1={100}
          x2={100 + Math.sin(time * 1.2) * 66}
          y2={100 - Math.cos(time * 1.2) * 66}
          stroke="#c0392b"
          strokeWidth={6}
          strokeLinecap="round"
        />
        <line
          x1={100}
          y1={100}
          x2={100 + Math.sin(time * 0.1) * 44}
          y2={100 - Math.cos(time * 0.1) * 44}
          stroke="#1a1a1a"
          strokeWidth={8}
          strokeLinecap="round"
        />
      </svg>
    </AbsoluteFill>
  );
};

export const tallyStressMinimal: StyleDefinition = {
  name: "tally-stress-minimal",
  description: "Papir, tælestreger og et tikkende ur. Ordene i fuldt fokus.",
  theme: { textColor: "#ffffff", highlightColor: "#ff3b30", shadowColor: "#111111", textY: 60 },
  Background,
};
