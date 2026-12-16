import { Avatar, List, SectionState, TextField } from '@chayns-ui/core';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import type { EntityPickerProps, EntityPickerEntry } from './EntityPicker.types.js';
import { identity, useEntitySearch } from './useEntitySearch.js';

const Assignment = forwardRef<HTMLInputElement, Extract<EntityPickerProps, { assignment: object }>>(
  function Assignment(
    {
      value,
      assignment,
      labels,
      entries,
      search,
      kinds,
      excluded,
      ownPersonId,
      inputPlaceholder,
      maxItems,
      onChange,
      ...input
    },
    ref,
  ) {
    const field = useRef<HTMLInputElement>(null);
    useImperativeHandle(ref, () => field.current!, []);
    const [query, setQuery] = useState('');
    const requests = useRef(new Map<string, AbortController>());
    const [states, setStates] = useState(new Map<string, 'pending' | 'error'>());
    useEffect(() => {
      const active = requests.current;
      return () => {
        active.forEach((controller) => controller.abort());
        active.clear();
      };
    }, []);
    const { suggestions, status } = useEntitySearch(
      { entries, search, kinds, excluded: [...value, ...(excluded ?? [])], ownPersonId },
      query,
      !input.disabled && !input.readOnly && (maxItems === undefined || value.length < maxItems),
    );
    async function add(entry: EntityPickerEntry, button: HTMLButtonElement) {
      const id = identity(entry);
      if (requests.current.has(id)) return;
      const controller = new AbortController();
      requests.current.set(id, controller);
      setStates((prev) => new Map(prev).set(id, 'pending'));
      try {
        await assignment.onAdd(entry, controller.signal);
        if (controller.signal.aborted) return;
        if (
          button.ownerDocument.activeElement === button ||
          (!button.isConnected && button.ownerDocument.activeElement === button.ownerDocument.body)
        )
          field.current?.focus();
        setStates((prev) => {
          const next = new Map(prev);
          next.delete(id);
          return next;
        });
      } catch {
        if (!controller.signal.aborted) setStates((prev) => new Map(prev).set(id, 'error'));
      } finally {
        requests.current.delete(id);
      }
    }
    return (
      <>
        <TextField
          {...input}
          ref={field}
          placeholder={inputPlaceholder ?? labels.placeholder}
          value={query}
          onChange={(event) => {
            onChange?.(event);
            if (!event.defaultPrevented) setQuery(event.currentTarget.value);
          }}
        />
        {status && <SectionState state={status} role="status" title={labels[status]} />}
        {suggestions.length > 0 && (
          <List aria-label={labels.suggestions}>
            {suggestions.map(({ item, id }) => {
              const busy = states.get(id) === 'pending';
              return (
                <List.Item key={id}>
                  <List.Item.Action
                    aria-disabled={busy}
                    aria-busy={busy}
                    onClick={(event) => void add(item, event.currentTarget)}
                  >
                    <List.Item.Leading>
                      <Avatar
                        aria-hidden
                        name={item.name}
                        size="small"
                        {...(item.image ? { src: item.image } : {})}
                      />
                    </List.Item.Leading>
                    <List.Item.Body>
                      <List.Item.Title>{labels.entry(item)}</List.Item.Title>
                      {states.get(id) === 'error' && (
                        <List.Item.Description role="alert">
                          {assignment.error(item)}
                        </List.Item.Description>
                      )}
                    </List.Item.Body>
                    <List.Item.Trailing role="status">
                      {busy ? assignment.pending : assignment.add}
                    </List.Item.Trailing>
                  </List.Item.Action>
                </List.Item>
              );
            })}
          </List>
        )}
      </>
    );
  },
);
Assignment.displayName = 'EntityPickerAssignment';
export default Assignment;
