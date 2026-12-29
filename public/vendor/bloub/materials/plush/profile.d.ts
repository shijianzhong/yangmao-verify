import type { Transform } from "../../drawing.js";
/** The input radii are immutable. A new pose can rotate the same profile without uploading it. */
declare function createProfile(gl: WebGL2RenderingContext): (radii: readonly number[], transform: Transform) => number;
export { createProfile };
