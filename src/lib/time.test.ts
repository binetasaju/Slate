import { describe, expect, it } from 'vitest';
import { normalizeTime, parseTime } from './time';

describe('parseTime', () => {
  it.each([
    ['09:30', 570],
    ['9:30', 570],
    ['9.30', 570],
    ['14:00', 840],
    ['9:30 pm', 1290],
    ['9pm', 1260],
    ['12:00 AM', 0],
    ['12:15 p.m.', 735],
  ])('reads %s', (input, minutes) => expect(parseTime(input)).toBe(minutes));

  it.each(['', '9', '24:00', '09:60', '13pm', '0am', 'noon'])('rejects "%s"', (input) =>
    expect(parseTime(input)).toBeNull(),
  );

  it('normalises to 24h HH:MM', () => {
    expect(normalizeTime('2:05pm')).toBe('14:05');
    expect(normalizeTime('nope')).toBe('');
  });
});
