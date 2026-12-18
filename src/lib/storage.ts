import { newBook, toBook, type Book } from './book';
import { toSheet } from './sheet';

const KEY = 'call-sheet:v2';
/** The single-sheet format used before multiple shoot days. */
const OLD_KEY = 'call-sheet:v1';

function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null');
  } catch {
    return null;
  }
}

export function loadBook(): Book {
  return toBook(read(KEY)) ?? newBook(toSheet(read(OLD_KEY)) ?? undefined);
}

/** Returns false when the browser refuses to store (private mode, quota). */
export function saveBook(book: Book): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(book));
    return true;
  } catch {
    return false;
  }
}
