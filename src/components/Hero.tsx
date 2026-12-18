import { useAdvanceOnKey, showDetails } from '../lib/useAdvanceOnKey';
import { formatDate } from '../lib/time';
import type { ShootDay } from '../types';
import { TypedTitle } from './TypedTitle';

interface Props {
  day: ShootDay;
  /** Gives the app name a whole screen of its own before the details. */
  intro: boolean;
  showCard: boolean;
}

export function Hero({ day, intro, showCard }: Props) {
  const facts = [
    { label: 'Date', value: day.date && formatDate(day.date) },
    { label: 'Location', value: day.location },
    { label: 'General call', value: day.callTime },
  ];

  useAdvanceOnKey(intro);

  return (
    <header id="top">
      <div
        onClick={intro ? showDetails : undefined}
        className={`flex flex-col items-center justify-center px-4 text-center ${
          intro ? 'min-h-[calc(100vh-61px)] min-h-[calc(100svh-61px)] cursor-pointer' : 'py-12 sm:py-20'
        }`}
      >
        <TypedTitle text="Slate" />
        <p className="mt-4 max-w-sm text-base text-muted sm:text-lg">
          Your shoot day on one page: scenes, cast and call times, shared by link.
        </p>
        {intro && (
          <button type="button" className="mt-10 min-h-11 animate-pulse rounded-full bg-pill px-5 text-sm font-semibold motion-reduce:animate-none">
            Press any key or tap to continue <span aria-hidden className="text-accent">↓</span>
          </button>
        )}
      </div>
      <div id="shoot-details" className="scroll-mt-16" />

      {showCard && (
        <div className="mx-auto max-w-5xl px-4 pb-8 pt-3">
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
      )}
    </header>
  );
}
