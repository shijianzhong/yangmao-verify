import type { Primitives } from "../../webgl/primitives.js";
import type { Surface } from "../../webgl/surface.js";
/** Cloud Plush uses one set of programs per device, with independent interaction per player. */
declare function createPlush(gl: WebGL2RenderingContext, primitives: Primitives): Surface;
export { createPlush };
