const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** 0 is January. */
export const monthLong = (index: number) => MONTHS[index];
export const monthName = (index: number) => MONTHS[index].slice(0, 3);

/** "2026-12-22" -> "22 Dec 2026". "2026-08" -> "Aug 2026". */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d ? `${d} ` : ""}${monthName(m - 1)} ${y}`;
}
