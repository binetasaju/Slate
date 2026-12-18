import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { MAX_ITEMS, newId } from '../lib/sheet';
import type { Errors } from '../lib/validation';
import { buttons } from './ui';

export type Bind<T> = (key: keyof T) => {
  value: string;
  error?: string;
  onChange: (e: { target: { value: string } }) => void;
};

interface Props<T extends Record<keyof T, string>> {
  id: string;
  noun: string;
  items: (T & { id: string })[];
  blank: T;
  validate: (value: T) => Errors<T>;
  fields: (bind: Bind<T>) => ReactNode;
  onChange: (items: (T & { id: string })[]) => void;
  /** Item picked for editing in the preview, if it is one of these. */
  editRequest: string | null;
  onEditStarted: () => void;
}

/** Add and edit form, shared by scenes and cast. The preview lists the items. */
export function ItemEditor<T extends Record<keyof T, string>>(props: Props<T>) {
  const { id, noun, items, blank, validate, fields, onChange, editRequest, onEditStarted } = props;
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

  useEffect(() => {
    const item = items.find((i) => i.id === editRequest);
    if (!item) return;
    const { id: itemId, ...values } = item;
    setDraft(values as unknown as T);
    setEditingId(itemId);
    setSubmitted(false);
    document.getElementById(`${id}-form`)?.querySelector('input')?.focus();
    onEditStarted();
  }, [editRequest, items, id, onEditStarted]);

  // Drop the form's edit state if its item is deleted from the preview.
  const gone = editingId !== null && !items.some((i) => i.id === editingId);
  useEffect(() => {
    if (gone) reset();
  });

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-20 rounded-card bg-card p-4 sm:p-6">
      <form id={`${id}-form`} noValidate onSubmit={submit}>
        <h2 id={`${id}-heading`} className="text-lg font-semibold">{editingId ? `Edit ${noun}` : `Add ${noun}`}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">{fields(bind)}</div>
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
