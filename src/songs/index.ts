import type { SongData } from "../core/types";
import eksempel from "./eksempel.json";

/** Alle sange. Ny sang: opret src/songs/<navn>.json og tilføj den her. Nøglen bliver kompositionens id. */
export const songs: Record<string, SongData> = {
  eksempel: eksempel as SongData,
};
