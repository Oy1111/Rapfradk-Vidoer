import React from "react";
import { Composition } from "remotion";
import { LyricVideo } from "./core/LyricVideo";
import { songs } from "./songs";

/** Én 1080x1920-komposition pr. sang i src/songs/. */
export const RemotionRoot: React.FC = () => (
  <>
    {Object.entries(songs).map(([id, song]) => {
      const fps = song.fps ?? 30;
      return (
        <Composition
          key={id}
          id={id}
          component={LyricVideo}
          width={1080}
          height={1920}
          fps={fps}
          durationInFrames={Math.round(song.durationInSeconds * fps)}
          defaultProps={{ song }}
        />
      );
    })}
  </>
);
