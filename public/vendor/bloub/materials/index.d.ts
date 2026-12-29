import type { MaterialSettings } from "../material.js";
import type { SurfaceFactory } from "../webgl/surface.js";
import type { CustomMaterial, MaterialValue } from "./custom.js";
type ResolvedMaterial = MaterialSettings | CustomMaterial;
/** Default finish for avatars without a material selection. */
declare const DEFAULT_MATERIAL = "flat";
/** Reusable settings for the default finish. */
declare const FLAT: MaterialSettings;
declare function resolveMaterial(value: MaterialValue): ResolvedMaterial | undefined;
/** The player only needs to know whether to track surface contact. */
declare function usesContact(settings: ResolvedMaterial): boolean;
declare function loadMaterial(settings: ResolvedMaterial): SurfaceFactory | Promise<SurfaceFactory>;
declare function sameMaterial(a: ResolvedMaterial, b: ResolvedMaterial): boolean;
export type { ResolvedMaterial };
export { sameMaterial, DEFAULT_MATERIAL, FLAT, loadMaterial, resolveMaterial, usesContact };
