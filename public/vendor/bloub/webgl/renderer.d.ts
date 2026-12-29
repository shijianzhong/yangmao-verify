import type { AvatarColors, Frame } from "../drawing.js";
import type { SurfaceBinding, SurfaceInput } from "./surface.js";
declare function createRenderer(gl: WebGL2RenderingContext): {
    draw: (frame: Frame, colors: AvatarColors, input: SurfaceInput) => void;
    dispose: () => void;
    release: ({ create, owner }: SurfaceBinding) => void;
};
export { createRenderer };
