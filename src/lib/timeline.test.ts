import { describe, expect, it } from 'vitest';
import type { CastMember, Scene } from '../types';
import { buildTimeline } from './timeline';

const scene = (id: string, time: string): Scene => ({
  id, time, number: id, description: id, intExt: '', dayNight: '',
});
const actor = (id: string, callTime: string): CastMember => ({ id, callTime, name: id, character: id });
const ids = (...args: Parameters<typeof buildTimeline>) => buildTimeline(...args).map((i) => i.id);

describe('buildTimeline', () => {
  const sheet = {
    scenes: [scene('late', '14:00'), scene('untimed', ''), scene('early', '09:30')],
    cast: [actor('dev', '08:00'), actor('maya', '09:30')],
  };

  it('merges earliest first, cast before scenes on ties, untimed last', () => {
    expect(ids(sheet)).toEqual(['dev', 'maya', 'early', 'late', 'untimed']);
  });

  it('compares 12h and 24h times by clock value, not text', () => {
    const mixed = { scenes: [scene('a', '1:00 pm'), scene('b', '11:00'), scene('c', '9am')], cast: [] };
    expect(ids(mixed)).toEqual(['c', 'b', 'a']);
  });

  it('filters by kind', () => {
    expect(ids(sheet, 'cast')).toEqual(['dev', 'maya']);
    expect(ids(sheet, 'scenes')).toEqual(['early', 'late', 'untimed']);
  });
});
