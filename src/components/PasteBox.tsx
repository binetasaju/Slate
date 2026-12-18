import { useState } from 'react';
import { parseScenes } from '../lib/parseScenes';
import { MAX_ITEMS, newId } from '../lib/sheet';
import type { Scene } from '../types';
import { buttons } from './ui';

export function PasteBox({ count, onAdd }: { count: number; onAdd: (scenes: Scene[]) => void }) {
  const [text, setText] = useState('');
  const { scenes, skipped } = parseScenes(text);
  const adding = scenes.slice(0, Math.max(0, MAX_ITEMS - count));

  const add = () => {
    onAdd(adding.map((s) => ({ ...s, id: newId() })));
    setText('');
  };

  return (
    <details className="group rounded-card bg-card p-5 sm:p-6">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-lg font-semibold">
        <span id="paste-heading">Paste a scene list</span>
        <span aria-hidden className="text-accent transition-transform group-open:rotate-45">+</span>
      </summary>
      <p id="paste-help" className="mt-3 text-sm text-muted">
        One scene per line, starting with the scene number. Nothing is added until you confirm.
      </p>
      <textarea
        aria-labelledby="paste-heading"
        aria-describedby="paste-help"
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="12 - INT. KITCHEN - Maya argues with Dev - 09:30"
        className="mt-3 w-full rounded-field border border-white/10 bg-canvas p-3 text-base placeholder:text-muted hover:border-white/25"
      />

      {text.trim() && (
        <div aria-live="polite" className="mt-3">
          <h3 className="text-title font-semibold">Preview ({scenes.length})</h3>
          <ul className="mt-1 divide-y divide-white/10">
            {scenes.map((s, i) => (
              <li key={i} className="py-2">
                <p className="break-words text-title">{s.description || `Scene ${s.number}`}</p>
                <p className="text-meta text-muted">
                  {[`Scene ${s.number}`, s.time || 'TBC', s.intExt, s.dayNight].filter(Boolean).join(' · ')}
                </p>
              </li>
            ))}
          </ul>
          {skipped.length > 0 && (
            <ul className="mt-2 space-y-1 text-xs text-chip-text">
              {skipped.map((s) => (
                <li key={s.line} className="break-words">Line {s.line} skipped: {s.reason} ({s.text})</li>
              ))}
            </ul>
          )}
          {adding.length < scenes.length && (
            <p className="mt-2 text-xs text-chip-text">Only {adding.length} fit (limit {MAX_ITEMS} scenes).</p>
          )}
          <button type="button" className={`${buttons.primary} mt-3`} disabled={!adding.length} onClick={add}>
            Add {adding.length} {adding.length === 1 ? 'scene' : 'scenes'}
          </button>
        </div>
      )}
    </details>
  );
}
