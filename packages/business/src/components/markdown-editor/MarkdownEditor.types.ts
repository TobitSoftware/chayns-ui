import type { Editor } from '@tiptap/core';
import type * as React from 'react';
import type { FontSizeUnit } from '../html-email-editor/HtmlEmailEditor.types.js';
type ButtonIcon = `fa-${string}` | `fab fa-${string}` | `ts-${string}`;

export interface MarkdownEditorShortcut {
  readonly key: string;
  readonly ctrlKey?: boolean;
  readonly metaKey?: boolean;
  readonly shiftKey?: boolean;
  readonly altKey?: boolean;
}

export interface MarkdownEditorToolbarButtonItem {
  readonly type: 'button';
  readonly id: string;
  readonly label: string;
  readonly icon?: ButtonIcon;
  readonly shortcut?: MarkdownEditorShortcut;
  readonly onClick: (editor: Editor) => void;
  readonly isActive?: (editor: Editor) => boolean;
  readonly isDisabled?: (editor: Editor) => boolean;
}

export type MarkdownEditorToolbarItem = MarkdownEditorToolbarButtonItem;

export interface MarkdownEditorLinkLabels {
  readonly text: string;
  readonly url: string;
  readonly cancel: string;
  readonly save: string;
  readonly remove: string;
  readonly invalidUrl: string;
}

export interface MarkdownEditorRef {
  getHTML(): string;
  focus(): void;
}

export interface MarkdownEditorProps extends Omit<
  React.ComponentPropsWithoutRef<'div'>,
  'children' | 'onChange' | 'role' | 'aria-label' | 'aria-labelledby'
> {
  'aria-label'?: string;
  'aria-labelledby'?: string;
  value: string;
  onValueChange: (value: string) => void;
  items?: readonly MarkdownEditorToolbarItem[];
  linkLabels?: MarkdownEditorLinkLabels;
  placeholder?: string;
  /** Font of text and placeholder. Inherited when omitted; never part of the Markdown value. */
  defaultFontFamily?: string;
  /** Font size of text and placeholder in fontSizeUnit. Inherited when omitted. */
  defaultFontSize?: number;
  /** Unit of defaultFontSize. */
  fontSizeUnit?: FontSizeUnit;
  readOnly?: boolean;
  disabled?: boolean;
}
