import { useState, type FormEvent, type ReactNode } from 'react';
import { MAX_ITEMS, newId } from '../lib/sheet';
import type { Errors } from '../lib/validation';
import { buttons, EmptyState } from './ui';

export type Bind<T> = (key: keyof T) => {
  value: string;
  error?: string;
  onChange: (e: { target: { value: string } }) => void;
};

interface Props<T extends Record<keyof T, string>> {
  id: string;
  heading: string;
  noun: string;
  items: (T & { id: string })[];
  blank: T;
  validate: (value: T) => Errors<T>;
  describe: (item: T) => { title: string; meta: string };
  fields: (bind: Bind<T>) => ReactNode;
  onChange: (items: (T & { id: string })[]) => void;
}

/** List with add, edit and delete, shared by scenes and cast. */
export function ItemEditor<T extends Record<keyof T, string>>(props: Props<T>) {
  const { id, heading, noun, items, blank, validate, describe, fields, onChange } = props;
  const [draft, setDraft] = useState<T>(blank);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const errors: Errors<T> = submitted ? validate(draft) : {};

  const reset = () => {
    setDraft(blank);
    setEditingId(null);
    setSubmitted(false);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(validate(draft)).length) return;
    const trimmed = Object.fromEntries(
      Object.entries(draft as Record<string, string>).map(([k, v]) => [k, v.trim()]),
    ) as T;
    onChange(
      // The edited row can vanish underneath the form (another tab, a day switch).
      items.some((item) => item.id === editingId)
        ? items.map((item) => (item.id === editingId ? { ...trimmed, id: item.id } : item))
        : [...items, { ...trimmed, id: newId() }],
    );
    reset();
  };

  const bind: Bind<T> = (key) => ({
    value: draft[key],
    error: errors[key],
    onChange: (e) => setDraft((d) => ({ ...d, [key]: e.target.value })),
  });

  const edit = ({ id: itemId, ...values }: T & { id: string }) => {
    setDraft(values as unknown as T);
    setEditingId(itemId);
    setSubmitted(false);
    document.getElementById(`${id}-form`)?.querySelector('input')?.focus();
  };

  const remove = (itemId: string, title: string) => {
    if (!window.confirm(`Delete ${noun} "${title}"?`)) return;
    onChange(items.filter((item) => item.id !== itemId));
    if (itemId === editingId) reset();
  };

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-20 rounded-card bg-card p-4 sm:p-6">
      <h2 id={`${id}-heading`} className="text-lg font-semibold">
        {heading} <span className="text-muted">({items.length})</span>
      </h2>

      <div className="mt-4">
        {items.length === 0 && <EmptyState title={`No ${heading.toLowerCase()} yet`}>Add one below.</EmptyState>}
        <ul className="divide-y divide-white/10">
          {items.map((item) => {
            const { title, meta } = describe(item);
            return (
              <li key={item.id} className="flex items-center gap-2 py-2">
                <div className="min-w-0 flex-1">
                  <p className="break-words text-title font-semibold">{title}</p>
                  <p className="break-words text-meta text-muted">{meta}</p>
                </div>
                <button type="button" className={buttons.ghost} aria-label={`Edit ${title}`} onClick={() => edit(item)}>
                  Edit
                </button>
                <button type="button" className={buttons.ghost} aria-label={`Delete ${title}`} onClick={() => remove(item.id, title)}>
                  Delete
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <form id={`${id}-form`} noValidate onSubmit={submit} className="mt-4 border-t border-white/10 pt-4">
        <h3 className="text-title font-semibold">{editingId ? `Edit ${noun}` : `Add ${noun}`}</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">{fields(bind)}</div>
        <div className="mt-4 flex gap-2">
          <button type="submit" className={buttons.primary} disabled={!editingId && items.length >= MAX_ITEMS}>
            {editingId ? 'Save changes' : `Add ${noun}`}
          </button>
          {editingId && (
            <button type="button" className={buttons.dark} onClick={reset}>Cancel</button>
          )}
        </div>
      </form>
    </section>
  );
}
