import type { Transform } from "../../drawing.js";
import type { SurfaceInput } from "../../webgl/surface.js";
interface BrushFrame {
    field: Uint8Array | null;
    drift: readonly [number, number];
}
/** Keep contact history local to each avatar using the shared coat. */
declare function createBrushes(): (input: SurfaceInput, scene: Transform) => BrushFrame;
export { createBrushes };
