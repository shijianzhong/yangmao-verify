/** Validate author input once, before putting a definition in a scene. */
declare function checkObject(value: object, label: string): void;
declare function checkFields(value: object, allowed: readonly string[], label: string): void;
declare function checkDefinition(value: object, allowed: readonly string[], label: string): void;
declare function checkNumber(value: number, label: string, min?: number, max?: number): number;
export { checkObject, checkFields, checkDefinition, checkNumber };
