declare function clamp(value: number, min?: number, max?: number): number;
declare function lerp(from: number, to: number, t: number): number;
/** Log-logistic weight for a detail at small sizes. Size and midpoint are projected CSS pixels. */
declare function sizeWeight(size: number, midpoint: number, slope: number): number;
/** Wrap a value into [0, period), including negative values. */
declare function wrap(value: number, period?: number): number;
declare function ramp(t: number, start: number, end: number): number;
/** The motion curves come to rest with zero velocity and acceleration. */
declare function ease(t: number, start: number, end: number): number;
/** Rise, hold and release within one cycle. */
declare function pulse(t: number, start: number, peak: number, release: number, end: number): number;
declare function radians(degrees: number): number;
export { clamp, lerp, sizeWeight, wrap, radians, ramp, ease, pulse };
