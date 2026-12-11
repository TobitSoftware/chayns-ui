import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { TabsReorderLabels } from '../Tabs.types.js';

interface Request {
  value: string;
  index: number;
  accepted: boolean;
  source: 'keyboard' | 'menu' | 'drag';
  focusChanged: boolean;
}

export default function useTabsReorder(
  tabs: Map<string, HTMLButtonElement>,
  children: ReactNode,
  registryVersion: number,
  onReorder: ((value: string, index: number) => Promise<boolean>) | undefined,
  onError: ((error: unknown, value: string, index: number) => void) | undefined,
  labels: TabsReorderLabels | undefined,
) {
  const pending = useRef<Request | null>(null);
  const mounted = useRef(false);
  const [version, setVersion] = useState(0);
  const [announcement, setAnnouncement] = useState('');
  const orderedTabs = useCallback(
    () =>
      [...tabs.entries()].sort(([, first], [, second]) =>
        first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
      ),
    [tabs],
  );

  useEffect(() => {
    mounted.current = true;
    const changed = (event: FocusEvent) => {
      const request = pending.current;
      if (request && event.target !== tabs.get(request.value)) request.focusChanged = true;
    };
    document.addEventListener('focusin', changed);
    return () => {
      mounted.current = false;
      pending.current = null;
      document.removeEventListener('focusin', changed);
    };
  }, [tabs]);

  const reorder = useCallback(
    (value: string, index: number, source: Request['source']) => {
      if (!onReorder || !onError) return;
      const entries = orderedTabs();
      const oldIndex = entries.findIndex(([entry]) => entry === value);
      if (
        oldIndex < 0 ||
        entries[oldIndex]?.[1].disabled ||
        index < 0 ||
        index >= entries.length ||
        oldIndex === index
      )
        return;
      const request: Request = { value, index, source, accepted: false, focusChanged: false };
      pending.current = request;
      setAnnouncement('');
      Promise.resolve()
        .then(() => onReorder(value, index))
        .then(
          (accepted) => {
            if (!mounted.current || pending.current !== request) return;
            if (!accepted) pending.current = null;
            else request.accepted = true;
            setVersion((current) => current + 1);
          },
          (error: unknown) => {
            if (pending.current === request) pending.current = null;
            onError(error, value, index);
          },
        );
    },
    [onError, onReorder, orderedTabs],
  );
  useLayoutEffect(() => {
    const request = pending.current;
    if (!request) return;
    const target = tabs.get(request.value);
    if (!target || target.disabled) {
      pending.current = null;
      return;
    }
    const entries = orderedTabs();
    if (!request.accepted || entries[request.index]?.[0] !== request.value) return;
    pending.current = null;
    setAnnouncement(labels?.announcement(request.value, request.index, entries.length) ?? '');
    if (request.source === 'drag' && !request.focusChanged) target.focus();
  }, [children, labels, orderedTabs, registryVersion, tabs, version]);
  return { orderedTabs, reorder: onReorder ? reorder : undefined, announcement };
}
