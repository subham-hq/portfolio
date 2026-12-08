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

/** Whole months between two YYYY-MM values, inclusive of the start month. */
export function durationLabel(start: string, end: string): string {
  const parse = (v: string) => {
    if (v === "present") return new Date();
    const [y, m] = v.split("-").map(Number);
    return new Date(y ?? 1970, (m ?? 1) - 1, 1);
  };
  const a = parse(start);
  const b = parse(end);
  const months = (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
  if (months < 1) return "—";
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (years === 0) return `${months} mo`;
  if (rest === 0) return `${years} yr`;
  return `${years} yr ${rest} mo`;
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
