import type { FittedShape } from "./shape.js";
/** Body offsets in radii, clockwise turn in degrees and unitless deformation weights. */
interface Stance {
    readonly x: number;
    readonly y: number;
    readonly turn: number;
    readonly squash: number;
    readonly scale: number;
    readonly ground: number;
}
/** Extra translation in reference radii and clockwise rotation in radians. */
interface Lean {
    readonly x: number;
    readonly y: number;
    readonly roll: number;
}
/** Height of the live loop's bottom relative to the resting foot, in body radii. */
declare function footOffset(shape: FittedShape, stance: Stance, lean?: Lean): number;
declare function bodyMotion(shape: FittedShape, stance: Stance, lean?: Lean): {
    x: number;
    y: number;
    scaleX: number;
    scaleY: number;
    roll: number;
};
export { bodyMotion, footOffset };
export type { Lean, Stance };
