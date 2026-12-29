import type { Clip } from "../states/define.js";
import type { Appearance } from "../states/poses.js";
/** Each loop keeps its voice and skipped blinks while fading out. */
declare function createLoop(state: Clip, startedAt: number, idleOffset: number, level?: number): {
    state: Clip<string>;
    startedAt: number;
    morphEnd: number;
    voiceAt: (now: number) => {
        level?: never;
        input?: never;
    } | {
        level: number;
        input: number;
    };
    setLevel: (value: number | undefined, now: number) => void;
    pose: (now: number, input: Appearance, voice?: {
        level?: never;
        input?: never;
    } | {
        level: number;
        input: number;
    }) => import("../states/poses.js").Pose;
    protect: (now: number, until?: number) => void;
    leave: (now: number) => {
        pose: (time: number, input: Appearance) => import("../states/poses.js").Pose;
        protect: (now: number, until?: number) => void;
    };
};
export { createLoop };
