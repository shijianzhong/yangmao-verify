/** Resources owned by one WebGL context. Also unwinds partial shader initialization. */
declare function createResources(gl: WebGL2RenderingContext): {
    program: (vertex: string, fragment: string) => import("../../webgl/program.js").Program;
    texture: (width: number, height: number, format: number, mips?: boolean) => WebGLTexture;
    buffer: () => WebGLBuffer;
    array: () => WebGLVertexArrayObject;
    target: () => WebGLFramebuffer;
    dispose: () => void;
};
export { createResources };
