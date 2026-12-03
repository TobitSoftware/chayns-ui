import type { ChangeEvent } from 'react';

interface DataTableSelectionBoxProps {
  checked: boolean;
  mixed?: boolean;
  disabled?: boolean;
  label: string;
  onChange: (checked: boolean) => void;
}

function DataTableSelectionBox({
  checked,
  mixed = false,
  disabled,
  label,
  onChange,
}: DataTableSelectionBoxProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(event.currentTarget.checked);
    // Browsers clear this IDL property on activation, even if the owner declines the proposal.
    event.currentTarget.indeterminate = mixed;
  }

  return (
    <label className="chayns-data-table__selection">
      <input
        aria-label={label}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        ref={(input) => {
          if (input) input.indeterminate = mixed;
        }}
        onChange={handleChange}
      />
      <span aria-hidden="true">
        <i className={mixed ? 'far fa-minus' : 'far fa-check'} />
      </span>
    </label>
  );
}
DataTableSelectionBox.displayName = 'DataTableSelectionBox';
export default DataTableSelectionBox;
