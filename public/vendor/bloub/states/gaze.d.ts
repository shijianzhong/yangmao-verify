import type { HeadGaze } from "../geometry/face.js";
/** Gaze applied on top of the resting face. */
interface Look {
    /** Target horizontal turn in degrees. */
    readonly yaw: number;
    /** Target vertical turn in degrees. */
    readonly pitch: number;
    /** Blend from the resting direction at 0 to the target direction at 1. */
    readonly mix: number;
    /** Extra rotation in degrees subtracted from yaw after blending. */
    readonly spin: number;
    /** Strength of the automatic gaze drift from 0 to 1. */
    readonly wander: number;
    /** Blink strength from 0 (disabled) to 1 (full). */
    readonly blink: number;
}
/** Use the expression's own gaze with normal drift and blinking. */
declare const NATURAL_LOOK: Look;
/** The damped offsets already include strength. Apply it only once in directGaze. */
declare function lookToward(x: number, y: number, strength: number): Look;
/** Turn a resting gaze toward the target of a look, then add its spin. */
declare function directGaze({ yaw, pitch, roll }: HeadGaze, look: Look): HeadGaze;
export { NATURAL_LOOK, lookToward, directGaze };
export type { Look };
