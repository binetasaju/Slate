import type { Sheet } from '../types';
import { emptySheet, isEmptySheet, newId, toSheet } from './sheet';

/** Every shoot day saved in this browser, and the one on screen. */
export interface Book {
  days: { id: string; sheet: Sheet }[];
  activeId: string;
}

export function newBook(sheet: Sheet = emptySheet()): Book {
  const id = newId();
  return { days: [{ id, sheet }], activeId: id };
}

export const activeSheet = (book: Book): Sheet =>
  (book.days.find((d) => d.id === book.activeId) ?? book.days[0]).sheet;

export const updateActive = (book: Book, sheet: Sheet): Book => ({
  ...book,
  days: book.days.map((d) => (d.id === book.activeId ? { ...d, sheet } : d)),
});

/** Adds a day and selects it. A blank day on screen is reused, so blanks never pile up. */
export function addDay(book: Book, sheet: Sheet = emptySheet()): Book {
  if (isEmptySheet(activeSheet(book))) return updateActive(book, sheet);
  const id = newId();
  return { days: [...book.days, { id, sheet }], activeId: id };
}

/** Removes the day on screen and selects its neighbour. There is always at least one day. */
export function removeActive(book: Book): Book {
  const index = book.days.findIndex((d) => d.id === book.activeId);
  const days = book.days.filter((d) => d.id !== book.activeId);
  if (!days.length) return newBook();
  return { days, activeId: days[Math.min(index, days.length - 1)].id };
}

/** Cleans stored data. Returns null when it holds no usable day. */
export function toBook(data: unknown): Book | null {
  const stored = data as { days?: unknown; activeId?: unknown } | null;
  if (!Array.isArray(stored?.days)) return null;
  const days = stored.days.flatMap((d: { id?: unknown; sheet?: unknown } | null) => {
    const sheet = toSheet(d?.sheet);
    return sheet ? [{ id: typeof d?.id === 'string' ? d.id : newId(), sheet }] : [];
  });
  if (!days.length) return null;
  const active = days.find((d) => d.id === stored.activeId) ?? days[0];
  return { days, activeId: active.id };
}
