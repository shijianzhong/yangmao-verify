interface Point {
    readonly x: number;
    readonly y: number;
}
/** Body outline in units of the reference circle's radius. */
interface Silhouette {
    /** Equal angular intervals clockwise from the positive x-axis. */
    readonly radii: readonly number[];
}
/** Body sample angles in radians, clockwise from the positive x-axis. */
declare const SAMPLE_ANGLES: number[];
/** Interpolate the radius between the two nearest samples. */
declare function radiusAt(radii: readonly number[], angle: number): number;
declare function blendRadii(from: readonly number[], to: readonly number[], t: number): readonly number[];
export { SAMPLE_ANGLES, radiusAt, blendRadii };
export type { Point, Silhouette };
