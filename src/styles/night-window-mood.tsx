import React from "react";
import { AbsoluteFill, interpolate, random } from "remotion";
import type { StyleDefinition, StyleProps } from "../core/types";

/**
 * Sen nat & oplyst vindue: mørk facade med et gitter af vinduer.
 * For hver ny linje tændes ét nyt vindue varmt; kameraet glider langsomt op ad facaden.
 */
const COLS = 5;
const ROWS = 12;

const Background: React.FC<StyleProps> = ({ time, lineIndex, lineProgress }) => {
  const pan = interpolate(time, [0, 60], [0, -500], { extrapolateRight: "clamp" });
  const litCount = Math.max(1, lineIndex + 1);
  const lit = new Set(
    Array.from({ length: litCount }, (_, i) => Math.floor(random(`win-${i}`) * COLS * ROWS)),
  );
  const newest = Math.floor(random(`win-${litCount - 1}`) * COLS * ROWS);
  const flicker = 0.85 + Math.sin(time * 9) * 0.05;

  return (
    <AbsoluteFill style={{ background: "linear-gradient(#05070f, #0b1020 60%, #05060a)", overflow: "hidden" }}>
      {/* Stjerner */}
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute" }}>
        {Array.from({ length: 60 }).map((_, i) => (
          <circle
            key={i}
            cx={random(`s-x-${i}`) * 1080}
            cy={random(`s-y-${i}`) * 500}
            r={random(`s-r-${i}`) * 2 + 0.5}
            fill="#fff"
            opacity={0.3 + Math.sin(time * 2 + i) * 0.2}
          />
        ))}
      </svg>

      {/* Facade */}
      <div
        style={{
          position: "absolute",
          left: 120,
          right: 120,
          top: 380,
          height: 2100,
          background: "#0d0f16",
          boxShadow: "0 0 120px rgba(0,0,0,0.9)",
          transform: `translateY(${pan}px)`,
          display: "grid",
          gridTemplateColumns: `repeat(${COLS}, 1fr)`,
          gap: 46,
          padding: 56,
        }}
      >
        {Array.from({ length: COLS * ROWS }).map((_, i) => {
          const on = lit.has(i);
          const isNew = i === newest;
          const glow = isNew ? interpolate(lineProgress, [0, 0.15], [0, 1], { extrapolateRight: "clamp" }) : 1;
          return (
            <div
              key={i}
              style={{
                height: 120,
                background: on
                  ? `rgba(255, ${190 + (i % 3) * 15}, 110, ${glow * flicker})`
                  : "#151925",
                boxShadow: on ? `0 0 ${50 * glow}px rgba(255,190,100,${0.6 * glow})` : "none",
                borderTop: "6px solid #07080c",
              }}
            />
          );
        })}
      </div>

      {/* Mørk tone i bunden så teksten står skarpt */}
      <AbsoluteFill style={{ background: "linear-gradient(transparent 45%, rgba(0,0,0,0.75))" }} />
    </AbsoluteFill>
  );
};

export const nightWindowMood: StyleDefinition = {
  name: "night-window-mood",
  description: "Mørk natfacade hvor et nyt varmt vindue tændes for hver linje.",
  theme: { textColor: "#ffffff", highlightColor: "#ffc94d", shadowColor: "#000000", textY: 66 },
  Background,
};
