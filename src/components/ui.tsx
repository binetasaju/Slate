import type { ReactNode } from 'react';

const button =
  'inline-flex min-h-11 items-center justify-center rounded-field px-4 text-sm font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-40';

export const buttons = {
  primary: `${button} bg-accent text-bg hover:brightness-110`,
  dark: `${button} bg-pill text-ink hover:bg-canvas hover:ring-1 hover:ring-white/20`,
  ghost: `${button} text-muted hover:bg-pill hover:text-ink`,
};

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-chip-bg px-2.5 py-1.5 text-chip font-semibold uppercase tracking-wider text-chip-text">
      {children}
    </span>
  );
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-card border border-dashed border-white/15 px-6 py-10 text-center">
      <p className="text-title font-semibold">{title}</p>
      {children && <div className="mt-2 text-sm text-muted">{children}</div>}
    </div>
  );
}

export function Divider() {
  return (
    <div aria-hidden className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-12">
      <span className="h-px flex-1 bg-white/10" />
      <span className="text-2xl leading-none text-accent">✳</span>
      <span className="h-px flex-1 bg-white/10" />
    </div>
  );
}
