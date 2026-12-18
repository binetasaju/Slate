import { useEffect, useState } from 'react';
import { buttons } from './ui';

const STEPS = [
  {
    target: 'shoot-day',
    title: 'Set up the shoot day',
    text: 'Enter the production title, location, date and general call time. These save as you type.',
  },
  {
    target: 'scenes',
    title: 'Add your scenes',
    text: 'Give each scene a number and short description, then press "Add scene". Time and tags are optional. You can also paste a whole list just below.',
  },
  {
    target: 'cast',
    title: 'Add your cast',
    text: 'Enter each name, character and call time, then press "Add cast member".',
  },
  {
    target: 'share',
    title: 'Send it out',
    text: 'Edit or delete anything from the preview. Press "Done" to see the timeline. Use "Copy share link" to send it to your crew, or "Print" for paper.',
  },
];

/** Floating guide that walks down the editor. It never changes the sheet. */
export function Tutorial({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const { target, title, text } = STEPS[step];
  const last = step === STEPS.length - 1;

  useEffect(() => {
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
  }, [target]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-labelledby="tutorial-title"
      className="fixed inset-x-4 bottom-4 z-20 mx-auto max-w-sm rounded-card bg-pill p-4 shadow-2xl ring-1 ring-accent/60 motion-safe:animate-fade-in sm:right-auto sm:mx-0"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-meta font-semibold uppercase tracking-widest text-chip-text">
          Step {step + 1} of {STEPS.length}
        </p>
        <button type="button" aria-label="Close tutorial" className={buttons.ghost} onClick={onClose}>✕</button>
      </div>
      <div aria-live="polite">
        <h2 id="tutorial-title" className="text-title font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted">{text}</p>
      </div>
      <div className="mt-3 flex justify-end gap-2">
        {step > 0 && (
          <button type="button" className={buttons.ghost} onClick={() => setStep(step - 1)}>Back</button>
        )}
        <button type="button" className={buttons.primary} onClick={last ? onClose : () => setStep(step + 1)}>
          {last ? 'Got it' : 'Next'}
        </button>
      </div>
    </div>
  );
}
