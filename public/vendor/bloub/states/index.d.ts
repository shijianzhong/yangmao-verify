import type { CustomAction, CustomState } from "./author.js";
import type { ActionDirection, Clip } from "./define.js";
/** Continuous behaviors are selected by state. One-shots run only on an explicit trigger. */
declare const behaviors: readonly [Clip<"idle">, Clip<"listen">, Clip<"think">, Clip<"work">, Clip<"speak">, Clip<"sleep">];
declare const gestures: readonly [Clip<"nod">, Clip<"shake">, Clip<"tilt">, Clip<"glance">, Clip<"startle">, Clip<"hop">, Clip<"laugh">, Clip<"wink">, Clip<"peek">, Clip<"stretch">];
type StateId = (typeof behaviors)[number]["id"];
type ActionId = (typeof gestures)[number]["id"];
type StateInfo = Pick<Clip<StateId>, "id" | "duration" | "follow"> & {
    readonly poster: number;
};
type ActionInfo = Pick<Clip<ActionId>, "id" | "duration" | "posterFor" | "durationFor">;
/** Public timing metadata. The engine owns the clip callbacks and transition policy. */
declare const STATES: readonly StateInfo[];
/** Action duration depends on the expression at the start of each gesture. */
declare const ACTIONS: readonly ActionInfo[];
/** Default continuous behavior. */
declare const DEFAULT_STATE = "idle";
type StateValue = StateId | CustomState;
type ActionValue = ActionId | CustomAction;
declare function resolveState(value: StateValue): Clip;
declare function resolveAction(value: ActionValue, direction?: ActionDirection): Clip;
export { STATES, ACTIONS, DEFAULT_STATE, resolveState, resolveAction };
export type { StateId, ActionId, StateValue, ActionValue };
