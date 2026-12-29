import type { Primitives } from "./primitives.js";
/** Reset the state used by the shared renderer without synchronous GL queries. */
declare function createBoundary(gl: WebGL2RenderingContext, primitives: Primitives): {
    run: <T>(callback: () => T) => T;
    target: () => void;
};
export { createBoundary };
