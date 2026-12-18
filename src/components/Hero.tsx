import { formatDate } from '../lib/time';
import type { ShootDay } from '../types';
import { TypedTitle } from './TypedTitle';

/** `intro` gives the app name a whole screen of its own before the shoot day card. */
export function Hero({ day, intro }: { day: ShootDay; intro: boolean }) {
  const facts = [
    { label: 'Date', value: day.date && formatDate(day.date) },
    { label: 'Location', value: day.location },
    { label: 'General call', value: day.callTime },
  ];

  return (
    <header id="top">
      <div
        className={`flex flex-col items-center justify-center px-4 text-center ${
          intro ? 'min-h-[calc(100vh-61px)] min-h-[calc(100svh-61px)]' : 'py-12 sm:py-20'
        }`}
      >
        <TypedTitle text="Slate" />
        {intro && (
          <button
            type="button"
            aria-label="Show shoot day details"
            onClick={() => document.getElementById('shoot-details')?.scrollIntoView({ behavior: 'smooth' })}
            className="mt-10 min-h-11 min-w-11 animate-bounce rounded-full bg-pill text-xl text-accent motion-reduce:animate-none"
          >
            ↓
          </button>
        )}
      </div>

      <div id="shoot-details" className="mx-auto max-w-5xl scroll-mt-20 px-4 pb-8">
        <div className="rounded-card bg-accent px-5 py-10 text-center text-bg sm:py-16">
          <h2 className="break-words text-4xl font-semibold tracking-tight sm:text-6xl">
            {day.title || 'Untitled production'}
          </h2>
          <dl className="mt-8 flex flex-col gap-4 border-t border-bg/25 pt-6 sm:flex-row sm:justify-center sm:gap-12">
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-meta font-semibold uppercase tracking-widest">{label}</dt>
                <dd className="mt-1 break-words text-lg font-semibold">{value || 'Not set'}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </header>
  );
}
