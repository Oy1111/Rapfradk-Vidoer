import type { StyleDefinition } from "../core/types";
import { nightWindowMood } from "./night-window-mood";
import { noirDoubleExposure } from "./noir-double-exposure";
import { tallyStressMinimal } from "./tally-stress-minimal";

/** Registry over alle stilarter. Ny stil: opret src/styles/<navn>.tsx og tilføj den her. */
export const styles: Record<string, StyleDefinition> = {
  [noirDoubleExposure.name]: noirDoubleExposure,
  [nightWindowMood.name]: nightWindowMood,
  [tallyStressMinimal.name]: tallyStressMinimal,
};

export const getStyle = (name: string): StyleDefinition => {
  const style = styles[name];
  if (!style) {
    throw new Error(
      `Ukendt stil "${name}". Tilgængelige: ${Object.keys(styles).join(", ")}`,
    );
  }
  return style;
};
