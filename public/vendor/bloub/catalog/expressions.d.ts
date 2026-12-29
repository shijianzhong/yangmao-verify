import type { Face, EyeShape, HeadGaze } from "../geometry/face.js";
type ExpressionId = (typeof expressions)[number]["id"];
type View = "auto" | keyof typeof views;
interface Expression extends Face {
    readonly id: ExpressionId;
}
/** Resting gaze in degrees, center spacing and eye dimensions in reference radii. */
declare const expressions: readonly [{
    readonly gaze: HeadGaze;
    readonly gap: number;
    readonly eyes: readonly [EyeShape, EyeShape];
    readonly id: "natural";
}, {
    readonly gaze: HeadGaze;
    readonly gap: number;
    readonly eyes: readonly [EyeShape, EyeShape];
    readonly id: "focus";
}, {
    readonly gaze: HeadGaze;
    readonly gap: number;
    readonly eyes: readonly [EyeShape, EyeShape];
    readonly id: "curious";
}, {
    readonly gaze: HeadGaze;
    readonly gap: number;
    readonly eyes: readonly [EyeShape, EyeShape];
    readonly id: "unsure";
}, {
    readonly gaze: HeadGaze;
    readonly gap: number;
    readonly eyes: readonly [EyeShape, EyeShape];
    readonly id: "smile";
}, {
    readonly gaze: HeadGaze;
    readonly gap: number;
    readonly eyes: readonly [EyeShape, EyeShape];
    readonly id: "surprise";
}, {
    readonly gaze: HeadGaze;
    readonly gap: number;
    readonly eyes: readonly [EyeShape, EyeShape];
    readonly id: "concern";
}, {
    readonly gaze: HeadGaze;
    readonly gap: number;
    readonly eyes: readonly [EyeShape, EyeShape];
    readonly id: "firm";
}, {
    readonly gaze: HeadGaze;
    readonly gap: number;
    readonly eyes: readonly [EyeShape, EyeShape];
    readonly id: "drowsy";
}];
/** Fixed camera angles in degrees, shared by every expression using the same view. */
declare const views: {
    center: Readonly<{
        yaw: 0;
        pitch: 0;
        roll: 0;
    }>;
    up: Readonly<{
        yaw: 28.49;
        pitch: 28.62;
        roll: -13;
    }>;
    side: Readonly<{
        yaw: -30;
        pitch: 3;
        roll: 4;
    }>;
};
/** Resting faces before view and size adjustments. */
declare const EXPRESSIONS: readonly Expression[];
/** Resting expression when none is selected. */
declare const DEFAULT_EXPRESSION = "natural";
/** Resolve a built-in expression by its catalog ID. */
declare const findExpression: {
    (id: "concern" | "curious" | "drowsy" | "firm" | "focus" | "natural" | "smile" | "surprise" | "unsure"): Expression;
    (id: string): Expression | undefined;
};
/** Keep the style across view changes without treating a user-provided name as a preset. */
declare const STYLE: unique symbol;
type ViewValue = View | Partial<HeadGaze>;
type ExpressionValue = ExpressionId | Face;
type Blink = (eye: EyeShape, side: "left" | "right") => EyeShape;
interface MotionStyle {
    readonly durationScale?: number;
    readonly amplitude?: number;
}
interface ExpressionOptions {
    readonly name?: string;
    readonly from?: ExpressionValue;
    readonly gap?: number;
    readonly gaze?: Partial<HeadGaze>;
    readonly both?: Partial<EyeShape>;
    readonly left?: Partial<EyeShape>;
    readonly right?: Partial<EyeShape>;
    readonly motion?: MotionStyle;
    readonly blink?: Blink;
}
interface Style extends MotionStyle {
    readonly preset: ExpressionId;
    readonly blink: Blink | undefined;
}
interface CustomExpression extends Face {
    readonly name: string;
    readonly [STYLE]: Style;
}
declare function styleOf(face: Face): Style | undefined;
declare function presetOf(face: Face): ExpressionId;
declare function sameGaze(a: HeadGaze, b: HeadGaze): boolean;
/** A new view can supply fresh eye objects even when only the gaze changed. */
declare function sameExpression(a: Face, b: Face): boolean;
declare function validEye(e: EyeShape): boolean;
declare function validGaze(g: HeadGaze): boolean;
/** Check the requested geometry before a blend or a later override can mask bad input. */
declare function patchEye(base: EyeShape, ...patches: Partial<EyeShape>[]): EyeShape;
declare function patchGaze(base: HeadGaze, patch: Partial<HeadGaze>): HeadGaze;
declare function resolveExpression(value: ExpressionValue): Face | undefined;
declare function defineExpression(options: ExpressionOptions): CustomExpression;
/** The player applies optical sizing after sampling the animated pose. */
declare function expressionView<T extends Face>(expression: T, view: ViewValue): T;
/** Resolve a resting expression for headless use at a fixed size. */
declare function expressionAt<T extends Face>(expression: T, view: ViewValue, size: number): T;
export { EXPRESSIONS, DEFAULT_EXPRESSION, findExpression, expressionAt, expressionView, defineExpression, resolveExpression, styleOf, presetOf, sameExpression, sameGaze, patchEye, patchGaze, validEye, validGaze, };
export type { ExpressionId, Expression, View, ExpressionOptions, ExpressionValue, CustomExpression, ViewValue, };
