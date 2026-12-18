import { useEffect } from 'react';
import { TypedTitle } from './TypedTitle';

/** The opening page. Any key, click or tap replaces it with the call sheet. */
export function Intro({ onContinue }: { onContinue: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Leave Tab and shortcuts such as Ctrl+R alone.
      if (e.ctrlKey || e.metaKey || e.altKey || ['Tab', 'Shift', 'Escape'].includes(e.key)) return;
      e.preventDefault();
      onContinue();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onContinue]);

  return (
    <main
      onClick={onContinue}
      className="flex min-h-screen min-h-[100svh] cursor-pointer flex-col items-center justify-center px-4 text-center print:hidden"
    >
      <TypedTitle text="Slate" />
      <p className="mt-4 max-w-sm text-base text-muted sm:text-lg">
        Your shoot day on one page: scenes, cast and call times, shared by link.
      </p>
      <button type="button" className="mt-10 min-h-11 animate-pulse rounded-full bg-pill px-5 text-sm font-semibold motion-reduce:animate-none">
        Press any key or tap to continue <span aria-hidden className="text-accent">→</span>
      </button>
    </main>
  );
}
