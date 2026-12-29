import type { Lean } from "../geometry/body.js";
import type { Face } from "../geometry/face.js";
import type { FittedShape } from "../geometry/shape.js";
import type { ActionDirection, Clip } from "../states/define.js";
import type { Look } from "../states/gaze.js";
interface PlaybackOptions {
    readonly state: Clip;
    readonly shape: FittedShape;
    readonly face: Face;
    readonly now?: number;
    readonly idleOffset?: number;
}
/** Shared timeline for validated inputs from the player and the headless engine. */
declare function createPlaybackEngine(options: PlaybackOptions): {
    syncAccent: (now: number, time: number | undefined, onset: number | undefined) => void;
    setState: (next: Clip, now: number, level: number | undefined) => void;
    play: (clip: Clip, now: number, side?: ActionDirection, audio?: {
        start: number;
        time: number;
    }) => {
        base: import("../states/poses.js").Pose;
        voice: {
            level?: never;
            input?: never;
        } | {
            level: number;
            input: number;
        };
        silhouette: Required<import("../geometry/shape.js").ShapeGeometry>;
    } | undefined;
    setShape: (target: Required<import("../geometry/shape.js").ShapeGeometry>, now?: number) => void;
    setFace: (next: Face, now?: number) => void;
    setLook: (next: Look, horizontal?: number, tilt?: Lean) => void;
    setLevel: (next: number | undefined, now: number) => void;
    sample: (now: number, size?: number, action?: Clip, side?: ActionDirection) => import("../drawing.js").Frame;
};
type PlaybackEngine = ReturnType<typeof createPlaybackEngine>;
export { createPlaybackEngine };
export type { PlaybackEngine };
