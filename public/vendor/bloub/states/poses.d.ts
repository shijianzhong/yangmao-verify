import type { Stance } from "../geometry/body.js";
import type { EyeShape, Face } from "../geometry/face.js";
import type { Look } from "./gaze.js";
import type { performanceFor } from "./performance.js";
/** Fixed lid shapes in body radii for action peaks. */
declare const LIDS: {
    reach: EyeShape;
    grin: EyeShape;
    peek: EyeShape;
};
/** Live facial geometry and movement before fitting to a silhouette. */
interface Pose extends Face {
    readonly stance: Stance;
}
interface Appearance extends Face {
    /** Gesture input from the live behavior before body fitting. */
    readonly stance?: Stance;
    /** Compute the live loop's foot only for gestures that need to stay planted. */
    readonly footOffset?: () => number;
    /** Horizontal sign selected once at the trigger. */
    readonly direction?: -1 | 1;
    /** Share of the voice signal coming from the real input, from 0 to 1. */
    readonly input?: number;
    /** Idle blink offset in seconds. */
    readonly idleOffset?: number;
    /** Test a scheduled blink onset in seconds relative to this sample. */
    readonly suppressBlink?: (onset: number) => boolean;
    /** Style reference before applying gaze, expression and gesture changes. */
    readonly character: Face;
    /** Normalized input/output intensity for listen and speak. */
    readonly level?: number | undefined;
    readonly look: Look;
}
type Movement = Partial<Omit<Stance, "ground">> & {
    ground?: number | "plant";
};
type Closure = "blink" | "wink" | keyof typeof LIDS;
interface Timing {
    /** Fraction of the clip, from 0 to 1. */
    progress: number;
    /** Loop period and time since entry in seconds. */
    duration: number;
    elapsed: number;
    /** Share of the underlying stance displaced at the peak. */
    takeover: number;
}
declare function createPose(appearance: Appearance, profile: ReturnType<typeof performanceFor>, time: Timing): {
    gaze: import("../geometry/face.js").HeadGaze;
    eyes: readonly [EyeShape, EyeShape];
    gap: number;
    stance: Stance;
    look: Look;
    expression: "concern" | "curious" | "drowsy" | "firm" | "focus" | "natural" | "smile" | "surprise" | "unsure";
    readonly direction: -1 | 1;
    level: number | undefined;
    input: number;
    idleOffset: number;
    gain: number;
    bump: (start: number, peak: number, release: number, end: number) => number;
    wave: (phase?: number, cycles?: number) => number;
    move: ({ x, y, turn, squash, scale, ground }: Movement, groundWeight?: number) => void;
    aim: (yaw: number, pitch: number, weight?: number, roll?: number) => void;
    changeEyes: (change: (shape: EyeShape, index: 0 | 1) => EyeShape) => void;
    liftEyes: (amount: number, widen?: number) => void;
    shut: (amount: number, which?: number, mode?: Closure) => void;
    blink: (peak: number, blinkDuration: number, period?: number) => number;
    scheduleBlink(timing: {
        at: number;
        duration: number;
    }): void;
    rest(): void;
};
type Performance = ReturnType<typeof createPose>;
export { createPose };
export type { Appearance, Performance, Pose };
