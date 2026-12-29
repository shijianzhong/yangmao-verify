import type { Rgb, Transform } from "../drawing.js";
import type { Point } from "../geometry/silhouette.js";
import type { Program } from "./program.js";
type Primitives = ReturnType<typeof createPrimitives>;
declare function createPrimitives(gl: WebGL2RenderingContext): {
    bind: () => void;
    dispose: () => void;
    place: (program: Program, { scaleX, scaleY, x, y, roll }: Transform, pixel: number) => void;
    drawPath: (points: readonly Point[], color: Rgb, margin: number) => void;
    uploadPath: (program: Program, points: readonly Point[], margin: number) => void;
    path: Program;
};
export { createPrimitives };
export type { Primitives };
