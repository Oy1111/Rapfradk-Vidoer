import type { LyricLine } from "./types";

export const normalizeWord = (w: string) =>
  w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

/** Finder linjen der er aktiv på tidspunktet `t` (sekunder). */
export const getActiveLine = (
  lines: LyricLine[],
  t: number,
): { line: LyricLine | null; index: number; progress: number } => {
  const index = lines.findIndex((l) => t >= l.start && t < l.end);
  if (index === -1) return { line: null, index: -1, progress: 0 };
  const line = lines[index];
  const progress = Math.min(1, Math.max(0, (t - line.start) / (line.end - line.start)));
  return { line, index, progress };
};

export type TimedWord = { text: string; start: number; highlighted: boolean };

/** Ord med starttider: bruger linjens `words` hvis de findes, ellers jævn fordeling over 80 % af linjen. */
export const getTimedWords = (line: LyricLine): TimedWord[] => {
  const hl = new Set((line.highlight ?? []).map(normalizeWord));
  if (line.words?.length) {
    return line.words.map((w) => ({
      text: w.text,
      start: w.start,
      highlighted: hl.has(normalizeWord(w.text)),
    }));
  }
  const words = line.text.split(/\s+/).filter(Boolean);
  const span = (line.end - line.start) * 0.8;
  const step = words.length > 1 ? span / words.length : 0;
  return words.map((text, i) => ({
    text,
    start: line.start + i * step,
    highlighted: hl.has(normalizeWord(text)),
  }));
};
