import type { Face } from "./face.js";
import type { FittedShape } from "./shape.js";
import type { Point } from "./silhouette.js";
type Matrix2 = readonly [number, number, number, number];
/** Projected center and outline in body space, with the local basis for textured eyes. */
interface RenderedEye extends Point {
    readonly matrix: Matrix2;
    readonly points: readonly Point[];
    readonly width: number;
    readonly height: number;
}
/** Contract both eyes and their displacement along rays from the body origin.
 * A radial clearance profile can have disconnected fits along a translated gaze path.
 * On a ray the angle stays fixed, so every outline point has a single continuous limit.
 */
declare function fitEyes(face: Face, shape: FittedShape): RenderedEye[];
export { fitEyes };
export type { RenderedEye };
