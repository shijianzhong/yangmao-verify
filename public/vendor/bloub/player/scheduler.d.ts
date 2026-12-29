type FrameListener = (ms: number) => void;
declare function subscribeFrames(listener: FrameListener): () => void;
export { subscribeFrames };
