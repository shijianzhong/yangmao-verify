import type { EyeShape } from "./face.js";
import type { Point } from "./silhouette.js";
/** Optical sizing creates new objects. Only the four curve parameters affect the outline. */
declare function eyeOutline(eye: EyeShape): readonly Point[];
export { eyeOutline };
