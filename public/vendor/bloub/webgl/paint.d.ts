import type { Frame, Rgb } from "../drawing.js";
import type { Primitives } from "./primitives.js";
/** Helpers draw only the requested part of the current frame, in body space. */
interface Paint {
    body(color: Rgb): void;
    eyes(color: Rgb): void;
}
declare function createPainter(gl: WebGL2RenderingContext, primitives: Primitives): {
    prepare: (frame: Frame, pixel: number, bind?: () => void) => Paint;
    dispose: () => void | undefined;
};
export { createPainter };
export type { Paint };
