/** Set uniforms by name. The number of values selects a float, vec2, vec3 or vec4. */
type SetUniform = (name: string, ...values: readonly number[]) => void;
interface Program {
    use(): void;
    set: SetUniform;
    setInt(name: string, value: number): void;
    setArray(name: string, values: readonly number[] | Float32Array, components: 2 | 4): void;
    dispose(): void;
}
declare function createProgram(gl: WebGL2RenderingContext, vertex: string, fragment: string): Program;
export { createProgram };
export type { Program };
