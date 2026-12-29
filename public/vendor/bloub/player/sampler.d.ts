import type { Frame } from "../drawing.js";
import type { Point } from "../geometry/silhouette.js";
import type { ActionDirection, Clip } from "../states/define.js";
import type { ResolvedOptions } from "./options.js";
interface GestureRequest {
    readonly action: Clip;
    readonly direction: ActionDirection | undefined;
}
declare function createSampler(idleOffset?: number): {
    readonly clock: number;
    sample: (options: ResolvedOptions, ms: number, pointer: Point | null, gesture: GestureRequest | undefined) => Frame;
    rewind: () => void;
    suspend: () => void;
};
export { createSampler };
export type { GestureRequest };
