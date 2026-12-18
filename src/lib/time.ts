/** Parses "9:30", "09.30", "9:30 pm", "9pm" or "14:00" into minutes after midnight. */
export function parseTime(input: string): number | null {
  const match = /^(\d{1,2})(?:[:.h](\d{2}))?\s*(?:([ap])\.?\s?m\.?)?$/i.exec(input.trim());
  if (!match) return null;
  const [, hourText, minuteText, meridiem] = match;
  let hour = Number(hourText);
  const minute = Number(minuteText ?? 0);
  if (minute > 59) return null;

  if (meridiem) {
    if (hour < 1 || hour > 12) return null;
    hour = (hour % 12) + (meridiem.toLowerCase() === 'p' ? 12 : 0);
  } else {
    // A bare number such as "9" is too ambiguous to treat as a time.
    if (minuteText === undefined || hour > 23) return null;
  }
  return hour * 60 + minute;
}

/** Returns "HH:MM", or "" when the input is not a time. */
export function normalizeTime(input: string): string {
  const total = parseTime(input);
  if (total === null) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}

export function formatDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  const [, y, m, d] = match.map(Number);
  // Built from parts so the date never shifts with the viewer's time zone.
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
