import type { AriaAttributes, ComponentPropsWithRef, ReactNode } from 'react';

/** Determines which column remains visible beside the identity at medium widths. */
export enum DataTableColumnPriorities {
  Primary = 'primary',
  Status = 'status',
  Secondary = 'secondary',
}
export type DataTableColumnPriority = 'primary' | 'status' | 'secondary';

/** One track in the wide layout. Use a single CSS grid track for width. */
export interface DataTableColumn {
  id: string;
  label: string;
  priority: DataTableColumnPriority;
  width: string;
  sortable?: boolean;
}

export interface DataTableRow {
  id: string;
  cells: Readonly<Record<string, ReactNode>>;
  /** Localized reading of the secondary values and status for small containers. */
  detail: string;
  action?: ReactNode;
}

export interface DataTableSort {
  columnId: string;
  direction: Extract<AriaAttributes['aria-sort'], 'ascending' | 'descending'>;
}

export interface DataTableSelection {
  ids: readonly string[];
  allLabel: string;
  rowLabel: (row: DataTableRow) => string;
  onChange: (ids: string[]) => void;
}

export interface DataTablePagination {
  summary: string;
  previousLabel: string;
  nextLabel: string;
  onPrevious?: () => void;
  onNext?: () => void;
}

/** All native table props and the ref target the table inside the responsive container. */
export interface DataTableProps extends Omit<ComponentPropsWithRef<'table'>, 'children'> {
  /** Localized column header for trailing actions. */
  actionLabel?: string;
  /** Show the action label while the column headers are visible. */
  showActionLabel?: boolean;
  caption: string;
  columns: readonly DataTableColumn[];
  rows: readonly DataTableRow[];
  toolbar?: ReactNode;
  emptyContent?: ReactNode;
  sorting?: {
    value: DataTableSort;
    onChange: (next: DataTableSort) => void;
    /** Localized action name including the active direction, also used in compact layouts. */
    buttonLabel: (column: DataTableColumn, direction?: DataTableSort['direction']) => string;
    resetLabel: string;
    onReset: () => void;
  };
  selection?: DataTableSelection;
  pagination?: DataTablePagination;
}
