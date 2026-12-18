import LZString from 'lz-string';
import type { Sheet } from '../types';
import { toSheet } from './sheet';

export const HASH_PREFIX = '#s=';
/** Guards against huge hostile links; far larger than any real call sheet. */
const MAX_ENCODED = 60_000;

/**
 * Links hold lists of values rather than named fields, which makes them much
 * shorter. The order here is the format: only ever add to the end of a row.
 */
const pack = ({ day, scenes, cast }: Sheet) => [
  [day.title, day.date, day.location, day.callTime],
  scenes.map((s) => [s.number, s.description, s.time, s.intExt, s.dayNight]),
  cast.map((c) => [c.name, c.character, c.callTime]),
];

const row = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

/** Rebuilds the named fields. Links made before packing already have them. */
function unpack(data: unknown): unknown {
  if (!Array.isArray(data) || data.length !== 3 || !data.every(Array.isArray)) return data;
  const [[title, date, location, callTime], scenes, cast] = data as unknown[][];
  return {
    day: { title, date, location, callTime },
    scenes: scenes.map((s) => {
      const [number, description, time, intExt, dayNight] = row(s);
      return { number, description, time, intExt, dayNight };
    }),
    cast: cast.map((c) => {
      const [name, character, time] = row(c);
      return { name, character, callTime: time };
    }),
  };
}

/** Compressed JSON as base64url. */
export function encodeSheet(sheet: Sheet): string {
  return LZString.compressToBase64(JSON.stringify(pack(sheet)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

export function decodeSheet(encoded: string): Sheet | null {
  if (!/^[A-Za-z0-9_-]+$/.test(encoded) || encoded.length > MAX_ENCODED) return null;
  const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
  try {
    const json = LZString.decompressFromBase64(base64.padEnd(Math.ceil(base64.length / 4) * 4, '='));
    return json ? toSheet(unpack(JSON.parse(json))) : null;
  } catch {
    return null;
  }
}

export const shareUrl = (sheet: Sheet, base: string) => `${base}${HASH_PREFIX}${encodeSheet(sheet)}`;
