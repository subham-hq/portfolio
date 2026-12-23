export function cx(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

/** "2026-03" → "Mar 2026". "2018" → "2018". "present" → "Present". */
export function formatMonth(value: string): string {
  if (value === "present") return "Present";
  const [year, month] = value.split("-");
  if (!month) return year ?? value;
  const name = MONTHS[Number(month) - 1];
  return name ? `${name} ${year}` : (year ?? value);
}

/** "Mar 2026 – Present", with an en dash as ranges take. A range that starts
 *  and ends in the same month is that month, not "Sep 2026 – Sep 2026". */
export function formatRange(start: string, end: string): string {
  if (start === end) return formatMonth(start);
  return `${formatMonth(start)} – ${formatMonth(end)}`;
}

/**
 * "2026-08-15" → "15 Aug 2026". Falls back to formatMonth when no day is given.
 *
 * Deliberately not `toLocaleDateString`: that resolves against the *runtime*
 * locale, so the server prerender and the browser can format the same date
 * differently and React discards the server HTML as a hydration mismatch. A
 * fixed table has no locale to disagree about.
 */
export function formatDay(value: string): string {
  const [year, month, day] = value.split("-");
  if (!day) return formatMonth(value);
  const name = MONTHS[Number(month) - 1];
  return name ? `${Number(day)} ${name} ${year}` : formatMonth(value);
}
