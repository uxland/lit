/** Throws an `Error` with `message` when `condition` (or the value it returns, if it is a function) is falsy. */
export const invariant = (condition: unknown, message?: string): void => {
  const value = typeof condition === 'function' ? (condition as () => unknown)() : condition;
  if (!value) throw new Error(message);
};
