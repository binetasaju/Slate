import { useEffect, useState } from 'react';

/** Types the text out once, one letter at a time, with a blinking cursor. */
export function TypedTitle({ text }: { text: string }) {
  const [length, setLength] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? text.length : 0,
  );

  useEffect(() => {
    if (length >= text.length) return;
    const timer = setTimeout(() => setLength(length + 1), 180);
    return () => clearTimeout(timer);
  }, [length, text]);

  return (
    <h1 aria-label={text} className="text-hero font-medium">
      <span aria-hidden>
        {text.slice(0, length)}
        <span className="ml-1 inline-block h-[0.8em] w-[0.07em] animate-caret bg-accent motion-reduce:hidden" />
        {/* The untyped rest holds its space, so the line never shifts. */}
        <span className="invisible">{text.slice(length)}</span>
      </span>
    </h1>
  );
}
