/** Set the size of a drawing buffer. Returns whether it changed, since assigning it clears the canvas. */
declare function resizeBuffer(canvas: HTMLCanvasElement | OffscreenCanvas, width: number, height: number): boolean;
export { resizeBuffer };
