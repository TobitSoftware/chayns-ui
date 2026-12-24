import { ComboBox, Icon } from '@chayns-ui/core';
import { EditorContent, useEditor } from '@tiptap/react';
import Image from '@tiptap/extension-image';
import type { Editor } from '@tiptap/core';
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
} from 'react';
import InsertMenu from './InsertMenu.js';
import {
  EditableRegion,
  externalContentMeta,
  getEditableRegionContents,
  hasEditableRegion,
  isInsideEditableRegion,
} from './extensions/EditableRegion.js';
import { EmailContainer } from './extensions/EmailContainer.js';
import { emailFormatting, EmailStarterKit } from './extensions/EmailStyles.js';
import { emailTable } from './extensions/EmailTable.js';
import { Indent } from './extensions/Indent.js';
import type {
  FontSizeUnit,
  HtmlEmailEditorLabels,
  HtmlEmailEditorProps,
  HtmlEmailEditorRef,
} from './HtmlEmailEditor.types.js';
import { isSafeImageSrc, isUnsafeHref, toEmailFragment, toEmailHtml } from './utils/email-html.js';
import { omitStyleProperties } from './utils/email-style.js';
import { inheritedStyle } from './utils/selection-style.js';

type IconName = Parameters<typeof Icon>[0]['icon'];

export const htmlEmailEditorDefaultLabels: HtmlEmailEditorLabels = {
  toolbar: 'Formatierung',
  ai: 'KI',
  fontFamily: 'Schriftart',
  blockFormat: 'Absatzformat',
  paragraph: 'Normal',
  heading1: 'Überschrift 1',
  heading2: 'Überschrift 2',
  heading3: 'Überschrift 3',
  fontSize: 'Schriftgröße',
  bold: 'Fett',
  italic: 'Kursiv',
  underline: 'Unterstrichen',
  strike: 'Durchgestrichen',
  textColor: 'Schriftfarbe',
  highlightColor: 'Hervorhebungsfarbe',
  superscript: 'Hochgestellt',
  subscript: 'Tiefgestellt',
  clearFormatting: 'Formatierung entfernen',
  alignLeft: 'Linksbündig',
  alignCenter: 'Zentriert',
  alignRight: 'Rechtsbündig',
  alignJustify: 'Blocksatz',
  orderedList: 'Nummerierte Liste',
  bulletList: 'Aufzählung',
  indent: 'Einzug vergrößern',
  outdent: 'Einzug verkleinern',
  insert: 'Einfügen',
  link: 'Link',
  image: 'Bild',
  table: 'Tabelle',
  horizontalRule: 'Trennlinie',
  blockquote: 'Zitat',
  attachment: 'Anhang',
  spellCheck: 'Rechtschreibprüfung',
  backgroundColor: 'Hintergrundfarbe',
  undo: 'Rückgängig',
  redo: 'Wiederholen',
  linkText: 'Text',
  linkUrl: 'URL',
  cancel: 'Abbrechen',
  save: 'Speichern',
  removeLink: 'Link entfernen',
  invalidUrl: 'Bitte eine gültige URL eingeben.',
};

export const htmlEmailEditorDefaultFontFamilies: readonly string[] = [
  'Arial',
  'Calibri',
  'Courier New',
  'Georgia',
  'Segoe UI',
  'Tahoma',
  'Times New Roman',
  'Trebuchet MS',
  'Verdana',
];

export const htmlEmailEditorDefaultFontSizes: readonly number[] = [
  8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 36,
];

export const htmlEmailEditorDefaultFontSizesPx: readonly number[] = [
  10, 11, 12, 13, 14, 15, 16, 18, 20, 24, 28, 32, 36, 48,
];

const fontSizeDefaults = {
  pt: { sizes: htmlEmailEditorDefaultFontSizes, size: 11 },
  px: { sizes: htmlEmailEditorDefaultFontSizesPx, size: 15 },
} as const;

const ptPerPx = 0.75;

type BlockFormat = 'paragraph' | 'h1' | 'h2' | 'h3';

interface ToolbarButtonProps {
  icon: IconName;
  label: string;
  active?: boolean;
  disabled: boolean;
  onClick: () => void;
}

function ToolbarButton({ icon, label, active, disabled, onClick }: ToolbarButtonProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      aria-label={label}
      aria-pressed={active}
      className="chayns-html-email-editor__button"
      disabled={disabled}
      onClick={onClick}
      onMouseDown={(event) => event.preventDefault()}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title={label}
      type="button"
    >
      <Icon
        icon={icon}
        active={!disabled && (!!active || hovered)}
        className="chayns-html-email-editor__icon"
      />
    </button>
  );
}

ToolbarButton.displayName = 'ToolbarButton';

interface ColorButtonProps {
  icon: IconName;
  label: string;
  value: string;
  disabled: boolean;
  onChange: (color: string) => void;
}

function ColorButton({ icon, label, value, disabled, onChange }: ColorButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <>
      <ToolbarButton
        icon={icon}
        label={label}
        disabled={disabled}
        onClick={() => {
          const input = inputRef.current;
          if (!input) return;
          if (typeof input.showPicker === 'function') input.showPicker();
          else input.click();
        }}
      />
      <input
        aria-hidden="true"
        className="chayns-html-email-editor__color-input"
        disabled={disabled}
        onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.currentTarget.value)}
        ref={inputRef}
        tabIndex={-1}
        type="color"
        value={value}
      />
    </>
  );
}

ColorButton.displayName = 'ColorButton';

interface ToolbarSelectProps {
  label: string;
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
  options: readonly { value: string; label: string }[];
  className: string;
  /** The shown value is only a fallback, so picking it is a real change. */
  isFallback?: boolean;
}

function ToolbarSelect({
  label,
  value,
  disabled,
  onChange,
  options,
  className,
  isFallback = false,
}: ToolbarSelectProps) {
  return (
    <ComboBox
      aria-label={label}
      className={`chayns-html-email-editor__select ${className}`}
      disabled={disabled}
      onValueChange={(next) => {
        // Picking the shown value again must not turn a default into explicit formatting.
        if (next !== value || isFallback) onChange(next);
      }}
      title={label}
      value={value}
    >
      {options.map((option) => (
        <ComboBox.Option
          className="chayns-html-email-editor__select-option"
          key={option.value}
          value={option.value}
        >
          {option.label}
        </ComboBox.Option>
      ))}
    </ComboBox>
  );
}

ToolbarSelect.displayName = 'ToolbarSelect';

function Separator() {
  return <span aria-hidden="true" className="chayns-html-email-editor__separator" />;
}

Separator.displayName = 'Separator';

function currentBlockFormat(editor: Editor): BlockFormat {
  for (const level of [1, 2, 3] as const)
    if (editor.isActive('heading', { level })) return `h${level}`;
  return 'paragraph';
}

function isEmptyDocument(editor: Editor) {
  const { doc } = editor.state;
  const first = doc.firstChild;
  return doc.childCount === 1 && first?.type.name === 'paragraph' && first.content.size === 0;
}

/** Reads a pt or px size in the requested unit; converted sizes are rounded to two decimals. */
function parseFontSize(value: string | undefined, unit: FontSizeUnit) {
  const match = /^(\d+(?:\.\d+)?)(pt|px)$/i.exec(value?.trim() ?? '');
  if (!match) return undefined;
  const size = Number(match[1]);
  if (match[2]?.toLowerCase() === unit) return size;
  return Math.round((unit === 'pt' ? size * ptPerPx : size / ptPerPx) * 100) / 100;
}

function textStyleAttribute(editor: Editor, name: 'color' | 'fontFamily' | 'fontSize') {
  const value = (editor.getAttributes('textStyle') as Record<string, unknown>)[name];
  return typeof value === 'string' && value ? value : undefined;
}

/** Shows a single quoted family like the unquoted entries of the font list. */
function displayFontFamily(value: string | undefined) {
  return value?.replace(/^(["'])([^"',]*)\1$/, '$2');
}

function toHexColor(value: string | undefined, fallback: string) {
  const rgb = /^rgb\((\d+), (\d+), (\d+)\)$/.exec(value ?? '');
  if (rgb)
    return `#${rgb
      .slice(1)
      .map((channel) => Number(channel).toString(16).padStart(2, '0'))
      .join('')}`;
  return value && /^#[0-9a-f]{6}$/i.test(value) ? value : fallback;
}

const HtmlEmailEditor = forwardRef<HtmlEmailEditorRef, HtmlEmailEditorProps>(
  function HtmlEmailEditor(
    {
      value,
      onValueChange,
      placeholder,
      readOnly = false,
      disabled = false,
      labels: labelOverrides,
      fontFamilies = htmlEmailEditorDefaultFontFamilies,
      defaultFontFamily = 'Segoe UI',
      fontSizeUnit = 'pt',
      fontSizes = fontSizeDefaults[fontSizeUnit].sizes,
      defaultFontSize = fontSizeDefaults[fontSizeUnit].size,
      backgroundColor,
      onBackgroundColorChange,
      onAiClick,
      onInsertImage,
      onAttachmentClick,
      defaultSpellCheck = true,
      restrictToEditableRegions = false,
      className,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      ...nativeProps
    },
    ref,
  ) {
    const labels = { ...htmlEmailEditorDefaultLabels, ...labelOverrides };
    const valueRef = useRef(value);
    const onValueChangeRef = useRef(onValueChange);
    const [spellCheck, setSpellCheck] = useState(defaultSpellCheck);

    useEffect(() => {
      onValueChangeRef.current = onValueChange;
    }, [onValueChange]);

    const editor = useEditor(
      {
        extensions: [
          EmailStarterKit.configure({
            heading: { levels: [1, 2, 3] },
            link: {
              openOnClick: false,
              isAllowedUri: (url, context) => context.defaultValidate(url) && !isUnsafeHref(url),
            },
          }),
          ...emailFormatting,
          Indent,
          ...emailTable,
          EmailContainer,
          Image.extend({
            parseHTML() {
              return [
                {
                  tag: 'img[src]',
                  getAttrs: (element) =>
                    isSafeImageSrc(element.getAttribute('src') ?? '') ? null : false,
                },
              ];
            },
            // Inline images keep their links and the alignment of their paragraph.
          }).configure({ inline: true }),
          EditableRegion.configure({ locked: restrictToEditableRegions }),
        ],
        content: value,
        editable: !readOnly && !disabled,
        shouldRerenderOnTransaction: true,
        onUpdate: ({ editor: currentEditor }) => {
          const html = currentEditor.getHTML();
          valueRef.current = html;
          onValueChangeRef.current(html);
        },
      },
      [restrictToEditableRegions],
    );

    useEffect(() => {
      if (!editor || value === valueRef.current) return;
      valueRef.current = value;
      editor
        .chain()
        .command(({ tr }) => {
          tr.setMeta(externalContentMeta, true);
          return true;
        })
        .setContent(value, { emitUpdate: false })
        .run();
    }, [editor, value]);

    useEffect(() => {
      editor?.setEditable(!readOnly && !disabled);
    }, [editor, readOnly, disabled]);

    useEffect(() => {
      if (!editor) return;
      editor.setOptions({
        editorProps: {
          attributes: {
            ...(ariaLabel ? { 'aria-label': ariaLabel } : {}),
            ...(ariaLabelledBy ? { 'aria-labelledby': ariaLabelledBy } : {}),
            'aria-multiline': 'true',
            ...(placeholder ? { 'aria-placeholder': placeholder } : {}),
            role: 'textbox',
            spellcheck: spellCheck ? 'true' : 'false',
          },
        },
      });
    }, [editor, ariaLabel, ariaLabelledBy, placeholder, spellCheck]);

    useImperativeHandle(
      ref,
      () => ({
        getHTML: () => editor?.getHTML() ?? '',
        getEmailHTML: () =>
          toEmailHtml(editor?.getHTML() ?? '', {
            fontFamily: defaultFontFamily,
            fontSize: defaultFontSize,
            fontSizeUnit,
            ...(backgroundColor ? { backgroundColor } : {}),
          }),
        getRegionContents: () =>
          Object.fromEntries(
            Object.entries(editor ? getEditableRegionContents(editor.state.doc) : {}).map(
              ([id, html]) => [id, toEmailFragment(html)],
            ),
          ),
        focus: () => {
          editor?.commands.focus();
        },
      }),
      [editor, defaultFontFamily, defaultFontSize, fontSizeUnit, backgroundColor],
    );

    if (!ariaLabel && !ariaLabelledBy)
      throw new Error('HtmlEmailEditor requires aria-label or aria-labelledby.');
    if (!editor) return null;

    const { from, to } = editor.state.selection;
    const locked =
      restrictToEditableRegions &&
      hasEditableRegion(editor.state.doc) &&
      !isInsideEditableRegion(editor.state.doc, from, to);
    const actionsDisabled = disabled || readOnly || locked;
    const chain = () => editor.chain().focus();

    const fontFamily =
      displayFontFamily(
        textStyleAttribute(editor, 'fontFamily') ?? inheritedStyle(editor, 'font-family'),
      ) ?? defaultFontFamily;
    const fontFamilyOptions = fontFamilies.includes(fontFamily)
      ? fontFamilies
      : [...fontFamilies, fontFamily];
    const explicitFontSize =
      textStyleAttribute(editor, 'fontSize') ?? inheritedStyle(editor, 'font-size');
    const parsedFontSize = parseFontSize(explicitFontSize, fontSizeUnit);
    const fontSize = parsedFontSize ?? defaultFontSize;
    const fontSizeOptions = fontSizes.includes(fontSize)
      ? fontSizes
      : [...fontSizes, fontSize].sort((a, b) => a - b);
    const inList = editor.isActive('listItem');
    const inheritedAlignment = inheritedStyle(editor, 'text-align');
    const alignments = [
      { value: 'left', icon: 'fa-align-left' as IconName, label: labels.alignLeft },
      { value: 'center', icon: 'fa-align-center' as IconName, label: labels.alignCenter },
      { value: 'right', icon: 'fa-align-right' as IconName, label: labels.alignRight },
      { value: 'justify', icon: 'fa-align-justify' as IconName, label: labels.alignJustify },
    ];
    const marks = [
      { name: 'bold', icon: 'fa-bold' as IconName, label: labels.bold },
      { name: 'italic', icon: 'fa-italic' as IconName, label: labels.italic },
      { name: 'underline', icon: 'fa-underline' as IconName, label: labels.underline },
      { name: 'strike', icon: 'fa-strikethrough' as IconName, label: labels.strike },
    ];

    return (
      <div
        {...nativeProps}
        className={['chayns-html-email-editor', className].filter(Boolean).join(' ')}
        data-disabled={disabled || undefined}
        data-readonly={readOnly || undefined}
        data-restricted={restrictToEditableRegions || undefined}
      >
        <div
          aria-label={labels.toolbar}
          className="chayns-html-email-editor__toolbar"
          role="toolbar"
        >
          {onAiClick ? (
            <ToolbarButton
              icon="fa-sparkles"
              label={labels.ai}
              disabled={disabled || readOnly}
              onClick={onAiClick}
            />
          ) : null}
          <ToolbarSelect
            className="chayns-html-email-editor__select--font"
            label={labels.fontFamily}
            value={fontFamily}
            disabled={actionsDisabled}
            onChange={(next) => chain().setFontFamily(next).run()}
            options={fontFamilyOptions.map((family) => ({ value: family, label: family }))}
          />
          <ToolbarSelect
            className="chayns-html-email-editor__select--format"
            label={labels.blockFormat}
            value={currentBlockFormat(editor)}
            disabled={actionsDisabled}
            onChange={(next) => {
              const formatted =
                next === 'paragraph'
                  ? chain().setParagraph()
                  : chain().setHeading({ level: Number(next.slice(1)) as 1 | 2 | 3 });
              // The new format brings its own size and weight.
              formatted
                .command(({ tr }) => {
                  tr.doc.nodesBetween(tr.selection.from, tr.selection.to, (node, position) => {
                    if (!['paragraph', 'heading'].includes(node.type.name)) return;
                    const style = omitStyleProperties(node.attrs.style, [
                      'font-size',
                      'font-weight',
                      'line-height',
                    ]);
                    if (style !== node.attrs.style) tr.setNodeAttribute(position, 'style', style);
                  });
                  return true;
                })
                .run();
            }}
            options={[
              { value: 'paragraph', label: labels.paragraph },
              { value: 'h1', label: labels.heading1 },
              { value: 'h2', label: labels.heading2 },
              { value: 'h3', label: labels.heading3 },
            ]}
          />
          {marks.map((mark) => (
            <ToolbarButton
              key={mark.name}
              icon={mark.icon}
              label={mark.label}
              active={editor.isActive(mark.name)}
              disabled={actionsDisabled}
              onClick={() => chain().toggleMark(mark.name).run()}
            />
          ))}
          <ToolbarSelect
            className="chayns-html-email-editor__select--size"
            label={labels.fontSize}
            value={String(fontSize)}
            isFallback={!!explicitFontSize && parsedFontSize === undefined}
            disabled={actionsDisabled}
            onChange={(next) => chain().setFontSize(`${next}${fontSizeUnit}`).run()}
            options={fontSizeOptions.map((size) => ({
              value: String(size),
              label: `${size}${fontSizeUnit}`,
            }))}
          />
          <ColorButton
            icon="fa-font"
            label={labels.textColor}
            value={toHexColor(
              textStyleAttribute(editor, 'color') ?? inheritedStyle(editor, 'color'),
              '#000000',
            )}
            disabled={actionsDisabled}
            onChange={(color) => chain().setColor(color).run()}
          />
          <ColorButton
            icon="fa-highlighter"
            label={labels.highlightColor}
            value={toHexColor(
              (editor.getAttributes('highlight') as { color?: string }).color,
              '#ffff00',
            )}
            disabled={actionsDisabled}
            onChange={(color) => chain().setHighlight({ color }).run()}
          />
          <ToolbarButton
            icon="fa-superscript"
            label={labels.superscript}
            active={editor.isActive('superscript')}
            disabled={actionsDisabled}
            onClick={() => chain().toggleSuperscript().run()}
          />
          <ToolbarButton
            icon="fa-subscript"
            label={labels.subscript}
            active={editor.isActive('subscript')}
            disabled={actionsDisabled}
            onClick={() => chain().toggleSubscript().run()}
          />
          <ToolbarButton
            icon="fa-text-slash"
            label={labels.clearFormatting}
            disabled={actionsDisabled}
            onClick={() => chain().unsetAllMarks().unsetTextAlign().run()}
          />
          <Separator />
          {alignments.map((alignment) => (
            <ToolbarButton
              key={alignment.value}
              icon={alignment.icon}
              label={alignment.label}
              active={
                editor.isActive({ textAlign: alignment.value }) ||
                (!alignments.some((other) => editor.isActive({ textAlign: other.value })) &&
                  alignment.value ===
                    (alignments.some((other) => other.value === inheritedAlignment)
                      ? inheritedAlignment
                      : 'left'))
              }
              disabled={actionsDisabled}
              onClick={() => chain().setTextAlign(alignment.value).run()}
            />
          ))}
          <Separator />
          <ToolbarButton
            icon="fa-list-ol"
            label={labels.orderedList}
            active={editor.isActive('orderedList')}
            disabled={actionsDisabled}
            onClick={() => chain().toggleOrderedList().run()}
          />
          <ToolbarButton
            icon="fa-list-ul"
            label={labels.bulletList}
            active={editor.isActive('bulletList')}
            disabled={actionsDisabled}
            onClick={() => chain().toggleBulletList().run()}
          />
          <ToolbarButton
            icon="fa-indent"
            label={labels.indent}
            disabled={actionsDisabled}
            onClick={() =>
              inList ? chain().sinkListItem('listItem').run() : chain().indent().run()
            }
          />
          <ToolbarButton
            icon="fa-outdent"
            label={labels.outdent}
            disabled={actionsDisabled}
            onClick={() =>
              inList ? chain().liftListItem('listItem').run() : chain().outdent().run()
            }
          />
          <Separator />
          <InsertMenu
            editor={editor}
            labels={labels}
            disabled={actionsDisabled}
            {...(onInsertImage ? { onInsertImage } : {})}
            {...(onAttachmentClick ? { onAttachmentClick } : {})}
          />
          <ToolbarButton
            icon="fa-spell-check"
            label={labels.spellCheck}
            active={spellCheck}
            disabled={disabled || readOnly}
            onClick={() => setSpellCheck((current) => !current)}
          />
          {onBackgroundColorChange ? (
            <ColorButton
              icon="fa-fill-drip"
              label={labels.backgroundColor}
              value={toHexColor(backgroundColor, '#ffffff')}
              disabled={disabled || readOnly}
              onChange={onBackgroundColorChange}
            />
          ) : null}
          <Separator />
          <ToolbarButton
            icon="fa-arrow-rotate-left"
            label={labels.undo}
            disabled={disabled || readOnly || !editor.can().undo()}
            onClick={() => chain().undo().run()}
          />
          <ToolbarButton
            icon="fa-arrow-rotate-right"
            label={labels.redo}
            disabled={disabled || readOnly || !editor.can().redo()}
            onClick={() => chain().redo().run()}
          />
        </div>
        <div
          className="chayns-html-email-editor__content"
          style={{
            fontFamily: defaultFontFamily,
            fontSize: `${defaultFontSize}${fontSizeUnit}`,
            ...(backgroundColor ? { backgroundColor } : {}),
          }}
        >
          {placeholder && isEmptyDocument(editor) ? (
            <span aria-hidden="true" className="chayns-html-email-editor__placeholder">
              {placeholder}
            </span>
          ) : null}
          <EditorContent editor={editor} />
        </div>
      </div>
    );
  },
);
HtmlEmailEditor.displayName = 'HtmlEmailEditor';
export default HtmlEmailEditor;
