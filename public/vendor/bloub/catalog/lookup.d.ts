/** Known preset IDs always resolve. JavaScript callers can supply unknown strings. */
declare function createLookup<T extends {
    readonly id: string;
}>(entries: readonly T[]): {
    (id: T["id"]): T;
    (id: string): T | undefined;
};
export { createLookup };
