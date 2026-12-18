import type { CSSProperties } from 'react';
import { buttons } from './ui';

interface Props {
  title: string;
  onShare: () => void;
  onPrint: () => void;
  onLoadSample?: () => void;
  onNewSheet?: () => void;
}

export function Footer({ title, onShare, onPrint, onLoadSample, onNewSheet }: Props) {
  const wordmark = title.trim() || 'Slate';
  // Phones stack one word per line so the letters stay giant; desktop uses one line.
  const longestWord = Math.max(...wordmark.split(/\s+/).map((w) => w.length));
  const fit = (chars: number, max: number) => `${Math.min(max, Math.max(9, 170 / chars))}vw`;
  const size = { '--stacked': fit(longestWord, 34), '--inline': fit(wordmark.length, 34) } as CSSProperties;

  return (
    <footer id="share" className="overflow-hidden bg-ember">
      <div className="flex flex-wrap justify-center gap-3 px-4 pt-6">
        <button type="button" className={buttons.dark} onClick={onShare}>Copy share link</button>
        <button type="button" className={buttons.dark} onClick={onPrint}>Print</button>
        {onNewSheet && (
          <button type="button" className={buttons.dark} onClick={onNewSheet}>New sheet</button>
        )}
        {onLoadSample && (
          <button type="button" className={buttons.dark} onClick={onLoadSample}>Load sample</button>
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
