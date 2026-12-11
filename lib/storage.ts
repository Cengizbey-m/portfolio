/**
 * Reads a whole number saved in localStorage. Returns null on the server, when
 * nothing is saved, or when the value parses to 0 or NaN.
 */
export function readStoredInt(key: string): number | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(key);
  return raw ? parseInt(raw, 10) || null : null;
}
