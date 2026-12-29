/** Dimensions are in body radii before bending and projection. */
interface EyeShape {
    readonly width: number;
    readonly height: number;
    /** Clockwise rotation in degrees. */
    readonly tilt: number;
    readonly open: number;
    /** Rise of the midline. Positive values arch upward. */
    readonly bend?: number;
    readonly dy?: number;
    /** From capsule (0) to ellipse (1). */
    readonly oval?: number;
}
interface HeadGaze {
    /** Horizontal turn, positive to the right. */
    readonly yaw: number;
    /** Vertical turn, positive upward. */
    readonly pitch: number;
    /** Clockwise rotation in degrees. */
    readonly roll: number;
}
interface Face {
    readonly gaze: HeadGaze;
    /** Horizontal eye spacing in body radii before projection. */
    readonly gap: number;
    readonly eyes: readonly [EyeShape, EyeShape];
}
declare function eye(width: number, height: number, tilt?: number, bend?: number, dy?: number, oval?: number): EyeShape;
declare function eyePair(width: number, height: number, tilt?: number, bend?: number, dy?: number, oval?: number): Face["eyes"];
declare function createFace([yaw, pitch, roll]: readonly [number, number, number], gap: number, eyes: Face["eyes"]): Face;
declare function blendEyes(from: EyeShape, to: EyeShape, t: number): EyeShape;
declare function blendGaze(from: HeadGaze, to: HeadGaze, t: number): HeadGaze;
declare function blendFaces(from: Face, to: Face, t: number): Face;
/** Enlarge the full eye and favor thickness over span on wide lids. */
declare function opticalFace<T extends Face>(base: T, size: number): T;
export { eye, eyePair, createFace, blendEyes, blendGaze, blendFaces, opticalFace };
export type { EyeShape, HeadGaze, Face };
