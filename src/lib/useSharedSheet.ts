import { useCallback, useEffect, useState } from 'react';
import type { Sheet } from '../types';
import { decodeSheet, HASH_PREFIX } from './share';

export type Shared = { sheet: Sheet | null } | null;

function readHash(): Shared {
  const { hash } = window.location;
  return hash.startsWith(HASH_PREFIX) ? { sheet: decodeSheet(hash.slice(HASH_PREFIX.length)) } : null;
}

/** The sheet carried in the URL, if any. `sheet: null` means the link is broken. */
export function useSharedSheet() {
  const [shared, setShared] = useState<Shared>(readHash);

  useEffect(() => {
    const onHashChange = () => setShared(readHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const leave = useCallback(() => {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    setShared(null);
  }, []);

  return [shared, leave] as const;
}
