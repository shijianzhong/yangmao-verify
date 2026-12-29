import type { Primitives } from "../../webgl/primitives.js";
import type { Program } from "../../webgl/program.js";
import { createResources } from "./resources.js";
/** One groom per device. Smaller avatars sample the same fibers through the mip chain. */
declare function createCoat(gl: WebGL2RenderingContext, primitives: Primitives, resources: ReturnType<typeof createResources>): {
    texture: WebGLTexture;
    drawGuards: (program: Program, pixels: number, compact: number) => void;
};
export { createCoat };
