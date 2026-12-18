import { useState } from 'react';
import { validateDay } from '../lib/validation';
import type { ShootDay } from '../types';
import { Field } from './fields';

export function ShootDayForm({ day, onChange }: { day: ShootDay; onChange: (day: ShootDay) => void }) {
  const errors = validateDay(day);
  const [touched, setTouched] = useState<Partial<Record<keyof ShootDay, boolean>>>({});
  const bind = (key: keyof ShootDay) => ({
    value: day[key],
    error: touched[key] ? errors[key] : undefined,
    onBlur: () => setTouched((t) => ({ ...t, [key]: true })),
    required: true,
    onChange: (e: { target: { value: string } }) => onChange({ ...day, [key]: e.target.value }),
  });

  return (
    <section id="shoot-day" aria-labelledby="shoot-day-heading" className="scroll-mt-20 rounded-card bg-card p-5 sm:p-6">
      <h2 id="shoot-day-heading" className="text-lg font-semibold">Shoot day</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Field label="Production title" {...bind('title')} />
        <Field label="Location" {...bind('location')} />
        <Field label="Date" type="date" {...bind('date')} />
        <Field label="General call time" type="time" {...bind('callTime')} />
      </div>
    </section>
  );
}
