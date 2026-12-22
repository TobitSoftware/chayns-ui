import { useEffect } from 'react';

// Bundlers replace this expression, just as they do for React itself.
declare const process: { env: { NODE_ENV?: string } };

/** Reports invalid runtime data during development without interrupting rendering. */
export function useDevWarning(invalid: boolean, message: string) {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' && invalid) console.warn(message);
  }, [invalid, message]);
}

/** Server data can be missing or blank despite the typed contract. */
export function hasText(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== '';
}
