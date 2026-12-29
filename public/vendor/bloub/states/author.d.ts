import type { Stance } from "../geometry/body.js";
import type { EyeShape, Face, HeadGaze } from "../geometry/face.js";
import type { Clip } from "./define.js";
/** Opaque clip identity, independent of labels or preset names. */
declare const CLIP: unique symbol;
type Side = "left" | "right" | "both";
interface MotionPose {
    /** Smoothed intensity from 0 to 1, absent when no input is connected. */
    readonly level: number | undefined;
    /** Live input weight from 0 to 1 while replacing the preview. */
    readonly input: number;
    readonly gaze: HeadGaze;
    readonly eyes: Face["eyes"];
    gap: number;
    wave(phase?: number, cycles?: number): number;
    bump(start: number, peak: number, release: number, end: number): number;
    /** Merge offsets in radii, clockwise turn in degrees and unitless weights. */
    move(fields: Partial<Stance>): void;
    aim(target: Partial<HeadGaze>, weight?: number): void;
    eye(side: Side, patch: Partial<EyeShape>, weight?: number): void;
    close(side: Side, amount: number): void;
}
interface StatePose extends MotionPose {
    /** Peak time and full length in seconds, within this cycle. */
    blink(timing: {
        at: number;
        duration: number;
    }): void;
}
interface ActionPose extends MotionPose {
    readonly direction: -1 | 1;
}
interface StateOptions {
    name?: string;
    /** Loop duration, entry blend and poster time in seconds. */
    duration: number;
    enter?: number;
    posterAt?: number;
    follow?: boolean;
    allowActions?: boolean;
    /** Compute the loop pose from progress and p. Blending can sample the same progress more than once. */
    pose(progress: number, p: StatePose): void;
}
interface ActionOptions {
    name?: string;
    /** Reference duration and interruption blend in seconds. */
    duration: number;
    handoff?: number;
    /** Fraction of the underlying body movement displaced at the peak. */
    takeover?: number;
    direction?: "same" | "opposite";
    /** Fraction of the action to protect from automatic blinks, plus a tail in seconds. */
    protectBlink?: {
        until: number;
        tail?: number;
    };
    adapt?: boolean;
    /** Apply the gesture to p. The same progress may be sampled with different underlying poses. */
    pose(progress: number, p: ActionPose): void;
}
interface CustomState {
    readonly kind: "state";
    readonly name: string;
    readonly [CLIP]: Clip;
}
interface CustomAction {
    readonly kind: "action";
    readonly name: string;
    readonly [CLIP]: Clip;
}
declare function clipOf(value: CustomState | CustomAction, kind: "state" | "action"): Clip | undefined;
declare function defineState(options: StateOptions): CustomState;
declare function defineAction(options: ActionOptions): CustomAction;
export { defineState, defineAction, clipOf };
export type { CustomAction, CustomState, ActionOptions, StateOptions, ActionPose, StatePose, MotionPose, };
