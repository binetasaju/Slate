import { useEffect } from 'react';

export const showDetails = () =>
  document.getElementById('shoot-details')?.scrollIntoView({ behavior: 'smooth' });

/**
 * On the opening screen, any key moves on to the details. Tab, shortcuts and
 * keys aimed at a control are left alone so keyboard users can still navigate.
 */
export function useAdvanceOnKey(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || ['Tab', 'Shift', 'Escape'].includes(e.key)) return;
      if (e.target instanceof Element && e.target.closest('button, a, input, textarea, select')) return;
      if (window.scrollY > 50) return;
      e.preventDefault();
      showDetails();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);
}
