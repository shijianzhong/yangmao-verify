/** All distances are in units of the reference circle's radius. */
interface ShapeGeometry {
    /** Equal angular intervals, clockwise from the positive x-axis. */
    readonly radii: readonly number[];
    readonly zoom: number;
    readonly shiftY: number;
    /** Height of the eye baseline relative to the optical center. */
    readonly faceY?: number;
    /** Maximum horizontal and vertical eye travel. */
    readonly travel?: readonly [number, number];
    /** Eye clearance limits at the same angles as the body. */
    readonly safeRadii?: readonly number[];
}
type FittedShape = Required<ShapeGeometry>;
declare function frameRadii(shape: FittedShape): readonly number[];
declare function fitShape(shape: ShapeGeometry): FittedShape;
declare function blendShapes(from: FittedShape, to: FittedShape, t: number): FittedShape;
export { fitShape, blendShapes, frameRadii };
export type { ShapeGeometry, FittedShape };
