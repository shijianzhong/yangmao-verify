/** Repeatable random seed and relative guide length and width for each layer. */
declare const LAYERS: {
    underfur: {
        seed: number;
        length: number;
        width: number;
    };
    pile: {
        seed: number;
        length: number;
        width: number;
    };
    guard: {
        seed: number;
        length: number;
        width: number;
    };
};
declare function roots(count: number, layer: keyof typeof LAYERS): Float32Array<ArrayBuffer>;
export { roots };
