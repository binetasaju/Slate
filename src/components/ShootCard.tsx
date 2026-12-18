import { formatDate } from '../lib/time';
import type { ShootDay } from '../types';

export function ShootCard({ day }: { day: ShootDay }) {
  const facts = [
    { label: 'Date', value: day.date && formatDate(day.date) },
    { label: 'Location', value: day.location },
    { label: 'General call', value: day.callTime },
  ];

  return (
    <header className="mx-auto max-w-5xl px-4 pb-8 pt-4">
      <div className="rounded-card bg-accent px-5 py-10 text-center text-bg sm:py-16">
        <h1 className="break-words text-4xl font-semibold tracking-tight sm:text-6xl">
          {day.title || 'Untitled production'}
        </h1>
        <dl className="mt-8 flex flex-col gap-4 border-t border-bg/25 pt-6 sm:flex-row sm:justify-center sm:gap-12">
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-meta font-semibold uppercase tracking-widest">{label}</dt>
              <dd className="mt-1 break-words text-lg font-semibold">{value || 'Not set'}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
