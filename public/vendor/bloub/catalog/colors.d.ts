import type { AvatarColors } from "../drawing.js";
/** Palette selected by the host application. */
type Theme = "light" | "dark";
type Hex = `#${string}`;
type ColorId = (typeof palette)[number]["id"];
interface PaletteColor extends Readonly<Record<Theme, Hex>> {
    readonly id: ColorId;
}
/** Original swatch order, shared by all materials and the color picker. */
declare const palette: readonly [{
    readonly id: "ink";
    readonly light: "#000000";
    readonly dark: "#ffffff";
}, {
    readonly id: "brown";
    readonly light: "#a16c39";
    readonly dark: "#a36e3a";
}, {
    readonly id: "red";
    readonly light: "#fb2c3f";
    readonly dark: "#fe3342";
}, {
    readonly id: "orange";
    readonly light: "#fe6a10";
    readonly dark: "#fd690d";
}, {
    readonly id: "amber";
    readonly light: "#f69312";
    readonly dark: "#f79411";
}, {
    readonly id: "green";
    readonly light: "#13c16f";
    readonly dark: "#13c16f";
}, {
    readonly id: "turquoise";
    readonly light: "#15b8a3";
    readonly dark: "#15baa6";
}, {
    readonly id: "blue";
    readonly light: "#1e86fc";
    readonly dark: "#1f87fc";
}, {
    readonly id: "purple";
    readonly light: "#905afa";
    readonly dark: "#935efd";
}, {
    readonly id: "pink";
    readonly light: "#f93498";
    readonly dark: "#fd369b";
}, {
    readonly id: "gray";
    readonly light: "#959595";
    readonly dark: "#777777";
}];
/** Body colors with light and dark theme variants. */
declare const COLORS: readonly PaletteColor[];
/** Color of the default circle. Other shapes have their own colors. */
declare const DEFAULT_COLOR = "ink";
/** Private palette key and supported color names for each theme. */
declare const CUSTOM: unique symbol;
type ColorRoles = Partial<Record<keyof AvatarColors, Hex>>;
interface ColorOptions extends ColorRoles {
    readonly name?: string;
    readonly body: Hex;
    readonly dark?: ColorRoles;
}
interface CustomColor {
    readonly name: string;
    readonly [CUSTOM]: Readonly<Record<Theme, AvatarColors>>;
}
type ColorValue = ColorId | Hex | CustomColor;
declare function defineColor(options: ColorOptions): CustomColor;
declare function resolveColor(value: ColorValue, theme: Theme): AvatarColors | undefined;
declare function sameColors(a: AvatarColors, b: AvatarColors): boolean;
export { COLORS, DEFAULT_COLOR, defineColor, resolveColor, sameColors };
export type { Theme, ColorId, PaletteColor, ColorOptions, CustomColor, ColorValue };
