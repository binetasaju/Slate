import { describe, expect, it } from 'vitest';
import { validateCast, validateDay, validateScene } from './validation';

describe('validation', () => {
  it('requires every shoot day field', () => {
    expect(Object.keys(validateDay({ title: ' ', date: '', location: '', callTime: '' }))).toEqual([
      'title', 'date', 'location', 'callTime',
    ]);
    expect(validateDay({ title: 'A', date: '2026-01-02', location: 'B', callTime: '07:00' })).toEqual({});
  });

  it('requires only the scene number', () => {
    const base = { number: '1', description: 'Kitchen', time: '', intExt: '', dayNight: '' } as const;
    expect(validateScene(base)).toEqual({});
    expect(validateScene({ ...base, description: '' })).toEqual({});
    expect(Object.keys(validateScene({ ...base, number: '', description: '' }))).toEqual(['number']);
    expect(validateScene({ ...base, time: '99:99' }).time).toBeDefined();
  });

  it('requires cast name, character and a valid call time', () => {
    expect(Object.keys(validateCast({ name: '', character: '', callTime: '' }))).toEqual([
      'name', 'character', 'callTime',
    ]);
    expect(validateCast({ name: 'A', character: 'B', callTime: '25:00' }).callTime).toBeDefined();
    expect(validateCast({ name: 'A', character: 'B', callTime: '8:00' })).toEqual({});
  });
});
