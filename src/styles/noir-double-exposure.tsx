import React from "react";
import { AbsoluteFill, Img, interpolate, random, staticFile } from "remotion";
import type { StyleDefinition, StyleProps } from "../core/types";

/**
 * Mørk portræt & double exposure: sort/hvid portræt (assets.portrait) med regnstriber,
 * lysglimt og byens silhuet lagt over via blend-modes. Uden portræt bruges en SVG-silhuet.
 */
const Background: React.FC<StyleProps> = ({ song, time, lineIndex, lineProgress }) => {
  const portrait = song.assets?.portrait;
  const zoom = 1.08 + time * 0.004;
  const flash = interpolate(lineProgress, [0, 0.08, 0.3], [0.5, 0.35, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "#050505", overflow: "hidden" }}>
      {/* Portræt / silhuet */}
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        {portrait ? (
          <Img
            src={staticFile(portrait)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "grayscale(1) contrast(1.5) brightness(0.75)",
            }}
          />
        ) : (
          <svg viewBox="0 0 1080 1920" width="100%" height="100%">
            <defs>
              <radialGradient id="noir-glow" cx="50%" cy="38%" r="55%">
                <stop offset="0%" stopColor="#3a3a3a" />
                <stop offset="100%" stopColor="#050505" />
              </radialGradient>
            </defs>
            <rect width="1080" height="1920" fill="url(#noir-glow)" />
            <path
              d="M540 520c-120 0-200 95-200 220 0 90 40 160 95 200-150 50-260 170-290 360h790c-30-190-140-310-290-360 55-40 95-110 95-200 0-125-80-220-200-220z"
              fill="#000"
            />
          </svg>
        )}
      </AbsoluteFill>

      {/* Bysilhuet som double exposure */}
      <AbsoluteFill style={{ mixBlendMode: "screen", opacity: 0.35 }}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          {Array.from({ length: 14 }).map((_, i) => {
            const w = 60 + random(`b-w-${i}`) * 70;
            const h = 300 + random(`b-h-${i}`) * 700;
            const x = i * 78 - 20;
            const drift = Math.sin(time * 0.3 + i) * 6;
            return (
              <rect key={i} x={x + drift} y={1920 - h} width={w} height={h} fill="#8a8a8a" />
            );
          })}
        </svg>
      </AbsoluteFill>

      {/* Regnstriber */}
      <AbsoluteFill style={{ mixBlendMode: "screen", opacity: 0.5 }}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          {Array.from({ length: 70 }).map((_, i) => {
            const x = random(`r-x-${i}`) * 1180 - 50;
            const speed = 900 + random(`r-s-${i}`) * 900;
            const y = ((random(`r-y-${i}`) * 2200 + time * speed) % 2200) - 200;
            return (
              <line
                key={i}
                x1={x}
                y1={y}
                x2={x - 18}
                y2={y + 110}
                stroke="#ffffff"
                strokeWidth={1.5}
                opacity={0.25 + random(`r-o-${i}`) * 0.4}
              />
            );
          })}
        </svg>
      </AbsoluteFill>

      {/* Lysglimt på hver ny linje */}
      <AbsoluteFill
        style={{
          background: lineIndex % 2 === 0 ? "#ffffff" : "#c9a45c",
          mixBlendMode: "overlay",
          opacity: lineIndex >= 0 ? flash : 0,
        }}
      />

      {/* Vignet */}
      <AbsoluteFill
        style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.85) 100%)" }}
      />
    </AbsoluteFill>
  );
};

export const noirDoubleExposure: StyleDefinition = {
  name: "noir-double-exposure",
  description: "Høj-kontrast sort/hvid portræt med regn, by og lysglimt via blend-modes.",
  theme: { textColor: "#ffffff", highlightColor: "#e8c26a", shadowColor: "#000000", textY: 62 },
  Background,
};
