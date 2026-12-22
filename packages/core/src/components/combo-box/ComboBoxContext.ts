import { Children, createContext, isValidElement, useContext, type ReactNode } from 'react';

export interface ComboBoxContextValue {
  activeValue?: string | undefined;
  isSelected: (value: string) => boolean;
  multiple: boolean;
  optionId: (value: string) => string;
  select: (value: string) => void;
}

export const ComboBoxContext = createContext<ComboBoxContextValue | null>(null);

export function useComboBoxContext(): ComboBoxContextValue {
  const context = useContext(ComboBoxContext);

  if (context === null) {
    throw new Error('ComboBox.Option must be rendered within ComboBox.');
  }

  return context;
}

export function getOptionLabel(children: ReactNode): string {
  let text = '';
  Children.forEach(children, (node) => {
    if (typeof node === 'string' || typeof node === 'number' || typeof node === 'bigint') {
      text += String(node);
    } else if (isValidElement<{ children?: ReactNode; 'aria-hidden'?: boolean | string }>(node)) {
      const hidden = node.props['aria-hidden'];
      if (hidden !== true && hidden !== 'true') text += getOptionLabel(node.props.children);
    }
  });
  return text;
}
