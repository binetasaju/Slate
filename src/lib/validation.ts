import type { CastInput, SceneInput, ShootDay } from '../types';
import { parseTime } from './time';

export type Errors<T> = Partial<Record<keyof T, string>>;

const blank = (value: string) => value.trim() === '';

function requiredTime(value: string): string | undefined {
  if (blank(value)) return 'Call time is required';
  if (parseTime(value) === null) return 'Enter a valid time';
}

function prune<T>(errors: Errors<T>): Errors<T> {
  return Object.fromEntries(Object.entries(errors).filter(([, v]) => v)) as Errors<T>;
}

export function validateDay(day: ShootDay): Errors<ShootDay> {
  return prune<ShootDay>({
    title: blank(day.title) ? 'Production title is required' : undefined,
    date: blank(day.date) ? 'Date is required' : undefined,
    location: blank(day.location) ? 'Location is required' : undefined,
    callTime: requiredTime(day.callTime),
  });
}

export function validateScene(scene: SceneInput): Errors<SceneInput> {
  return prune<SceneInput>({
    number: blank(scene.number) ? 'Scene number is required' : undefined,
    description: blank(scene.description) ? 'Description is required' : undefined,
    time: !blank(scene.time) && parseTime(scene.time) === null ? 'Enter a valid time' : undefined,
  });
}

export function validateCast(member: CastInput): Errors<CastInput> {
  return prune<CastInput>({
    name: blank(member.name) ? 'Name is required' : undefined,
    character: blank(member.character) ? 'Character is required' : undefined,
    callTime: requiredTime(member.callTime),
  });
}
