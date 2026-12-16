import type { SearchBoxProps } from '@chayns-ui/core';

export enum EntityKinds {
  Person = 'person',
  Site = 'site',
  Uac = 'uac',
}
export const ENTITY_KINDS = ['person', 'site', 'uac'] as const;
export type EntityKind = (typeof ENTITY_KINDS)[number];

/** IDs are unique within their kind. UAC IDs are numeric. */
export type EntityIdentity =
  { kind: 'person'; id: string } | { kind: 'site'; id: string } | { kind: 'uac'; id: number };

export type EntityPickerEntry = EntityIdentity & { name: string; image?: string };

export interface EntityPickerLabels {
  placeholder: string;
  suggestions: string;
  loading: string;
  empty: string;
  error: string;
  /** Localized visible and accessible text including name and entity kind. */
  entry: (entry: EntityPickerEntry) => string;
  /** Complete accessible name for the chip removal button. */
  remove: (entry: EntityPickerEntry) => string;
}

/** Return ranked, authorized results. An empty query requests initial suggestions. */
export type EntitySearch = (request: {
  query: string;
  kinds: readonly EntityKind[];
  signal: AbortSignal;
}) => Promise<readonly EntityPickerEntry[]>;

type InputProps = Omit<
  SearchBoxProps<EntityPickerEntry>,
  | 'getItemLabel'
  | 'getRemoveItemLabel'
  | 'inputValue'
  | 'onInputValueChange'
  | 'onRemove'
  | 'onSelect'
  | 'placeholder'
  | 'renderSelectedItem'
  | 'renderSuggestion'
  | 'selectedItems'
  | 'suggestions'
  | 'suggestionsLabel'
  | 'children'
  | 'dangerouslySetInnerHTML'
  | 'type'
>;

export interface EntityAssignment {
  onAdd: (entry: EntityPickerEntry, signal: AbortSignal) => Promise<void>;
  add: string;
  pending: string;
  error: (entry: EntityPickerEntry) => string;
}
export type EntityPickerProps = InputProps &
  (
    | {
        assignment?: never;
        onValueChange: (selection: EntityPickerEntry[]) => void;
        labels: EntityPickerLabels;
      }
    | {
        'aria-describedby'?: never;
        'aria-invalid'?: never;
        assignment: EntityAssignment;
        onValueChange?: never;
        labels: Omit<EntityPickerLabels, 'remove'>;
      }
  ) & {
    /** Controlled selection, including any initial entries. */
    value: readonly EntityPickerEntry[];

    /** Defaults to person and site. Include uac to offer UAC groups. */
    kinds?: readonly EntityKind[];
    /** Omit this person's suggestions without hiding sites with the same ID. */
    ownPersonId?: string;
    excluded?: readonly EntityIdentity[];
  } & (
    | { entries: readonly EntityPickerEntry[]; search?: never }
    | { search: EntitySearch; entries?: never }
  );
