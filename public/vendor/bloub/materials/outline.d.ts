import type { Frame, Rgb } from "../drawing.js";
import type { Primitives } from "../webgl/primitives.js";
import type { Program } from "../webgl/program.js";
/** Scale the print and its eyes together, leaving the player's motion in canvas space. */
declare function placeOutline(primitives: Primitives, program: Program, frame: Frame, color: Rgb, pixel: number, scale: number): {
    pose: {
        x: number;
        y: number;
        roll: number;
        scaleX: number;
        scaleY: number;
    };
    localPixel: number;
};
export { placeOutline };
