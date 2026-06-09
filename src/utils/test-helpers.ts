/** Small, framework-agnostic helpers shared across specs. */

/** Returns a copy of `arr` sorted ascending (case-insensitive, locale-aware). */
export function sortedAsc(arr: string[]): string[] {
  return [...arr].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
}

/** True when `arr` is already sorted ascending. */
export function isSortedAsc(arr: string[]): boolean {
  return arr.every((v, i) => i === 0 || arr[i - 1].localeCompare(v) <= 0);
}

/** Formats a Date as YYYY-MM-DD for booking-date payloads. */
export function toDateString(date: Date): string {
  return date.toISOString().slice(0, 10);
}
