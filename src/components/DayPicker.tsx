import type { Book } from '../lib/book';
import { formatDate } from '../lib/time';
import { buttons } from './ui';

interface Props {
  book: Book;
  /** Matches the wider two-column editor. */
  wide?: boolean;
  editing: boolean;
  onSelect: (id: string) => void;
  onToggleEdit: () => void;
  onAdd: () => void;
}

export function DayPicker({ book, wide, editing, onSelect, onToggleEdit, onAdd }: Props) {
  return (
    <section
      aria-label="Shoot days"
      // Same width and padding as what sits below, so the edges line up.
      className={`mx-auto flex flex-wrap items-center justify-end gap-2 pt-4 ${wide ? 'max-w-5xl px-5' : 'max-w-3xl px-4'}`}
    >
      <ul className="-mx-1 flex min-w-0 basis-[calc(100%+0.5rem)] gap-2 overflow-x-auto p-1 sm:basis-0 sm:grow">
        {book.days.map(({ id, sheet }, i) => (
          <li key={id} className="shrink-0">
            <button
              type="button"
              aria-current={id === book.activeId ? 'true' : undefined}
              onClick={() => onSelect(id)}
              className={`h-full min-h-12 max-w-48 rounded-field px-4 py-2 text-left transition ${
                id === book.activeId ? 'bg-accent text-bg' : 'bg-pill hover:bg-canvas'
              }`}
            >
              <span className="block truncate text-sm font-semibold">{sheet.day.title || `Day ${i + 1}`}</span>
              <span className="block text-meta">{sheet.day.date ? formatDate(sheet.day.date) : 'No date yet'}</span>
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className={`${buttons.dark} hidden sm:inline-flex`} onClick={onToggleEdit}>{editing ? 'Done' : 'Edit'}</button>
      {!editing && (
        <button type="button" className={`${buttons.dark} flex-1 sm:flex-none`} onClick={onAdd}>New shoot day</button>
      )}
    </section>
  );
}
