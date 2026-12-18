import type { CSSProperties } from 'react';
import { buttons } from './ui';

interface Props {
  title: string;
  onShare: () => void;
  onPrint: () => void;
  onDeleteDay?: () => void;
  /** Shown on phones only; wider screens have Edit beside the shoot days. */
  onEdit?: () => void;
}

export function Footer({ title, onShare, onPrint, onDeleteDay, onEdit }: Props) {
  const wordmark = title.trim() || 'Slate';
  // Phones stack one word per line so the letters stay giant; desktop uses one line.
  const longestWord = Math.max(...wordmark.split(/\s+/).map((w) => w.length));
  const fit = (chars: number, max: number) => `${Math.min(max, Math.max(9, 170 / chars))}vw`;
  const size = { '--stacked': fit(longestWord, 34), '--inline': fit(wordmark.length, 34) } as CSSProperties;

  return (
    <footer id="share" className="overflow-hidden bg-ember">
      <div className="mx-auto grid max-w-sm grid-cols-2 gap-2 px-4 pt-6 sm:flex sm:max-w-none sm:justify-center sm:gap-3">
        {onEdit && (
          <button type="button" className={`${buttons.primary} sm:hidden`} onClick={onEdit}>Edit</button>
        )}
        <button type="button" className={buttons.dark} onClick={onShare}>Copy share link</button>
        <button type="button" className={buttons.dark} onClick={onPrint}>Print</button>
        {onDeleteDay && (
          <button type="button" className={buttons.dark} onClick={onDeleteDay}>Delete this day</button>
        )}
      </div>
      <p
        aria-hidden
        className="mt-24 -mb-[0.22em] select-none break-words px-2 text-center text-[length:var(--stacked)] font-bold leading-[0.85] tracking-tighter text-peach/60 md:whitespace-nowrap md:text-[length:var(--inline)]"
        style={size}
      >
        {wordmark}
      </p>
    </footer>
  );
}
