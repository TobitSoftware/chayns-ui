import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { createRef } from 'react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import HtmlEmailEditor, {
  htmlEmailEditorDefaultFontSizes,
  htmlEmailEditorDefaultFontSizesPx,
} from '../src/components/html-email-editor/HtmlEmailEditor.js';
import { FontSizeUnits } from '../src/components/html-email-editor/HtmlEmailEditor.types.js';
import type { HtmlEmailEditorRef } from '../src/components/html-email-editor/HtmlEmailEditor.types.js';
import {
  isSafeImageSrc,
  isUnsafeHref,
  toEmailHtml,
} from '../src/components/html-email-editor/utils/email-html.js';

beforeAll(() => {
  // jsdom has no layout; ProseMirror measures ranges when scrolling the selection into view.
  if (!('getClientRects' in Range.prototype))
    Object.defineProperty(Range.prototype, 'getClientRects', {
      value: () => Object.assign([], { item: () => null }) as unknown as DOMRectList,
    });
  if (!('getBoundingClientRect' in Range.prototype))
    Object.defineProperty(Range.prototype, 'getBoundingClientRect', {
      value: () => new DOMRect(),
    });
});

function pickOption(trigger: HTMLElement, name: string) {
  fireEvent.click(trigger);
  fireEvent.click(screen.getByRole('option', { name }));
}

interface TestEditor {
  readonly state: {
    readonly doc: {
      readonly content: { readonly size: number };
      textBetween(from: number, to: number, separator: string): string;
    };
    readonly selection: { readonly from: number; readonly to: number };
  };
  readonly commands: {
    insertContentAt(position: number, content: string): boolean;
    selectAll(): boolean;
    setContent(content: string): boolean;
    setTextSelection(position: number): boolean;
  };
}

function getEditor() {
  const element = screen.getByRole('textbox', { name: 'E-Mail' }) as unknown as {
    editor?: TestEditor;
  };
  if (!element.editor) throw new Error('Editor instance missing');
  return element.editor;
}

function renderEditor(props: Partial<Parameters<typeof HtmlEmailEditor>[0]> = {}) {
  const ref = createRef<HtmlEmailEditorRef>();
  const onValueChange = vi.fn();
  render(
    <HtmlEmailEditor
      ref={ref}
      aria-label="E-Mail"
      value=""
      onValueChange={onValueChange}
      {...props}
    />,
  );
  return { ref, onValueChange };
}

describe('HtmlEmailEditor', () => {
  it('requires an accessible name', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(<HtmlEmailEditor value="" onValueChange={() => undefined} />)).toThrow(
      'HtmlEmailEditor requires aria-label or aria-labelledby.',
    );
    vi.restoreAllMocks();
  });

  it('exposes a named multiline textbox and a labelled toolbar', () => {
    renderEditor();
    const textbox = screen.getByRole('textbox', { name: 'E-Mail' });
    expect(textbox).toHaveAttribute('aria-multiline', 'true');
    expect(textbox).toHaveAttribute('spellcheck', 'true');
    expect(screen.getByRole('toolbar', { name: 'Formatierung' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Schriftart' })).toHaveTextContent('Segoe UI');
    expect(screen.getByRole('button', { name: 'Schriftgröße' })).toHaveTextContent('11pt');
    expect(screen.getByRole('button', { name: 'Absatzformat' })).toHaveTextContent('Normal');
  });

  it('shows optional actions only when their callbacks are provided', () => {
    renderEditor();
    expect(screen.queryByRole('button', { name: 'KI' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Hintergrundfarbe' })).not.toBeInTheDocument();
  });

  it('calls the AI callback', () => {
    const onAiClick = vi.fn();
    renderEditor({ onAiClick });
    fireEvent.click(screen.getByRole('button', { name: 'KI' }));
    expect(onAiClick).toHaveBeenCalledTimes(1);
  });

  it('keeps the HTML value controlled and parses formatting', () => {
    const { ref } = renderEditor({
      value:
        '<p style="text-align: center"><strong>Fett</strong> <span style="font-family: Georgia; font-size: 14pt; color: #ff0000">Text</span></p>',
    });
    const html = ref.current?.getHTML() ?? '';
    expect(html).toContain('<strong>Fett</strong>');
    expect(html).toContain('text-align: center');
    expect(html).toContain('font-family: Georgia');
    expect(html).toContain('font-size: 14pt');
  });

  it('removes unsafe markup from the value', () => {
    const { ref } = renderEditor({
      value:
        '<p onclick="alert(1)">Hallo<script>alert(1)</script><a href="javascript:alert(1)">x</a><img src="javascript:alert(1)"></p>',
    });
    const html = ref.current?.getHTML() ?? '';
    expect(html).not.toContain('script');
    expect(html).not.toContain('onclick');
    expect(html).not.toContain('javascript:');
    expect(html).not.toContain('<img');
  });

  it('toggles spell checking', () => {
    renderEditor();
    const toggle = screen.getByRole('button', { name: 'Rechtschreibprüfung' });
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('textbox', { name: 'E-Mail' })).toHaveAttribute('spellcheck', 'false');
  });

  it('applies bold through the toolbar and reports the new value', async () => {
    const { ref, onValueChange } = renderEditor({ value: '<p>Hallo</p>' });
    ref.current?.focus();
    fireEvent.click(screen.getByRole('button', { name: 'Fett' }));
    fireEvent.input(screen.getByRole('textbox', { name: 'E-Mail' }), {
      inputType: 'insertText',
      data: 'X',
    });
    await waitFor(() => expect(onValueChange).toHaveBeenCalled());
  });

  it('disables all editing actions when disabled', () => {
    renderEditor({ disabled: true, onAiClick: () => undefined });
    for (const name of ['KI', 'Fett', 'Einfügen', 'Rechtschreibprüfung', 'Rückgängig'])
      expect(screen.getByRole('button', { name })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Schriftart' })).toBeDisabled();
  });

  it('opens the insert menu with the configured entries', () => {
    renderEditor({ onInsertImage: () => Promise.resolve(null), onAttachmentClick: vi.fn() });
    fireEvent.click(screen.getByRole('button', { name: 'Einfügen' }));
    const items = screen.getAllByRole('menuitem').map((item) => item.textContent);
    expect(items).toEqual(['Link', 'Bild', 'Tabelle', 'Trennlinie', 'Zitat', 'Anhang']);
  });

  it('inserts a table from the insert menu', () => {
    const { ref } = renderEditor({ value: '<p>Hallo</p>' });
    ref.current?.focus();
    fireEvent.click(screen.getByRole('button', { name: 'Einfügen' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Tabelle' }));
    const html = ref.current?.getHTML() ?? '';
    expect(html.match(/<tr>/g)).toHaveLength(3);
    expect(html.match(/<th/g)).toHaveLength(3);
  });

  it('keeps region markers in the value and removes them from email HTML', () => {
    const { ref } = renderEditor({
      restrictToEditableRegions: true,
      value: '<p>Fest</p><div data-editable-region="a"><p>Frei</p></div>',
    });
    expect(ref.current?.getHTML()).toContain('data-editable-region="a"');
    expect(ref.current?.getEmailHTML()).not.toContain('data-editable-region');
  });

  it('disables formatting while the selection is outside editable regions', () => {
    const { ref } = renderEditor({
      restrictToEditableRegions: true,
      value: '<p>Fest</p><div data-editable-region="a"><p>Frei</p></div>',
    });
    ref.current?.focus();
    expect(screen.getByRole('button', { name: 'Fett' })).toBeDisabled();
  });

  it('rejects edits outside editable regions and accepts edits inside', () => {
    const { ref } = renderEditor({
      restrictToEditableRegions: true,
      value: '<p>Fest</p><div data-editable-region="a"><p>Frei</p></div>',
    });
    const editor = getEditor();
    act(() => {
      editor.commands.insertContentAt(1, 'X');
    });
    expect(ref.current?.getHTML()).toContain('<p>Fest</p>');
    const inside = editor.state.doc.content.size - 2;
    act(() => {
      editor.commands.insertContentAt(inside, 'Y');
    });
    expect(ref.current?.getHTML()).toContain('FreiY');
  });

  it('applies a new controlled value in restricted mode', () => {
    const { rerender } = render(
      <HtmlEmailEditor
        aria-label="E-Mail"
        restrictToEditableRegions
        value='<p>Alt</p><div data-editable-region="a"><p>Frei</p></div>'
        onValueChange={() => undefined}
      />,
    );
    rerender(
      <HtmlEmailEditor
        aria-label="E-Mail"
        restrictToEditableRegions
        value='<p>Neu</p><div data-editable-region="a"><p>Frei</p></div>'
        onValueChange={() => undefined}
      />,
    );
    expect(screen.getByRole('textbox', { name: 'E-Mail' }).textContent).toContain('Neu');
  });

  it('creates a link through the insert menu link form', () => {
    const { ref } = renderEditor({ value: '<p>Hallo</p>' });
    ref.current?.focus();
    fireEvent.click(screen.getByRole('button', { name: 'Einfügen' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Link' }));
    fireEvent.change(screen.getByRole('textbox', { name: 'Text' }), {
      target: { value: 'Seite' },
    });
    const url = screen.getByRole('textbox', { name: 'URL' });
    fireEvent.change(url, { target: { value: 'javascript:alert(1)' } });
    expect(screen.getByRole('button', { name: 'Speichern' })).toBeDisabled();
    fireEvent.change(url, { target: { value: 'https://example.com' } });
    fireEvent.click(screen.getByRole('button', { name: 'Speichern' }));
    expect(ref.current?.getHTML()).toContain('href="https://example.com"');
    expect(ref.current?.getHTML()).toContain('>Seite</a>');
  });

  it('inserts an image returned by the consumer callback', async () => {
    const { ref } = renderEditor({
      value: '<p>Hallo</p>',
      onInsertImage: () => Promise.resolve({ src: 'https://example.com/a.png', alt: 'A' }),
    });
    ref.current?.focus();
    fireEvent.click(screen.getByRole('button', { name: 'Einfügen' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Bild' }));
    await waitFor(() =>
      expect(ref.current?.getHTML()).toContain('<img src="https://example.com/a.png" alt="A"'),
    );
  });

  it('changes block format, text color and list indentation', () => {
    const { ref } = renderEditor({ value: '<p>Hallo</p>' });
    const editor = getEditor();
    act(() => {
      editor.commands.selectAll();
    });
    pickOption(screen.getByRole('button', { name: 'Absatzformat' }), 'Überschrift 2');
    expect(ref.current?.getHTML()).toContain('<h2>Hallo</h2>');
    act(() => {
      editor.commands.selectAll();
    });
    fireEvent.change(document.querySelector('input[type="color"]')!, {
      target: { value: '#ff0000' },
    });
    expect(ref.current?.getHTML()).toMatch(/color: (?:#ff0000|rgb\(255, 0, 0\))/);
    act(() => {
      editor.commands.setContent('<ul><li><p>A</p></li><li><p>B</p></li></ul>');
      editor.commands.setTextSelection(9);
    });
    fireEvent.click(screen.getByRole('button', { name: 'Einzug vergrößern' }));
    expect(ref.current?.getHTML()).toMatch(/<li><p>A<\/p><ul><li><p>B<\/p><\/li><\/ul><\/li>/);
  });

  it('returns email-ready region contents keyed by ID', () => {
    const { ref } = renderEditor({
      restrictToEditableRegions: true,
      value:
        '<p>Fest</p><div data-editable-region="intro"><p><strong>Hallo</strong></p></div><div data-editable-region="sign"><table><tbody><tr><td><p>x</p></td></tr></tbody></table></div>',
    });
    const contents = ref.current?.getRegionContents() ?? {};
    expect(Object.keys(contents)).toEqual(['intro', 'sign']);
    expect(contents.intro).toBe('<p><strong>Hallo</strong></p>');
    expect(contents.sign).toContain('border: 1px solid');
    expect(JSON.stringify(contents)).not.toContain('Fest');
  });

  it('limits select all to the current region in restricted mode', () => {
    renderEditor({
      restrictToEditableRegions: true,
      value: '<p>Fest</p><div data-editable-region="a"><p>Frei</p><p>Mehr</p></div>',
    });
    const editor = getEditor();
    act(() => {
      editor.commands.setTextSelection(10);
    });
    fireEvent.keyDown(screen.getByRole('textbox', { name: 'E-Mail' }), {
      key: 'a',
      ctrlKey: true,
    });
    const { from, to } = editor.state.selection;
    expect(editor.state.doc.textBetween(from, to, '|')).toBe('Frei|Mehr');
  });

  it('builds send-ready email HTML with inline defaults', () => {
    const { ref } = renderEditor({
      value: '<p>Hallo</p>',
      backgroundColor: '#eeeeee',
      onBackgroundColorChange: () => undefined,
    });
    const html = ref.current?.getEmailHTML() ?? '';
    expect(html.startsWith('<div style=')).toBe(true);
    expect(html).toContain('Segoe UI');
    expect(html).toContain('font-size: 11pt');
    expect(html).toContain('background-color');
    expect(html).toContain('<p>Hallo</p>');
  });
});

describe('HtmlEmailEditor font size unit', () => {
  const sizeSelect = () => screen.getByRole('button', { name: 'Schriftgröße' });
  const optionLabels = () => {
    fireEvent.click(sizeSelect());
    const labels = screen.getAllByRole('option').map((option) => option.textContent);
    fireEvent.click(sizeSelect());
    return labels;
  };
  const canvas = () => document.querySelector<HTMLElement>('.chayns-html-email-editor__content')!;
  const selectAll = () => {
    act(() => {
      getEditor().commands.selectAll();
    });
  };

  it('keeps pt as the default unit', () => {
    const { ref } = renderEditor({ value: '<p>Hallo</p>' });
    expect(optionLabels()).toEqual(htmlEmailEditorDefaultFontSizes.map((size) => `${size}pt`));
    expect(canvas().style.fontSize).toBe('11pt');
    selectAll();
    pickOption(sizeSelect(), '14pt');
    expect(ref.current?.getHTML()).toContain('font-size: 14pt');
  });

  it('uses px for canvas, toolbar, new sizes and email HTML', () => {
    const { ref } = renderEditor({
      value: '<p>Hallo</p>',
      defaultFontFamily: 'Roboto',
      defaultFontSize: 15,
      fontSizeUnit: FontSizeUnits.Px,
    });
    expect(canvas()).toHaveStyle({ fontFamily: 'Roboto', fontSize: '15px' });
    expect(screen.getByRole('button', { name: 'Schriftart' })).toHaveTextContent('Roboto');
    expect(sizeSelect()).toHaveTextContent('15px');
    expect(ref.current?.getEmailHTML()).toContain('font-size: 15px');
    selectAll();
    pickOption(sizeSelect(), '20px');
    expect(ref.current?.getHTML()).toContain('font-size: 20px');
    expect(sizeSelect()).toHaveTextContent('20px');
  });

  it('does not write the default size when it is picked again', () => {
    const { ref } = renderEditor({ value: '<p>Hallo</p>' });
    selectAll();
    pickOption(sizeSelect(), '11pt');
    expect(ref.current?.getHTML()).toBe('<p>Hallo</p>');
  });

  it('falls back to the px default list and size', () => {
    renderEditor({ fontSizeUnit: 'px' });
    expect(optionLabels()).toEqual(htmlEmailEditorDefaultFontSizesPx.map((size) => `${size}px`));
    expect(sizeSelect()).toHaveTextContent('15px');
  });

  it.each([
    ['pt', '15px', '11.25pt'],
    ['px', '12pt', '16px'],
    ['px', '11pt', '14.67px'],
    ['px', '13.5px', '13.5px'],
  ] as const)('shows in %s the existing size %s as %s', (fontSizeUnit, existing, shown) => {
    const value = `<p><span style="font-size: ${existing};">Hallo</span></p>`;
    const { ref, onValueChange } = renderEditor({ value, fontSizeUnit });
    onValueChange.mockClear(); // Tiptap reports the unchanged value once on mount.
    selectAll();
    expect(sizeSelect()).toHaveTextContent(shown);
    expect(ref.current?.getHTML()).toBe(value);
    expect(ref.current?.getEmailHTML()).toContain(`font-size: ${existing}`);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('applies later prop changes without recreating the editor', () => {
    const ref = createRef<HtmlEmailEditorRef>();
    const props = {
      ref,
      'aria-label': 'E-Mail',
      value: '<p>Hallo <span style="font-family: Georgia; font-size: 24px;">Welt</span></p>',
      onValueChange: vi.fn(),
    };
    const { rerender } = render(<HtmlEmailEditor {...props} />);
    const editor = getEditor();
    props.onValueChange.mockClear(); // Tiptap reports the unchanged value once on mount.
    rerender(
      <HtmlEmailEditor
        {...props}
        defaultFontFamily="Roboto"
        defaultFontSize={15}
        fontSizeUnit="px"
      />,
    );
    expect(getEditor()).toBe(editor);
    expect(canvas()).toHaveStyle({ fontFamily: 'Roboto', fontSize: '15px' });
    expect(sizeSelect()).toHaveTextContent('15px');
    expect(ref.current?.getEmailHTML()).toContain('font-family: Roboto; font-size: 15px');
    expect(ref.current?.getHTML()).toBe(props.value);
    expect(props.onValueChange).not.toHaveBeenCalled();
  });
});

describe('email HTML utilities', () => {
  it('validates link and image URLs', () => {
    expect(isUnsafeHref('java\nscript:alert(1)')).toBe(true);
    expect(isUnsafeHref('mailto:a@b.de')).toBe(false);
    expect(isSafeImageSrc('https://example.com/a.png')).toBe(true);
    expect(isSafeImageSrc('cid:logo')).toBe(true);
    expect(isSafeImageSrc('data:image/png;base64,AAAA')).toBe(true);
    expect(isSafeImageSrc('data:image/svg+xml;base64,AAAA')).toBe(false);
    expect(isSafeImageSrc('javascript:alert(1)')).toBe(false);
  });

  it('inlines table borders for email clients', () => {
    const html = toEmailHtml('<table><tbody><tr><td><p>a</p></td></tr></tbody></table>', {
      fontFamily: 'Arial',
      fontSize: 11,
      fontSizeUnit: 'pt',
    });
    expect(html).toContain('border-collapse: collapse');
    expect(html).toContain('border: 1px solid');
  });
});
