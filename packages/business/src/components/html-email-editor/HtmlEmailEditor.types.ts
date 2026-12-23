import type * as React from 'react';

/** Named configuration values; the literal prop values remain supported. */
export enum FontSizeUnits {
  Pt = 'pt',
  Px = 'px',
}
export type FontSizeUnit = 'pt' | 'px';

export interface HtmlEmailEditorImage {
  readonly src: string;
  readonly alt: string;
}

export interface HtmlEmailEditorLabels {
  readonly toolbar: string;
  readonly ai: string;
  readonly fontFamily: string;
  readonly blockFormat: string;
  readonly paragraph: string;
  readonly heading1: string;
  readonly heading2: string;
  readonly heading3: string;
  readonly fontSize: string;
  readonly bold: string;
  readonly italic: string;
  readonly underline: string;
  readonly strike: string;
  readonly textColor: string;
  readonly highlightColor: string;
  readonly superscript: string;
  readonly subscript: string;
  readonly clearFormatting: string;
  readonly alignLeft: string;
  readonly alignCenter: string;
  readonly alignRight: string;
  readonly alignJustify: string;
  readonly orderedList: string;
  readonly bulletList: string;
  readonly indent: string;
  readonly outdent: string;
  readonly insert: string;
  readonly link: string;
  readonly image: string;
  readonly table: string;
  readonly horizontalRule: string;
  readonly blockquote: string;
  readonly attachment: string;
  readonly spellCheck: string;
  readonly backgroundColor: string;
  readonly undo: string;
  readonly redo: string;
  readonly linkText: string;
  readonly linkUrl: string;
  readonly cancel: string;
  readonly save: string;
  readonly removeLink: string;
  readonly invalidUrl: string;
}

export interface HtmlEmailEditorRef {
  /** Returns the editor content HTML, identical to the controlled value. */
  getHTML(): string;
  /** Returns a send-ready HTML fragment with inline default font, size and background. */
  getEmailHTML(): string;
  /**
   * Returns the email-ready HTML of every editable region keyed by its data-editable-region ID,
   * for server-side assembly from a trusted template. Region IDs must be unique.
   */
  getRegionContents(): Record<string, string>;
  focus(): void;
}

export interface HtmlEmailEditorProps extends Omit<
  React.ComponentPropsWithoutRef<'div'>,
  'children' | 'onChange' | 'role' | 'aria-label' | 'aria-labelledby' | 'spellCheck'
> {
  'aria-label'?: string;
  'aria-labelledby'?: string;
  /** Controlled HTML content. Unsupported markup is removed when parsed. */
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  readOnly?: boolean;
  disabled?: boolean;
  labels?: Partial<HtmlEmailEditorLabels>;
  fontFamilies?: readonly string[];
  defaultFontFamily?: string;
  /** Selectable font sizes in fontSizeUnit. The default list depends on the unit. */
  fontSizes?: readonly number[];
  /** Default font size in fontSizeUnit. Defaults to 11 for pt and 15 for px. */
  defaultFontSize?: number;
  /** Unit of fontSizes, defaultFontSize, newly set sizes and the email HTML. */
  fontSizeUnit?: FontSizeUnit;
  /** Email background color; the toolbar control is shown when onBackgroundColorChange is set. */
  backgroundColor?: string | undefined;
  onBackgroundColorChange?: (color: string) => void;
  /** Shows the AI action when set. */
  onAiClick?: () => void;
  /** Shows the image insert action when set. Resolve null to cancel. */
  onInsertImage?: () => Promise<HtmlEmailEditorImage | null>;
  /** Shows the attachment insert action when set. */
  onAttachmentClick?: () => void;
  /** Initial browser spell check state; toggled by the toolbar. */
  defaultSpellCheck?: boolean;
  /** Locks all content outside elements marked with data-editable-region. */
  restrictToEditableRegions?: boolean;
}
