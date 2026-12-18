import LZString from 'lz-string';
import { describe, expect, it } from 'vitest';
import type { Sheet } from '../types';
import { sampleSheet } from './sample';
import { decodeSheet, encodeSheet } from './share';
import { emptySheet, toSheet } from './sheet';

const strip = (s: Sheet) => ({
  ...s,
  scenes: s.scenes.map(({ id: _, ...rest }) => rest),
  cast: s.cast.map(({ id: _, ...rest }) => rest),
});

describe('share links', () => {
  it('round-trips a sheet, including unicode', () => {
    const sheet = sampleSheet();
    sheet.day.title = 'Nuit Blanche: ночь 夜 🎬';
    const encoded = encodeSheet(sheet);
    expect(encoded).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(strip(decodeSheet(encoded)!)).toEqual(strip(sheet));
  });

  it('round-trips an empty sheet', () => {
    expect(decodeSheet(encodeSheet(emptySheet()))).toEqual(emptySheet());
  });

  it.each(['', 'not a link!', 'AAAA', 'x'.repeat(70_000)])('returns null for bad input %#', (input) =>
    expect(decodeSheet(input)).toBeNull(),
  );

  it('rejects valid compression of the wrong shape', () => {
    const encoded = LZString.compressToBase64('[1,2,3]').replace(/=+$/, '');
    expect(decodeSheet(encoded.replace(/\+/g, '-').replace(/\//g, '_'))).toBeNull();
  });

  it('cleans unexpected field types', () => {
    const sheet = toSheet({ day: { title: 5 }, scenes: [null, { number: '1', intExt: 'UFO' }], cast: 'x' })!;
    expect(sheet.day.title).toBe('');
    expect(sheet.scenes).toHaveLength(1);
    expect(sheet.scenes[0].intExt).toBe('');
    expect(sheet.cast).toEqual([]);
  });

  it('still opens links made before the shorter format', () => {
    const old = sampleSheet();
    const encoded = LZString.compressToBase64(JSON.stringify(old))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
    expect(strip(decodeSheet(encoded)!)).toEqual(strip(old));
    expect(encodeSheet(old).length).toBeLessThan(encoded.length * 0.75);
  });
});
