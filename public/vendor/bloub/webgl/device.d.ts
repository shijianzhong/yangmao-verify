import type { AvatarColors, Frame } from "../drawing.js";
import type { SurfaceInput } from "./surface.js";
interface DeviceListener {
    onLost(): void;
    onRestored(): void;
}
/** The drawing side of one mounted canvas. */
interface DeviceConnection {
    /** Draw and present a frame. Returns false if the context is lost. */
    draw(frame: Frame, colors: AvatarColors, input: Omit<SurfaceInput, "owner">): boolean;
    /** Start a fresh instance on the next draw, retaining any shared programs. */
    renew(): void;
    release(): void;
    disconnect(): void;
}
/** Connect a canvas to WebGL 2. Returns undefined if it is not available. */
declare function connectDevice(canvas: HTMLCanvasElement, listener: DeviceListener): DeviceConnection | undefined;
export { connectDevice };
export type { DeviceConnection };
