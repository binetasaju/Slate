import type { Sheet } from '../types';
import { emptySheet, toSheet } from './sheet';

const KEY = 'call-sheet:v1';

export function loadSheet(): Sheet {
  try {
    const raw = localStorage.getItem(KEY);
    return (raw && toSheet(JSON.parse(raw))) || emptySheet();
  } catch {
    return emptySheet();
  }
}

/** Returns false when the browser refuses to store (private mode, quota). */
export function saveSheet(sheet: Sheet): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(sheet));
    return true;
  } catch {
    return false;
  }
}
