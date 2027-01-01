/**
 * The browser signs and hashes in the background, so a later click can have its answer before an earlier one. Whoever
 * asks through this only ever hears the answer to the last question.
 */
export function latestOnly() {
  let last = 0;
  async function only<T>(answer: Promise<T>, hear: (value: T) => void) {
    const mine = ++last;
    const value = await answer;
    if (mine === last) hear(value);
  }
  return Object.assign(only, { asked: () => last > 0 });
}

/**
 * Makes something the first time it is needed. A click can wake the page up, and then it is handled before the effects
 * have run, so a handler can't count on anything that an effect was going to make.
 */
export function once<T>(make: () => T) {
  let made: { it: T } | undefined;
  return () => (made ??= { it: make() }).it;
}
