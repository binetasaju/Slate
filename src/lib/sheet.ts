import type { CastMember, DayNight, IntExt, Scene, Sheet } from '../types';
import { normalizeTime } from './time';

export const MAX_ITEMS = 200;
const MAX_TEXT = 300;

let counter = 0;
export const newId = () => `${Date.now().toString(36)}-${(counter++).toString(36)}`;

export const emptySheet = (): Sheet => ({
  day: { title: '', date: '', location: '', callTime: '' },
  scenes: [],
  cast: [],
});

export function isEmptySheet({ day, scenes, cast }: Sheet): boolean {
  return !scenes.length && !cast.length && Object.values(day).every((v) => !v.trim());
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);
const text = (v: unknown) => (typeof v === 'string' ? v.slice(0, MAX_TEXT) : '');
const list = (v: unknown) => (Array.isArray(v) ? v.filter(isRecord).slice(0, MAX_ITEMS) : []);
const oneOf = <T extends string>(v: unknown, options: readonly T[]): T | '' =>
  options.includes(v as T) ? (v as T) : '';

/**
 * Turns untrusted data (a share link or localStorage) into a well-formed Sheet.
 * Returns null when it is not a sheet at all.
 */
export function toSheet(data: unknown): Sheet | null {
  if (!isRecord(data) || !isRecord(data.day)) return null;
  const { day } = data;
  return {
    day: {
      title: text(day.title),
      date: text(day.date),
      location: text(day.location),
      callTime: normalizeTime(text(day.callTime)),
    },
    scenes: list(data.scenes).map(
      (s): Scene => ({
        id: text(s.id) || newId(),
        number: text(s.number),
        description: text(s.description),
        time: normalizeTime(text(s.time)),
        intExt: oneOf<IntExt>(s.intExt, ['INT', 'EXT', 'INT/EXT']),
        dayNight: oneOf<DayNight>(s.dayNight, ['DAY', 'NIGHT']),
      }),
    ),
    cast: list(data.cast).map(
      (c): CastMember => ({
        id: text(c.id) || newId(),
        name: text(c.name),
        character: text(c.character),
        callTime: normalizeTime(text(c.callTime)),
      }),
    ),
  };
}
