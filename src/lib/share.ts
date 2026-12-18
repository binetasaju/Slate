import LZString from 'lz-string';
import type { Sheet } from '../types';
import { toSheet } from './sheet';

export const HASH_PREFIX = '#s=';
/** Guards against huge hostile links; far larger than any real call sheet. */
const MAX_ENCODED = 60_000;

// Ids are dropped to keep links short; they are regenerated on decode.
const withoutIds = (sheet: Sheet) => ({
  day: sheet.day,
  scenes: sheet.scenes.map(({ id: _, ...rest }) => rest),
  cast: sheet.cast.map(({ id: _, ...rest }) => rest),
});

/** Compressed JSON as base64url. */
export function encodeSheet(sheet: Sheet): string {
  return LZString.compressToBase64(JSON.stringify(withoutIds(sheet)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

export function decodeSheet(encoded: string): Sheet | null {
  if (!/^[A-Za-z0-9_-]+$/.test(encoded) || encoded.length > MAX_ENCODED) return null;
  const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
  try {
    const json = LZString.decompressFromBase64(base64.padEnd(Math.ceil(base64.length / 4) * 4, '='));
    return json ? toSheet(JSON.parse(json)) : null;
  } catch {
    return null;
  }
}

export const shareUrl = (sheet: Sheet, base: string) => `${base}${HASH_PREFIX}${encodeSheet(sheet)}`;
