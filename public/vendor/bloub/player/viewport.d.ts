/** Match the drawing buffer to the displayed size. Falls back to `size` while there is no layout. */
declare function fitBuffer(canvas: HTMLCanvasElement, size: number): boolean;
interface ViewportListener {
    /** The displayed size or pixel density may have changed. */
    onResize(): void;
    onVisibilityChange(): void;
}
/** Watch everything outside the options that decides whether and how an avatar is drawn. */
declare function watchViewport(canvas: HTMLCanvasElement, listener: ViewportListener): {
    readonly visible: boolean | undefined;
    disconnect: () => void;
};
export { fitBuffer, watchViewport };
