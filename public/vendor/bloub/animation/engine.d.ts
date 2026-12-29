import type { Frame } from "../drawing.js";
import type { Face } from "../geometry/face.js";
import type { ShapeGeometry } from "../geometry/shape.js";
import type { ActionDirection } from "../states/define.js";
import type { Look } from "../states/gaze.js";
import type { ActionValue, StateValue } from "../states/index.js";
interface EngineOptions {
    /** Starting state. Defaults to idle. */
    state?: StateValue;
    /** Resting body, built in or custom. Defaults to the circle. */
    shape?: ShapeGeometry;
    /** Resting face, built in or custom. Defaults to natural. */
    face?: Face;
    /** Time in seconds at which the starting state begins. Defaults to zero. */
    now?: number;
}
/** All times are in seconds on a monotonic clock owned by the caller. */
interface AvatarEngine {
    /** Enter a new loop, blending from the visible pose. */
    setState(id: StateValue, now: number): void;
    /** Play one gesture over the current loop. Sleep ignores gestures. */
    play(id: ActionValue, now: number, direction?: ActionDirection): void;
    setShape(shape: ShapeGeometry, now: number): void;
    setFace(face: Face, now: number): void;
    /** Replace the look. Omitted fields reset to natural gaze, drift and blinking. */
    setLook(look?: Partial<Look>): void;
    /** Normalized input at the given time in seconds (default last sample). Omitting a live level fades to silence. */
    setLevel(level?: number, now?: number): void;
    /** Optional CSS canvas size applies optical correction to the final pose. */
    sample(now: number, size?: number): Frame;
}
declare function createEngine(options?: EngineOptions): AvatarEngine;
export { createEngine };
export type { EngineOptions, AvatarEngine };
