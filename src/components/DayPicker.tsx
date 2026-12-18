import type { Book } from '../lib/book';
import { formatDate } from '../lib/time';
import { buttons } from './ui';

interface Props {
  book: Book;
  onSelect: (id: string) => void;
  onAdd: () => void;
  onDelete: () => void;
}

export function DayPicker({ book, onSelect, onAdd, onDelete }: Props) {
  return (
    <section aria-label="Shoot days" className="mx-auto max-w-5xl px-4 pt-4">
      <ul className="flex gap-2 overflow-x-auto p-1">
        {book.days.map(({ id, sheet }, i) => (
          <li key={id} className="shrink-0">
            <button
              type="button"
              aria-current={id === book.activeId ? 'true' : undefined}
              onClick={() => onSelect(id)}
              className={`min-h-11 max-w-56 rounded-field px-4 py-2 text-left transition ${
                id === book.activeId ? 'bg-accent text-bg' : 'bg-pill hover:bg-canvas'
              }`}
            >
              <span className="block truncate text-sm font-semibold">{sheet.day.title || `Day ${i + 1}`}</span>
              <span className="block text-meta">{sheet.day.date ? formatDate(sheet.day.date) : 'No date yet'}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-1 flex justify-between gap-2">
        <button type="button" className={buttons.ghost} onClick={onAdd}>+ New shoot day</button>
        <button type="button" className={buttons.ghost} onClick={onDelete}>Delete this day</button>
      </div>
    </section>
  );
}
