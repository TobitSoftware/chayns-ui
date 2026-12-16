import Assignment from './Assignment.js';
import { Avatar, SearchBox, SectionState } from '@chayns-ui/core';
import { forwardRef, useMemo, useState } from 'react';
import type { EntityPickerProps, EntityPickerEntry } from './EntityPicker.types.js';
import { asItem, identity, useEntitySearch } from './useEntitySearch.js';

/** Controlled person, site and UAC group picker. Supply either entries or search. */
const EntityPicker = forwardRef<HTMLInputElement, EntityPickerProps>(
  function EntityPicker(props, ref) {
    return props.assignment ? (
      <Assignment {...props} ref={ref} />
    ) : (
      <Selection {...props} ref={ref} />
    );
  },
);
const Selection = forwardRef<HTMLInputElement, Extract<EntityPickerProps, { assignment?: never }>>(
  function Selection(props, ref) {
    const {
      value,
      onValueChange,
      labels,
      entries,
      search,
      kinds,
      excluded,
      ownPersonId,
      onFocus,
      onBlur,
      onKeyDown,
      ...input
    } = props;
    const [query, setQuery] = useState('');
    const [active, setActive] = useState(false);
    const selectedItems = useMemo(() => value.map(asItem), [value]);
    const atLimit = input.maxItems !== undefined && value.length >= input.maxItems;
    const enabled = active && !input.disabled && !input.readOnly && !atLimit;
    const { suggestions, status } = useEntitySearch(
      { entries, search, kinds, excluded, ownPersonId },
      query,
      enabled,
    );

    function renderEntry(entry: EntityPickerEntry) {
      return (
        <>
          <Avatar
            aria-hidden
            name={entry.name}
            size="small"
            {...(entry.image ? { src: entry.image } : {})}
          />
          {labels.entry(entry)}
        </>
      );
    }

    return (
      <>
        <SearchBox<EntityPickerEntry>
          {...input}
          ref={ref}
          type="text"
          inputValue={query}
          selectedItems={selectedItems}
          suggestions={suggestions}
          placeholder={labels.placeholder}
          suggestionsLabel={labels.suggestions}
          getItemLabel={labels.entry}
          getRemoveItemLabel={labels.remove}
          renderSelectedItem={renderEntry}
          renderSuggestion={renderEntry}
          onFocus={(event) => {
            onFocus?.(event);
            if (!event.defaultPrevented) setActive(true);
          }}
          onBlur={(event) => {
            onBlur?.(event);
            if (!event.defaultPrevented) setActive(false);
          }}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            if (event.defaultPrevented) return;
            if (event.key === 'Escape' || event.key === 'Tab') setActive(false);
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') setActive(true);
          }}
          onInputValueChange={(text) => {
            setQuery(text);
            setActive(true);
          }}
          onSelect={({ item }) => {
            setQuery('');
            setActive(false);
            onValueChange([...value, item]);
          }}
          onRemove={({ id }) => onValueChange(value.filter((item) => identity(item) !== id))}
        />
        {status && <SectionState state={status} role="status" title={labels[status]} />}
      </>
    );
  },
);
Selection.displayName = 'EntityPickerSelection';
EntityPicker.displayName = 'EntityPicker';
export default EntityPicker;
