/**
 * The browser signs and hashes in the background, so a later click can have its answer before an earlier one. Whoever
 * asks through this only ever hears the answer to the last question.
 */
export function latestOnly() {
  let last = 0;
  return async function only<T>(answer: Promise<T>, hear: (value: T) => void) {
    const mine = ++last;
    const value = await answer;
    if (mine === last) hear(value);
  };
}
