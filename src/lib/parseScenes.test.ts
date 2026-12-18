import { describe, expect, it } from 'vitest';
import { parseScenes } from './parseScenes';

const one = (line: string) => parseScenes(line).scenes[0];

describe('parseScenes', () => {
  it('parses the example line', () => {
    expect(one('12 - INT. KITCHEN - Maya argues with Dev - 09:30')).toEqual({
      number: '12',
      description: 'KITCHEN - Maya argues with Dev',
      time: '09:30',
      intExt: 'INT',
      dayNight: '',
    });
  });

  it.each([
    ['12: INT KITCHEN: Maya argues with Dev: 9:30am', '09:30'],
    ['Scene 12 – INT. KITCHEN – Maya argues with Dev – 9.30 PM', '21:30'],
    ['#12 | INT | KITCHEN | Maya argues with Dev | 2pm', '14:00'],
    ['12. INT. KITCHEN - Maya argues with Dev @ 14:00', '14:00'],
    ['12 - 09:30 - INT. KITCHEN - Maya argues with Dev', '09:30'],
    ['12 INT. KITCHEN - Maya argues with Dev at 9:30', '09:30'],
    ['12-INT. KITCHEN - Maya argues with Dev-09:30', '09:30'],
  ])('tolerates %s', (line, time) => {
    expect(one(line)).toMatchObject({ number: '12', intExt: 'INT', time });
    expect(one(line).description).toBe('KITCHEN - Maya argues with Dev');
  });

  it('reads DAY/NIGHT and INT/EXT tags', () => {
    expect(one('7A - INT./EXT. CAR - NIGHT - The chase')).toMatchObject({
      number: '7A', intExt: 'INT/EXT', dayNight: 'NIGHT', description: 'CAR - The chase',
    });
    expect(one('3 - EXT. ROOF - DAY')).toMatchObject({ intExt: 'EXT', dayNight: 'DAY', description: 'ROOF' });
  });

  it('keeps words that only look like tags or times', () => {
    expect(one('4 - Internal memo arrives the next day')).toMatchObject({
      intExt: '', dayNight: '', description: 'Internal memo arrives the next day',
    });
    expect(one('5 - Night shift starts in room 101')).toMatchObject({
      dayNight: '', time: '', description: 'Night shift starts in room 101',
    });
  });

  it('allows a missing time', () => {
    expect(one('8 - EXT. PARK - Picnic').time).toBe('');
  });

  it('reports lines it cannot use, with line numbers', () => {
    const { scenes, skipped } = parseScenes('1 - Opening\n\nlunch break\n2 - Late - 25:00\n3');
    expect(scenes.map((s) => s.description)).toEqual(['Opening', '']);
    expect(skipped.map((s) => s.line)).toEqual([3, 4]);
    expect(skipped[1].reason).toContain('25:00');
  });
});
