/** A single handoff per loop. Once live, missing samples target silence. */
declare function createEnvelope(origin: number, speaking: boolean, initial?: number): {
    at: (now: number) => {
        level?: never;
        input?: never;
    } | {
        level: number;
        input: number;
    };
    set: (value: number | undefined, now: number) => void;
};
export { createEnvelope };
