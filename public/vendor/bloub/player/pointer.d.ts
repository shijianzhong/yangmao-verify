/** Read layout once for gaze and contact, which use different coordinate scales. */
declare function trackPointer(canvas: HTMLCanvasElement): {
    start: (contact: boolean) => void;
    stop: () => void;
    read: (follow: boolean) => {
        gaze: {
            x: number;
            y: number;
        } | null;
        contact: {
            x: number;
            y: number;
            pressed: boolean;
        } | null;
    } | null;
};
export { trackPointer };
