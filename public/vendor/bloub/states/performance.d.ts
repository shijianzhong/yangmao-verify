import type { Face } from "../geometry/face.js";
declare function performanceFor(face: Face, id: string, loop: boolean, adapt?: boolean): {
    expression: "concern" | "curious" | "drowsy" | "firm" | "focus" | "natural" | "smile" | "surprise" | "unsure";
    blink: ((eye: import("../geometry/face.js").EyeShape, side: "left" | "right") => import("../geometry/face.js").EyeShape) | undefined;
    gain: number;
    time: number;
};
export { performanceFor };
