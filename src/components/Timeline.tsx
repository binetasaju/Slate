import { useState } from 'react';
import { buildTimeline, type Filter, type TimelineItem } from '../lib/timeline';
import type { Sheet } from '../types';
import { EmptyState } from './ui';

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'scenes', label: 'Scenes' },
  { value: 'cast', label: 'Cast' },
];

// Styled like the shoot day card, so the whole call sheet reads as one set.
function Card({ item }: { item: TimelineItem }) {
  const scene = item.kind === 'scene' ? item.scene : null;
  const title = item.kind === 'scene' ? item.scene.description : item.member.name;
  const meta = item.kind === 'scene' ? `Scene ${item.scene.number}` : `as ${item.member.character}`;
  const tags = [scene ? 'Scene' : 'Cast call', scene?.intExt, scene?.dayNight].filter(Boolean);

  return (
    <li className="rounded-card bg-accent px-5 py-6 text-center text-bg transition duration-200 hover:-translate-y-0.5 hover:brightness-110">
      <p className="text-5xl font-semibold tabular-nums tracking-tight">{item.time || 'TBC'}</p>
      <div className="mt-4 border-t border-bg/25 pt-4">
        <p className="text-meta font-semibold uppercase tracking-widest">{tags.join(' · ')}</p>
        <h3 className="mt-2 break-words text-lg font-semibold leading-snug">{title}</h3>
        <p className="mt-1 break-words text-sm font-medium">{meta}</p>
      </div>
    </li>
  );
}

export function Timeline({ sheet, compact }: { sheet: Sheet; compact?: boolean }) {
  const [filter, setFilter] = useState<Filter>('all');
  const items = buildTimeline(sheet, filter);
  const { callTime } = sheet.day;

  return (
    <section id="timeline" aria-labelledby="timeline-heading" className={compact ? 'scroll-mt-20' : 'mx-auto max-w-5xl scroll-mt-20 px-4'}>
      <h2 id="timeline-heading" className="sr-only">Timeline</h2>
      <div role="group" aria-label="Filter timeline" className="flex justify-center gap-2">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
            className={`min-h-11 rounded-full px-5 text-sm font-semibold transition ${
              filter === value ? 'bg-accent text-bg' : 'bg-pill text-ink hover:bg-canvas hover:ring-1 hover:ring-white/20'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {callTime && filter === 'all' && (
        <div className="mt-6 flex items-center justify-between gap-4 rounded-card bg-accent px-5 py-5 text-bg">
          <p className="text-lg font-semibold">General call</p>
          <p className="text-3xl font-semibold tabular-nums">{callTime}</p>
        </div>
      )}

      {items.length ? (
        <ol className={`mt-4 grid gap-4 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-3'}`}>
          {items.map((item) => (
            <Card key={`${item.kind}-${item.id}`} item={item} />
          ))}
        </ol>
      ) : (
        <div className="mt-4">
          <EmptyState title={filter === 'all' ? 'Nothing scheduled yet' : `No ${filter} yet`} />
        </div>
      )}
    </section>
  );
}
