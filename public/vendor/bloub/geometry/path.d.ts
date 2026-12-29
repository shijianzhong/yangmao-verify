import type { Point } from "./silhouette.js";
/** Read a single closed SVG contour using the catalog's absolute M, C, L and Z commands. */
declare function pathControls(path: string): Point[];
/** Match the design export, including its conversion of negative zero to zero. */
declare function roundSample(value: number): number;
export { pathControls, roundSample };
