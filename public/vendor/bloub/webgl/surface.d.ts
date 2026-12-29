import type { AvatarColors, Frame } from "../drawing.js";
import type { Point } from "../geometry/silhouette.js";
import type { MaterialSettings } from "../material.js";
import type { Primitives } from "./primitives.js";
/** Pointer relative to the canvas center, in reference radii. */
interface Contact extends Point {
    readonly pressed: boolean;
}
/** One player owns this binding until a replacement has been presented. */
interface SurfaceBinding {
    readonly create: SurfaceFactory;
    readonly owner: object;
}
/** Presentation data for a single draw. */
interface SurfaceInput extends SurfaceBinding {
    readonly settings: MaterialSettings | {
        readonly type: "custom";
        readonly options: object;
    };
    /** Same optical size as expressionAt, in CSS pixels before device scaling. */
    readonly size: number;
    readonly clock: number;
    readonly still: boolean;
    readonly contact: Contact | null;
    readonly onCleanupError: (phase: "release" | "dispose", cause: unknown) => void;
}
interface Surface {
    drawBody(frame: Frame, colors: AvatarColors, pixel: number, input: SurfaceInput): void;
    release?(instance: object): void;
    dispose(): void;
}
type SurfaceFactory = (gl: WebGL2RenderingContext, primitives: Primitives) => Surface;
declare class SurfaceInitError extends Error {
    constructor(cause: unknown);
}
export { SurfaceInitError };
export type { Contact, Surface, SurfaceBinding, SurfaceFactory, SurfaceInput };
