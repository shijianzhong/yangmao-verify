import type { Point } from "./silhouette.js";
/** A closed run of cubic Béziers. Keep the first anchor of each segment only once. */
declare function sampleCubics(controls: readonly Point[], steps: number): Point[];
export { sampleCubics };
