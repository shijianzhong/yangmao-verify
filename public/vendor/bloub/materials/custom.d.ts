import type { AvatarColors, Frame } from "../drawing.js";
import type { MaterialId, PlushOptions } from "../material.js";
import type { Paint } from "../webgl/paint.js";
import type { Contact, SurfaceFactory } from "../webgl/surface.js";
/** Hidden factory identity is shared by all parameter selections of one definition. */
declare const FACTORY: unique symbol;
interface MaterialContext {
    readonly gl: WebGL2RenderingContext;
    /** Register cleanup immediately, including during partial initialization. */
    onDispose(cleanup: () => void): void;
}
interface BodyInput<P extends object = object> {
    readonly options: Readonly<P>;
    readonly instance: object;
    /** CSS side length, reference radii per buffer pixel and short side in radii. */
    readonly size: number;
    readonly pixel: number;
    readonly viewExtent: number;
    /** Playback time in seconds. */
    readonly clock: number;
    readonly still: boolean;
    readonly contact: Contact | null;
    readonly frame: Frame;
    readonly colors: AvatarColors;
    readonly paint: Paint;
}
interface MaterialRenderer<P extends object = object> {
    drawBody(input: BodyInput<P>): void;
    release?(instance: object): void;
    dispose?(): void;
}
interface MaterialSource<P extends object> {
    readonly name?: string;
    readonly contact?: boolean;
    create(context: MaterialContext): MaterialRenderer<P>;
}
type MaterialDefinition<P extends object = never> = [P] extends [never] ? MaterialSource<object> & {
    readonly defaults?: never;
} : MaterialSource<P> & {
    readonly defaults: P;
};
interface CustomMaterial {
    readonly type: "custom";
    readonly name: string;
    readonly options: object;
    readonly contact: boolean;
    readonly [FACTORY]: SurfaceFactory;
}
interface ConfiguredMaterial<P extends object> extends CustomMaterial {
    readonly options: Readonly<P>;
    with(options: Partial<P>): ConfiguredMaterial<P>;
}
type MaterialValue = MaterialId | PlushOptions | CustomMaterial;
interface MaterialError {
    readonly phase: "load" | "create" | "draw" | "release" | "dispose";
    readonly material: MaterialValue;
    readonly cause: unknown;
}
declare function defineMaterial<P extends object>(definition: MaterialDefinition<P>): ConfiguredMaterial<P>;
declare function defineMaterial(definition: MaterialDefinition): CustomMaterial;
declare function factoryOf(material: CustomMaterial): SurfaceFactory;
export { defineMaterial, factoryOf };
export type { MaterialValue, CustomMaterial, ConfiguredMaterial, MaterialDefinition, MaterialContext, MaterialRenderer, MaterialError, BodyInput, };
