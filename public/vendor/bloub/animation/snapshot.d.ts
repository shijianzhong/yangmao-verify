import type { Frame } from "../drawing.js";
import type { Lean } from "../geometry/body.js";
import type { HeadGaze } from "../geometry/face.js";
import type { FittedShape } from "../geometry/shape.js";
import type { Pose } from "../states/poses.js";
type CapturedPose = (direction: HeadGaze) => Pose;
/** Preserve the visible pose as the underlying gaze changes, even at a held time. */
declare function capturePose(pose: Pose, reference: HeadGaze): CapturedPose;
declare function blendPoses(from: Pose, to: Pose, t: number): Pose;
/** Fit once, after composing the loop, expression and gesture at this time. */
declare function renderFrame(pose: Pose, shape: FittedShape, size?: number, lean?: Lean): Frame;
export { blendPoses, capturePose, renderFrame };
export type { CapturedPose };
