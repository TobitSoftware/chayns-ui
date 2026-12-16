import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ENTITY_KINDS,
  type EntityIdentity,
  type EntityPickerEntry,
  type EntityPickerProps,
} from './EntityPicker.types.js';

const searchIntervalMs = 500;
const noResults: readonly EntityPickerEntry[] = [];

export function identity(entry: EntityIdentity) {
  return entry.kind + ':' + entry.id;
}

export function asItem(entry: EntityPickerEntry) {
  return { id: identity(entry), item: entry };
}

type Source = {
  [K in 'entries' | 'search' | 'kinds' | 'excluded' | 'ownPersonId']: EntityPickerProps[K];
};

export function useEntitySearch(
  { entries, search, kinds, excluded, ownPersonId }: Source,
  text: string,
  enabled: boolean,
) {
  const query = text.trim();
  const kindKey = (kinds ?? ['person', 'site']).join(',');
  const allowed = useMemo(() => {
    const requested = kindKey.split(',');
    return ENTITY_KINDS.filter((kind) => requested.includes(kind));
  }, [kindKey]);
  // Key results by this search, even if a later query repeats the same text.
  const request = useMemo(
    () => (enabled && search && allowed.length ? { query, search, kinds: allowed } : null),
    [enabled, search, allowed, query],
  );
  const lastStart = useRef(-Infinity);
  const [response, setResponse] = useState<{
    request: NonNullable<typeof request>;
    results: readonly EntityPickerEntry[];
    failed: boolean;
  }>();

  useEffect(() => {
    if (!request) return;
    const controller = new AbortController();
    const { signal } = controller;
    async function run(current: NonNullable<typeof request>) {
      lastStart.current = Date.now();
      try {
        const results = await current.search({
          query: current.query,
          kinds: current.kinds,
          signal,
        });
        if (!signal.aborted) setResponse({ request: current, results, failed: false });
      } catch {
        if (!signal.aborted) setResponse({ request: current, results: noResults, failed: true });
      }
    }
    const delay = Math.max(0, lastStart.current + searchIntervalMs - Date.now());
    const timer = setTimeout(() => void run(request), delay);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [request]);

  const result = response?.request === request ? response : undefined;
  const source = entries ?? result?.results ?? noResults;
  const suggestions = useMemo(() => {
    if (!enabled) return [];
    const hidden = new Set(excluded?.map(identity));
    if (ownPersonId) hidden.add(identity({ kind: 'person', id: ownPersonId }));
    const needle = query.toLowerCase();
    return source
      .filter((entry) => {
        const key = identity(entry);
        if (!allowed.includes(entry.kind) || hidden.has(key)) return false;
        if (
          entries &&
          !entry.name.toLowerCase().includes(needle) &&
          !String(entry.id).toLowerCase().includes(needle)
        )
          return false;
        hidden.add(key);
        return true;
      })
      .map(asItem);
  }, [allowed, enabled, entries, excluded, ownPersonId, query, source]);

  if (!enabled || suggestions.length) return { suggestions };
  if (request && !result) return { suggestions, status: 'loading' as const };
  return { suggestions, status: result?.failed ? ('error' as const) : ('empty' as const) };
}
