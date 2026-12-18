import type { DayNight, IntExt, SceneInput } from '../types';
import { normalizeTime } from './time';

export interface ParsedScenes {
  scenes: SceneInput[];
  skipped: { line: number; text: string; reason: string }[];
}

const MERIDIEM = String.raw`[ap]\.?m\.?`;
const TIME = String.raw`\d{1,2}(?:[:.h]\d{2}(?:\s*${MERIDIEM})?|\s*${MERIDIEM})`;
const DASH = String.raw`[-–—|]`;

// "12", "12A", "Scene 12", "Sc. 12", followed by a separator or a space.
const NUMBER = /^(?:(?:scene|sc)\b\.?\s*#?\s*|#\s*)?(\d{1,4}[A-Za-z]?)(?:\s*[-–—:.)|]\s*|\s+|$)/i;
// A time is only read from the end of the line or right after the scene number,
// so numbers inside the description are left alone.
const TRAILING_TIME = new RegExp(String.raw`(?:^|[\s,@(:|–—-])(${TIME})\)?$`, 'i');
const LEADING_TIME = new RegExp(String.raw`^(${TIME})(?=$|\s|${DASH}|[,:])\s*(?:${DASH}|[,:])?\s*`, 'i');
const INT_EXT = /^(int\.?\s*\/\s*ext\.?|ext\.?\s*\/\s*int\.?|i\/e\.?|int\b\.?|ext\b\.?)\s*[-–—:|]?\s*/i;
const DAY_NIGHT = /(?:^|\s*(?:\s-|[–—,(|])\s*)\b(day|night)\b\)?(?=\s*(?:$|[–—,:|]|-\s))/i;
const SEPARATOR = /\s+-+\s+|\s*[–—|]\s*|:\s+/;
const EDGES = /^[\s\-–—:,|@]+|[\s\-–—:,|@(]+$/g;

const trimEdges = (s: string) => s.replace(EDGES, '');

function toIntExt(raw: string): IntExt {
  const word = raw.toLowerCase();
  if (word.includes('/')) return 'INT/EXT';
  return word.startsWith('int') ? 'INT' : 'EXT';
}

function parseLine(line: string): SceneInput | string {
  const number = NUMBER.exec(line);
  if (!number) return 'No scene number at the start';
  let rest = trimEdges(line.slice(number[0].length));
  let time = '';

  const trailing = TRAILING_TIME.exec(rest);
  const found = trailing ?? LEADING_TIME.exec(rest);
  if (found) {
    time = normalizeTime(found[1]);
    if (!time) return `"${found[1]}" is not a valid time`;
    rest = trailing ? rest.slice(0, trailing.index) : rest.slice(found[0].length);
    rest = trimEdges(rest.replace(/\s+at$/i, ''));
  }

  let intExt: IntExt = '';
  const location = INT_EXT.exec(rest);
  if (location) {
    intExt = toIntExt(location[1]);
    rest = rest.slice(location[0].length);
  }

  let dayNight: DayNight = '';
  const light = DAY_NIGHT.exec(rest);
  if (light) {
    dayNight = light[1].toUpperCase() as DayNight;
    rest = rest.slice(0, light.index) + rest.slice(light.index + light[0].length);
  }

  const description = trimEdges(rest).split(SEPARATOR).map(trimEdges).filter(Boolean).join(' - ');
  if (!description) return 'No description';

  return { number: number[1].toUpperCase(), description, time, intExt, dayNight };
}

/** Deterministic, line-by-line parser for pasted scene lists. */
export function parseScenes(input: string): ParsedScenes {
  const result: ParsedScenes = { scenes: [], skipped: [] };
  input.split(/\r?\n/).forEach((raw, index) => {
    const text = raw.trim().replace(/^[•*]\s*/, '');
    if (!text) return;
    const parsed = parseLine(text);
    if (typeof parsed === 'string') result.skipped.push({ line: index + 1, text, reason: parsed });
    else result.scenes.push(parsed);
  });
  return result;
}
