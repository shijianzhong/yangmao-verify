type Blend<T> = (from: T, to: T, t: number) => T;
/** Repeated retargets need a nonzero initial velocity to follow a moving input. */
declare function appearanceWeight(now: number, start: number, redirected: boolean): number;
declare function createTween<T>(initial: T, blend: Blend<T>): {
    at: (now: number) => T;
    redirect: (target: T, now?: number) => void;
};
export { appearanceWeight, createTween };
