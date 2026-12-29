import type { Face } from "../geometry/face.js";
import type { Appearance, Performance, Pose } from "./poses.js";
type ActionDirection = "left" | "right";
interface ClipSource<Id extends string> {
    id: Id;
    /** Duration and entry blend in seconds. Poster is a fraction of the clip. */
    duration: number;
    morph: number;
    handoffLimit?: number;
    poster: number;
    loop?: boolean;
    follow?: boolean;
    allowActions?: boolean;
    direction?: "same" | "opposite";
    protectBlink?: {
        until: number;
        tail?: number;
    };
    takeover?: number;
    adapt?: boolean;
    pose(progress: number, pose: Performance): void;
}
/** Resolved playback policy. All times, including the poster offset, are in seconds. */
interface Clip<Id extends string = string> {
    readonly id: Id;
    readonly duration: number;
    readonly morph: number;
    readonly handoffLimit: number;
    readonly follow: boolean;
    readonly allowActions: boolean;
    readonly direction: ClipSource<Id>["direction"];
    readonly protectBlink: ClipSource<Id>["protectBlink"];
    durationFor(face: Face): number;
    /** Representative time in seconds. Omit the face for the base duration. */
    posterFor(face?: Face): number;
    pose(seconds: number, appearance: Appearance): Pose;
}
declare function createClip<Id extends string>(source: ClipSource<Id>): Clip<Id>;
export { createClip };
export type { ActionDirection, Clip };
