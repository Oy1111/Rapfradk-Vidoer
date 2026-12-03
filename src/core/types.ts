import type React from "react";

/** Én tekstlinje i sangen. Tider er i sekunder fra lydens start. */
export type LyricLine = {
  start: number;
  end: number;
  text: string;
  /** Ord der fremhæves (sammenlignes uden store/små bogstaver og tegnsætning). */
  highlight?: string[];
  /** Valgfrie ord-tider (sekunder). Mangler de, fordeles ordene jævnt over linjen. */
  words?: { text: string; start: number }[];
  /** Valgfrit motiv/asset for netop denne linje (sti under public/, fx "assets/mont.png"). */
  asset?: string;
};

export type SongData = {
  title: string;
  artist: string;
  /** Sti under public/, fx "audio/sang.mp3". Udelad for en lydløs prøve. */
  audio?: string;
  /** Hvor i lydfilen videoen starter (sekunder). */
  audioStart?: number;
  durationInSeconds: number;
  fps?: 30 | 60;
  /** Navn på en stil registreret i src/styles/index.ts. */
  style: string;
  /** Valgfri hook-boks øverst i starten af videoen. */
  hook?: { text: string; duration?: number };
  /** Outro-kort de sidste sekunder. */
  outro?: { text?: string; duration?: number };
  /** Navngivne assets stilen kan bruge, fx { "portrait": "assets/kunstner.png" }. */
  assets?: Record<string, string>;
  lines: LyricLine[];
};

/** Det en stil får at arbejde med på hver frame. */
export type StyleProps = {
  song: SongData;
  /** Tid i sekunder fra videoens start. */
  time: number;
  activeLine: LyricLine | null;
  lineIndex: number;
  /** 0–1 hvor langt vi er i den aktive linje. */
  lineProgress: number;
};

export type StyleTheme = {
  textColor: string;
  highlightColor: string;
  /** Farve på tekstens skygge/kontur. */
  shadowColor: string;
  /** Lodret placering af teksten i % fra toppen. */
  textY?: number;
};

export type StyleDefinition = {
  name: string;
  description: string;
  theme: StyleTheme;
  Background: React.FC<StyleProps>;
};
