import * as React from "react";

// Nothing to subscribe to: the value only flips once, after hydration.
function subscribe() {
  return () => {};
}

const onClient = () => true;
const onServer = () => false;

/**
 * False on the server and during hydration, true after hydration and for
 * anything mounted later on the client. Gate browser-only values (the theme,
 * localStorage, matchMedia) behind it so the first client render matches the
 * server HTML, without a "mounted" flag set inside an effect.
 */
export function useHydrated(): boolean {
  return React.useSyncExternalStore(subscribe, onClient, onServer);
}
