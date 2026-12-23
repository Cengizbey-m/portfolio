const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-12-22" -> "22 Dec 2026". "2026-08" -> "Aug 2026". */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!d) return `${MONTHS[m - 1]} ${y}`;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/**
 * Steam's "last played on 20 Dec": the year is left out when it is the
 * reference year. The reference is the snapshot date, never the clock, so the
 * server and the browser print the same thing.
 */
export function steamDate(iso: string, referenceIso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const refYear = Number(referenceIso.slice(0, 4));
  if (!d) return `${MONTHS[m - 1]} ${y}`;
  return y === refYear ? `${d} ${MONTHS[m - 1]}` : `${d} ${MONTHS[m - 1]}, ${y}`;
}

export function monthName(index: number) {
  return MONTHS[index];
}

const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function monthLong(index: number) {
  return MONTHS_LONG[index];
}
