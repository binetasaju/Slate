import { useState } from 'react';
import { buildTimeline, type Filter, type TimelineItem } from '../lib/timeline';
import type { Sheet } from '../types';
import { Chip, EmptyState } from './ui';

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'scenes', label: 'Scenes' },
  { value: 'cast', label: 'Cast' },
];

function TimeBadge({ time }: { time: string }) {
  return (
    <p className="flex h-28 items-center justify-center rounded-field bg-canvas text-4xl font-medium tabular-nums tracking-tight transition-colors group-hover:text-accent sm:h-32 sm:text-5xl">
      {time || <span className="text-muted">TBC</span>}
    </p>
  );
}

function Card({ item }: { item: TimelineItem }) {
  const scene = item.kind === 'scene' ? item.scene : null;
  const title = item.kind === 'scene' ? item.scene.description : item.member.name;
  const meta =
    item.kind === 'scene'
      ? `Scene ${item.scene.number} · ${item.time || 'time to be confirmed'}`
      : `as ${item.member.character} · call ${item.time}`;

  return (
    <li className="group rounded-card bg-card p-3 ring-1 ring-white/5 transition duration-200 hover:-translate-y-0.5 hover:ring-accent/40">
      <TimeBadge time={item.time} />
      <div className="px-1 pb-1 pt-3">
        <div className="flex flex-wrap gap-1.5">
          <Chip>{scene ? 'Scene' : 'Cast call'}</Chip>
          {scene?.intExt && <Chip>{scene.intExt}</Chip>}
          {scene?.dayNight && <Chip>{scene.dayNight}</Chip>}
        </div>
        <h3 className="mt-2.5 break-words text-title font-semibold">{title}</h3>
        <p className="mt-1 break-words text-meta text-muted">{meta}</p>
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
        <div className="mt-6 flex items-center justify-between gap-4 rounded-card border border-accent/50 bg-chip-bg px-5 py-4">
          <p className="text-title font-semibold">General call</p>
          <p className="text-3xl font-medium tabular-nums text-chip-text">{callTime}</p>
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
