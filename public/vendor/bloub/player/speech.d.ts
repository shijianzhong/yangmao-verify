import type { Face } from "../geometry/face.js";
/** Audio position and stressed word times in seconds on the same utterance clock. */
interface SpeechTiming {
    readonly time: number;
    readonly accents: readonly number[];
    /** Release the final nod and decay to silence even if time has stopped. */
    readonly ended?: boolean;
}
interface SpeechCursor {
    readonly time: number;
    readonly consumed: number;
    /** Start of a newly due nod on the audio timeline, in seconds. */
    readonly start: number | undefined;
}
declare function resolveSpeech(input: SpeechTiming, previous?: SpeechTiming): SpeechTiming;
/** Keep a stable clock through jitter. A deliberate rewind starts a new pass. */
declare function advanceSpeech(input: SpeechTiming | undefined, face: Face, previous?: SpeechCursor): SpeechCursor | undefined;
export { advanceSpeech, resolveSpeech };
export type { SpeechTiming, SpeechCursor };
