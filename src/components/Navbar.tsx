import { useState } from 'react';
import { buttons } from './ui';

export interface NavAction {
  label: string;
  onClick: () => void;
}

interface Props {
  links: NavAction[];
  /** The button on the right, when there is one. */
  primary?: NavAction;
  onHome: () => void;
}

export function Navbar({ links, primary, onHome }: Props) {
  const [open, setOpen] = useState(false);
  const item = (link: NavAction) => (
    <button
      key={link.label}
      type="button"
      className={buttons.ghost}
      onClick={() => {
        setOpen(false);
        link.onClick();
      }}
    >
      {link.label}
    </button>
  );

  return (
    <nav aria-label="Main" className="sticky top-0 z-10 border-b border-white/5 bg-bg/90 backdrop-blur">
      <div className="mx-auto grid max-w-5xl grid-cols-[1fr_auto] items-center gap-2 px-4 py-2 md:grid-cols-[1fr_auto_1fr]">
        <button type="button" aria-label="Back to the opening page" onClick={onHome} className="min-h-11 justify-self-start text-lg font-semibold tracking-tight">
          <span aria-hidden className="text-accent">✳ </span>slate
        </button>
        <div className="hidden gap-1 md:flex">{links.map(item)}</div>
        <div className="flex justify-end gap-2">
          {primary && (
            <button type="button" className={buttons.dark} onClick={primary.onClick}>{primary.label}</button>
          )}
          <button
            type="button"
            className={`${buttons.dark} md:hidden`}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            <span aria-hidden>{open ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="flex flex-col border-t border-white/5 px-4 py-2 md:hidden">
          {links.map(item)}
        </div>
      )}
    </nav>
  );
}
