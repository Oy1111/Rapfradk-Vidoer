import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadBebas } from "@remotion/google-fonts/BebasNeue";

/** Fed condensed hovedskrift til lyrikken. */
export const { fontFamily: MAIN_FONT } = loadAnton("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
/** Accent-/display-skrift til hook, watermark og outro. */
export const { fontFamily: ACCENT_FONT } = loadBebas("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
