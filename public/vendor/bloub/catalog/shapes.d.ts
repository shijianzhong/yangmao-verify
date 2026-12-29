import type { FittedShape, ShapeGeometry } from "../geometry/shape.js";
import type { ColorId, ColorValue } from "./colors.js";
import { contours } from "./contours.js";
type ShapeId = keyof typeof contours;
interface Shape extends FittedShape {
    readonly id: ShapeId;
    readonly color: ColorId;
}
/** Body shape when none is selected. */
declare const DEFAULT_SHAPE = "circle";
/** Built-in shapes. Each outline is sampled on first use. */
declare const SHAPES: readonly Shape[];
/** Resolve built-in IDs without sampling unused contours. */
declare const findShape: {
    (id: "capsule" | "circle" | "cloud" | "diamond" | "droplet" | "flower" | "ghost" | "hexagon" | "octopus" | "pebble" | "pentagon" | "spark" | "squircle" | "triangle"): Shape;
    (id: string): Shape | undefined;
};
type ShapeValue = ShapeId | ShapeGeometry;
type ShapeOptions = Partial<Omit<ShapeGeometry, "radii">> & {
    readonly name?: string;
    readonly color?: ColorValue;
} & ({
    radii: readonly number[];
    radius?: never;
} | {
    radius(angle: number): number;
    radii?: never;
});
interface CustomShape extends FittedShape {
    readonly color: ColorValue;
    readonly name: string;
}
declare function defineShape(options: ShapeOptions): CustomShape;
declare function resolveShape(value: ShapeValue): {
    shape: Required<ShapeGeometry>;
    color: ColorValue;
};
export { SHAPES, DEFAULT_SHAPE, findShape, defineShape, resolveShape };
export type { ShapeId, Shape, ShapeValue, ShapeOptions, CustomShape };
