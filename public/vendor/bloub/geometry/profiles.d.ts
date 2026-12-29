/** Measure the outermost edge and the innermost eye limit along each shader direction. */
declare function pathProfile(path: string, unitCircle: boolean): {
    radii: number[];
    safeRadii: number[];
};
/** Custom outlines and optional clearance samples use reference radii. */
declare function radialProfile(radii: readonly number[], clearance?: readonly number[]): {
    radii: readonly number[];
    safeRadii: readonly number[];
};
export { pathProfile, radialProfile };
