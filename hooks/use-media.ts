import * as React from 'react';

/** Subscribes to a media query. Server and first client render report `false`. */
export function useMedia(query: string): boolean {
  const subscribe = React.useCallback(
    (cb: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener('change', cb);
      return () => mq.removeEventListener('change', cb);
    },
    [query]
  );
  return React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}

export const usePhone = () => useMedia('(max-width: 619px)');
export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)');
