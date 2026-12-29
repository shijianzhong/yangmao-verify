import type { Frame } from "../drawing.js";
import type { MaterialError } from "../materials/custom.js";
import type { ResolvedMaterial } from "../materials/index.js";
import type { DeviceConnection } from "../webgl/device.js";
import type { Contact } from "../webgl/surface.js";
import type { Scene } from "./options.js";
interface SelectionListener {
    readonly destroyed: boolean;
    refresh(): void;
    report(error: MaterialError): void;
}
declare function createSelection(device: DeviceConnection, listener: SelectionListener): {
    readonly drawable: boolean;
    readonly contact: boolean;
    select: (settings: ResolvedMaterial, restart?: boolean) => void;
    draw: (frame: Frame, scene: Scene, clock: number, contact: Contact | null) => "loading" | "lost" | "ready" | undefined;
};
export { createSelection };
