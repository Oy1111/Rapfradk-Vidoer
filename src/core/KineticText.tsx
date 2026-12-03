import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { MAIN_FONT } from "./fonts";
import { getTimedWords } from "./timing";
import type { LyricLine, StyleTheme } from "./types";

/**
 * Fast kanal-typografi: ord poppes ind ét ad gangen, highlight-ord bliver større og farvede.
 * Linjen fader ud de sidste 0,15 sek.
 */
export const KineticText: React.FC<{
  line: LyricLine | null;
  time: number;
  theme: StyleTheme;
}> = ({ line, time, theme }) => {
  const { fps } = useVideoConfig();
  if (!line) return null;

  const words = getTimedWords(line);
  const fadeOut = interpolate(time, [line.end - 0.15, line.end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        top: `${theme.textY ?? 50}%`,
        transform: "translateY(-50%)",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "baseline",
        columnGap: 26,
        rowGap: 4,
        opacity: fadeOut,
      }}
    >
      {words.map((w, i) => {
        const local = (time - w.start) * fps;
        const pop = spring({ frame: local, fps, config: { damping: 12, stiffness: 180, mass: 0.6 } });
        const visible = local >= 0;
        const size = w.highlighted ? 150 : 118;
        return (
          <span
            key={i}
            style={{
              fontFamily: MAIN_FONT,
              fontSize: size,
              lineHeight: 0.95,
              letterSpacing: 1,
              textTransform: "uppercase",
              color: w.highlighted ? theme.highlightColor : theme.textColor,
              opacity: visible ? 1 : 0,
              transform: `translateY(${(1 - pop) * 40}px) scale(${0.7 + pop * 0.3})`,
              display: "inline-block",
              textShadow: `0 6px 0 ${theme.shadowColor}, 0 0 28px ${theme.shadowColor}`,
              WebkitTextStroke: `3px ${theme.shadowColor}`,
              paintOrder: "stroke fill",
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};
