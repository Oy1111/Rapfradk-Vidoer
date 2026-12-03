import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { getStyle } from "../styles";
import { HookBox } from "./HookBox";
import { KineticText } from "./KineticText";
import { OutroCard } from "./OutroCard";
import { getActiveLine } from "./timing";
import type { SongData } from "./types";
import { Watermark } from "./Watermark";

/** Hovedkomposition: stil-baggrund → lyrik → hook → outro → watermark (altid øverst). */
export const LyricVideo: React.FC<{ song: SongData }> = ({ song }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const time = frame / fps;
  const style = getStyle(song.style);
  const { line, index, progress } = getActiveLine(song.lines, time);

  const hookDur = song.hook?.duration ?? 2.5;
  const outroDur = song.outro?.duration ?? 3;
  const outroFrom = durationInFrames - Math.round(outroDur * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {song.audio && (
        <Audio
          src={staticFile(song.audio)}
          startFrom={Math.round((song.audioStart ?? 0) * fps)}
        />
      )}

      <style.Background
        song={song}
        time={time}
        activeLine={line}
        lineIndex={index}
        lineProgress={progress}
      />

      {frame < outroFrom && <KineticText line={line} time={time} theme={style.theme} />}

      {song.hook && (
        <Sequence durationInFrames={Math.round(hookDur * fps)} layout="none">
          <HookBox text={song.hook.text} duration={hookDur} />
        </Sequence>
      )}

      <Sequence from={outroFrom}>
        <OutroCard title={song.title} artist={song.artist} text={song.outro?.text} />
      </Sequence>

      <Watermark />
    </AbsoluteFill>
  );
};
