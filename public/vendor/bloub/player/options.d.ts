import type { AvatarColors } from "../drawing.js";
import type { Face } from "../geometry/face.js";
import type { FittedShape } from "../geometry/shape.js";
import type { ResolvedMaterial } from "../materials/index.js";
import type { Clip } from "../states/define.js";
import type { SpeechTiming } from "./speech.js";
import type { AvatarOptions } from "./types.js";
/** Default canvas side in CSS pixels. */
declare const DEFAULT_SIZE = 320;
interface Scene {
    readonly state: Clip;
    readonly shape: FittedShape;
    readonly face: Face;
    readonly colors: AvatarColors;
    readonly material: ResolvedMaterial;
    readonly size: number;
    readonly paused: boolean;
    readonly follow: boolean;
}
interface ResolvedOptions {
    readonly scene: Scene;
    readonly level: number | undefined;
    readonly speech: SpeechTiming | undefined;
    readonly onRenderStatus: AvatarOptions["onRenderStatus"];
    readonly onMaterialError: AvatarOptions["onMaterialError"];
}
declare function resolveOptions(options: AvatarOptions, previous?: ResolvedOptions): ResolvedOptions;
/** A held frame ignores changes to audio, pointer tracking and listeners. */
declare function sameHeldFrame(a: Scene, b: Scene): boolean;
export { DEFAULT_SIZE, resolveOptions, sameHeldFrame };
export type { ResolvedOptions, Scene };
