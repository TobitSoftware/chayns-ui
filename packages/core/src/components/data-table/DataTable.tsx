import { forwardRef, useId, type CSSProperties } from 'react';

import Button from '../button/Button.js';
import Icon from '../icon/Icon.js';
import DataTableSelectionBox from './DataTableSelectionBox.js';
import type { DataTableColumn, DataTableProps } from './DataTable.types.js';

const DataTable = forwardRef<HTMLTableElement, DataTableProps>(function DataTable(
  {
    caption,
    actionLabel,
    showActionLabel = false,
    columns,
    rows,
    emptyContent,
    toolbar,
    sorting,
    selection,
    pagination,
    className,
    'aria-labelledby': labelledBy,
    ...tableProps
  },
  ref,
) {
  const titleId = useId();
  const ids = new Set(selection?.ids);
  const loadedIds = rows.map((row) => row.id);
  const selectedCount = loadedIds.filter((id) => ids.has(id)).length;
  const hasActions = rows.some((row) => row.action != null);
  const visibleAction = hasActions && showActionLabel && !!actionLabel;
  const hasStatus = columns.some((column) => column.priority === 'status');
  const tracks = (data: string[], controlWidth: string, compact = false) =>
    [
      selection && controlWidth,
      ...data,
      visibleAction && !compact
        ? 'fit-content(50%)'
        : hasActions && (actionLabel ? `max(42px, ${controlWidth})` : controlWidth),
    ]
      .filter(Boolean)
      .join(' ');
  const style = {
    '--chayns-table-wide': tracks(
      columns.map((column) => column.width),
      'var(--k44)',
    ),
    '--chayns-table-medium': tracks(
      hasStatus ? ['minmax(180px, 1fr)', 'minmax(100px, .8fr)'] : ['minmax(0, 1fr)'],
      'var(--k44)',
    ),
    '--chayns-table-narrow': tracks(['minmax(0, 1fr)'], 'var(--k32)', true),
    '--chayns-table-detail-start': selection ? 2 : 1,
  } as CSSProperties;

  function select(changedIds: readonly string[], checked: boolean) {
    const next = new Set(ids);
    for (const id of changedIds) {
      if (checked) next.add(id);
      else next.delete(id);
    }
    selection?.onChange([...next]);
  }

  function sortButton(column: DataTableColumn) {
    if (!column.sortable || !sorting) return null;
    const direction = sorting.value.columnId === column.id ? sorting.value.direction : undefined;
    return (
      <button
        type="button"
        className="chayns-data-table__sort"
        aria-label={sorting.buttonLabel(column, direction)}
        data-active={!!direction || undefined}
        onClick={() =>
          sorting.onChange({
            columnId: column.id,
            direction: direction === 'ascending' ? 'descending' : 'ascending',
          })
        }
      >
        {column.label}
        {direction && (
          <Icon icon={direction === 'ascending' ? 'fa-arrow-up-long' : 'fa-arrow-down-long'} />
        )}
      </button>
    );
  }

  const pageSelection = selection && (
    <DataTableSelectionBox
      label={selection.allLabel}
      checked={rows.length > 0 && selectedCount === rows.length}
      mixed={selectedCount > 0 && selectedCount < rows.length}
      disabled={rows.length === 0}
      onChange={(checked) => select(loadedIds, checked)}
    />
  );

  return (
    <div className="chayns-data-table" style={style}>
      <div className="chayns-data-table__toolbar">
        <span id={titleId}>{caption}</span>
        {toolbar}
        {pageSelection && (
          <span className="chayns-data-table__compact-selection">{pageSelection}</span>
        )}
        {sorting &&
          columns
            .filter((column) => column.sortable)
            .map((column) => (
              <span
                key={column.id}
                className="chayns-data-table__compact-sort"
                data-priority={column.priority}
              >
                {sortButton(column)}
              </span>
            ))}
        {sorting && (
          <Button variant="ghost" onClick={sorting.onReset}>
            {sorting.resetLabel}
          </Button>
        )}
      </div>
      <table
        {...tableProps}
        ref={ref}
        className={[
          'chayns-data-table__table',
          visibleAction && 'chayns-data-table__table--action-heading',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        aria-labelledby={labelledBy ?? (tableProps['aria-label'] ? undefined : titleId)}
      >
        <thead>
          <tr>
            {selection && (
              <th scope="col" className="chayns-data-table__select-cell">
                {pageSelection}
              </th>
            )}
            {columns.map((column) => {
              const direction =
                sorting?.value.columnId === column.id ? sorting.value.direction : undefined;
              return (
                <th
                  key={column.id}
                  scope="col"
                  data-priority={column.priority}
                  aria-sort={direction}
                >
                  {sortButton(column) ?? column.label}
                </th>
              );
            })}
            {hasActions &&
              (actionLabel ? (
                <th scope="col">
                  {visibleAction ? (
                    actionLabel
                  ) : (
                    <span className="chayns-data-table__action-label">{actionLabel}</span>
                  )}
                </th>
              ) : (
                <td />
              ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} data-selected={ids.has(row.id) || undefined}>
              {selection && (
                <td className="chayns-data-table__select-cell">
                  <DataTableSelectionBox
                    label={selection.rowLabel(row)}
                    checked={ids.has(row.id)}
                    onChange={(checked) => select([row.id], checked)}
                  />
                </td>
              )}
              {columns.map((column) =>
                column.priority === 'primary' ? (
                  <th key={column.id} scope="row" data-priority="primary">
                    {row.cells[column.id]}
                  </th>
                ) : (
                  <td key={column.id} data-priority={column.priority}>
                    {row.cells[column.id]}
                  </td>
                ),
              )}
              {hasActions && <td>{row.action}</td>}
              <td className="chayns-data-table__detail">{row.detail}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && emptyContent}
      {pagination && (
        <div className="chayns-data-table__footer">
          <span>{pagination.summary}</span>
          <div>
            <Button
              variant="ghost"
              disabled={!pagination.onPrevious}
              onClick={pagination.onPrevious}
            >
              {pagination.previousLabel}
            </Button>
            <Button variant="outline" disabled={!pagination.onNext} onClick={pagination.onNext}>
              {pagination.nextLabel}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
});
DataTable.displayName = 'DataTable';
export default DataTable;
