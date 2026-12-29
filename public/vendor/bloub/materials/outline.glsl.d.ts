/**
 * Measure distance to actual contour segments in a basis aligned with the ray.
 * Restrict the search to a narrow band around the edge. A radial difference alone
 * makes the trim pinch on steep flanks and at the feet of the ghost.
 */
declare const outline: string;
export { outline };
