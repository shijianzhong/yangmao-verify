/** Radius of the reference circle in design units. */
declare const DESIGN_RADIUS = 100;
/** Length of the shorter canvas side in reference radii. */
declare const VIEW_EXTENT: number;
/** Default horizontal and vertical eye travel in reference radii. */
declare const STANDARD_TRAVEL: readonly [0.74, 0.68];
/** Maximum eye spacing before projection, in reference radii. */
declare const MAX_EYE_GAP = 2;
/** Time in seconds for a shape, expression or resting gaze change. */
declare const APPEARANCE_DURATION = 0.3;
/** Radians per turn. Supplies TAU in webgl/shaders/body.frag.ts, materials/outline.glsl.ts and materials/plush/shaders/common.glsl.ts. */
declare const TAU: number;
/**
 * Sample count for RADIAL_SAMPLES in webgl/shaders/body.frag.ts and SAMPLE_COUNT in materials/outline.glsl.ts.
 * Index wrapping requires a power of two. Each vec4 holds four radii.
 */
declare const RADIAL_SAMPLES = 512;
/** Eye vertices per path. Supplies MAX_PATH_POINTS in webgl/shaders/path.frag.ts and materials/sticker/body.frag.ts. */
declare const MAX_PATH_POINTS = 80;
/** Antialiasing padding in device pixels. Covers ANTIALIAS_HALF_WIDTH in the fragment shaders. */
declare const EDGE_MARGIN_PIXELS = 1.5;
export { APPEARANCE_DURATION, STANDARD_TRAVEL, TAU, EDGE_MARGIN_PIXELS, DESIGN_RADIUS, VIEW_EXTENT, RADIAL_SAMPLES, MAX_PATH_POINTS, MAX_EYE_GAP, };
