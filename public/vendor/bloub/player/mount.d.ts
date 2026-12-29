import type { AvatarOptions, MountedAvatar } from "./types.js";
/** Mount an avatar on a canvas. Call destroy before discarding the canvas. */
declare function mountAvatar(canvas: HTMLCanvasElement, initial?: AvatarOptions): MountedAvatar;
export { mountAvatar };
