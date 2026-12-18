import { formatDate } from '../lib/time';
import type { ShootDay } from '../types';

export function Hero({ day }: { day: ShootDay }) {
  const facts = [
    { label: 'Date', value: day.date && formatDate(day.date) },
    { label: 'Location', value: day.location },
    { label: 'General call', value: day.callTime },
  ];

  return (
    <header id="top" className="px-4 pb-10 pt-12 text-center sm:pt-20">
      <h1 className="text-hero font-medium">Call Sheet</h1>
      <p className="mt-5 break-words text-xl font-semibold text-accent sm:text-2xl">
        {day.title || 'Untitled production'}
      </p>
      <dl className="mx-auto mt-6 flex max-w-2xl flex-col gap-3 sm:flex-row sm:justify-center sm:gap-10">
        {facts.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-meta uppercase tracking-widest text-muted">{label}</dt>
            <dd className="mt-0.5 break-words text-title">{value || 'Not set'}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
