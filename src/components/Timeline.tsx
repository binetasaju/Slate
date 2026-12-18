import { useState } from 'react';
import { buildTimeline, type Filter, type TimelineItem } from '../lib/timeline';
import type { Sheet } from '../types';
import { buttons, EmptyState } from './ui';

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'scenes', label: 'Scenes' },
  { value: 'cast', label: 'Cast' },
];

// One quiet row per item: the time in amber on the left, everything else beside it.
export interface RowActions {
  onEdit: (id: string) => void;
  onDelete: (item: TimelineItem, title: string) => void;
}

function Row({ item, actions }: { item: TimelineItem; actions?: RowActions }) {
  const scene = item.kind === 'scene' ? item.scene : null;
  // Without a description the scene number is the title, so it is not repeated below.
  const title = scene ? scene.description || `Scene ${scene.number}` : item.kind === 'cast' ? item.member.name : '';
  const meta =
    item.kind === 'scene'
      ? [item.scene.description && `Scene ${item.scene.number}`, item.scene.intExt, item.scene.dayNight]
          .filter(Boolean)
          .join(' · ')
      : `Cast call · as ${item.member.character}`;

  return (
    <li className="flex items-center gap-4 rounded-card bg-card px-4 py-4 transition-colors hover:bg-canvas sm:px-6">
      <p className="w-16 shrink-0 text-xl font-semibold tabular-nums text-accent sm:w-20 sm:text-2xl">
        {item.time || <span className="text-muted">TBC</span>}
      </p>
      <div className={`min-w-0 flex-1 border-l-2 pl-4 ${scene ? 'border-accent' : 'border-white/15'}`}>
        <h3 className="break-words text-title font-semibold">{title}</h3>
        <p className="mt-1 break-words text-xs text-muted">{meta}</p>
      </div>
      {actions && (
        <div className="flex shrink-0 flex-col">
          <button type="button" className={buttons.ghost} aria-label={`Edit ${title}`} onClick={() => actions.onEdit(item.id)}>
            Edit
          </button>
          <button type="button" className={buttons.ghost} aria-label={`Delete ${title}`} onClick={() => actions.onDelete(item, title)}>
            Delete
          </button>
        </div>
      )}
    </li>
  );
}

interface Props {
  sheet: Sheet;
  compact?: boolean;
  /** Adds Edit and Delete to each row. */
  actions?: RowActions;
}

export function Timeline({ sheet, compact, actions }: Props) {
  const [filter, setFilter] = useState<Filter>('all');
  const items = buildTimeline(sheet, filter);
  const { callTime } = sheet.day;

  return (
    <section id="timeline" aria-labelledby="timeline-heading" className={compact ? 'scroll-mt-20' : 'mx-auto max-w-3xl scroll-mt-20 px-4'}>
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
        <div className="mt-6 flex items-center gap-4 rounded-card border border-accent/50 px-4 py-4 sm:px-6">
          <p className="w-16 shrink-0 text-xl font-semibold tabular-nums text-accent sm:w-20 sm:text-2xl">{callTime}</p>
          <p className="pl-4 text-title font-semibold">General call</p>
        </div>
      )}

      {items.length ? (
        <ol className="mt-2 space-y-2">
          {items.map((item) => (
            <Row key={`${item.kind}-${item.id}`} item={item} actions={actions} />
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
