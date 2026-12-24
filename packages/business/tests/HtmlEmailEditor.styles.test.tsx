import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import type { Editor } from '@tiptap/core';
import { createRef } from 'react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import HtmlEmailEditor from '../src/components/html-email-editor/HtmlEmailEditor.js';
import type { HtmlEmailEditorRef } from '../src/components/html-email-editor/HtmlEmailEditor.types.js';

beforeAll(() => {
  // jsdom has no layout; ProseMirror measures ranges when scrolling the selection into view.
  if (!('getClientRects' in Range.prototype))
    Object.defineProperty(Range.prototype, 'getClientRects', {
      value: () => Object.assign([], { item: () => null }) as unknown as DOMRectList,
    });
  if (!('getBoundingClientRect' in Range.prototype))
    Object.defineProperty(Range.prototype, 'getBoundingClientRect', { value: () => new DOMRect() });
});

function setup(value: string, props: Partial<Parameters<typeof HtmlEmailEditor>[0]> = {}) {
  cleanup();
  const ref = createRef<HtmlEmailEditorRef>();
  render(
    <HtmlEmailEditor
      ref={ref}
      aria-label="E-Mail"
      value={value}
      onValueChange={vi.fn()}
      {...props}
    />,
  );
  const { editor } = screen.getByRole('textbox', { name: 'E-Mail' }) as unknown as {
    editor: Editor;
  };
  return { editor, html: () => ref.current!.getHTML(), handle: ref.current! };
}

function parse(html: string) {
  const template = document.createElement('template');
  template.innerHTML = html;
  return template.content;
}

function styleOf(html: string, selector: string) {
  const element = parse(html).querySelector<HTMLElement>(selector);
  if (!element) throw new Error(`${selector} missing in ${html}`);
  return element.style;
}

function expectStable(value: string) {
  const first = setup(value).html();
  expect(setup(first).html()).toBe(first);
  return first;
}

function pickOption(trigger: string, name: string) {
  fireEvent.click(screen.getByRole('button', { name: trigger }));
  fireEvent.click(screen.getByRole('option', { name }));
}

function selectText(editor: Editor, text: string) {
  act(() => {
    editor.state.doc.descendants((node, position) => {
      const index = node.isText ? (node.text ?? '').indexOf(text) : -1;
      if (index >= 0)
        editor.commands.setTextSelection({
          from: position + index,
          to: position + index + text.length,
        });
    });
  });
}

const styleGroups: Record<string, string> = {
  sizes:
    'width: calc(100% - 20px); min-width: 10px; max-width: min(100%, 650px); height: 50px; margin: 0px auto; padding: 10px 20px; box-sizing: border-box',
  clamp: 'width: clamp(100px, 50%, 300px); padding-top: max(4px, 1em)',
  surfaces:
    'border: 1px solid red; border-radius: 8px 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.2); opacity: 0.9',
  gradient: 'background: linear-gradient(90deg, red, blue)',
  image: 'background: url("https://example.com/a.png") no-repeat rgb(255, 255, 255)',
  text: 'font-weight: 600; font-style: italic; line-height: 1.5; letter-spacing: 1px; text-transform: uppercase; text-decoration: underline; white-space: nowrap; word-break: break-word; overflow-wrap: anywhere; direction: rtl',
  font: 'font: bold 14px / 1.5 Georgia, serif',
  layout:
    'display: inline-block; float: left; vertical-align: middle; overflow: hidden; gap: 10px; flex: 1 1 200px',
  grid: 'display: grid; grid-template-columns: 1fr 1fr; justify-content: center',
  media: 'object-fit: cover; object-position: center; aspect-ratio: 16 / 9',
  modern: 'padding-inline: 10px; margin-block: 4px; background-color: oklch(0.6 0.1 200)',
};

const elements: Record<string, (style: string) => [html: string, selector: string]> = {
  p: (style) => [`<p style='${style}'>x</p>`, 'p'],
  h2: (style) => [`<h2 style='${style}'>x</h2>`, 'h2'],
  blockquote: (style) => [`<blockquote style='${style}'><p>x</p></blockquote>`, 'blockquote'],
  ul: (style) => [`<ul style='${style}'><li><p>x</p></li></ul>`, 'ul'],
  li: (style) => [`<ol><li style='${style}'><p>x</p></li></ol>`, 'li'],
  hr: (style) => [`<hr style='${style}'>`, 'hr'],
  img: (style) => [`<img src="https://example.com/a.png" style='${style}'>`, 'img'],
  a: (style) => [`<p><a href="https://example.com" style='${style}'>x</a></p>`, 'a'],
  div: (style) => [`<div style='${style}'><p>x</p></div>`, 'div'],
  region: (style) => [
    `<div data-editable-region="a" style='${style}'><p>x</p></div>`,
    '[data-editable-region="a"]',
  ],
  table: (style) => [
    `<table style='${style}'><tbody><tr><td><p>x</p></td></tr></tbody></table>`,
    'table',
  ],
  tr: (style) => [
    `<table><tbody><tr style='${style}'><td><p>x</p></td></tr></tbody></table>`,
    'tr',
  ],
  td: (style) => [
    `<table><tbody><tr><td style='${style}'><p>x</p></td></tr></tbody></table>`,
    'td',
  ],
};

describe('HtmlEmailEditor kept styles', () => {
  for (const [group, style] of Object.entries(styleGroups))
    it.each(Object.keys(elements))(`keeps ${group} styles on %s`, (name) => {
      const [value, selector] = elements[name]!(style);
      const expected = document.createElement('div').style;
      expected.cssText = style;
      const html = expectStable(value);
      const kept = styleOf(html, selector);
      for (const property of Array.from(expected))
        expect([property, kept.getPropertyValue(property)]).toEqual([
          property,
          expected.getPropertyValue(property),
        ]);
      expect(html).not.toContain('<strong>');
    });

  it('keeps text and box styles on spans', () => {
    const text = '<p><span style="color: red; letter-spacing: 1px; font-weight: 600;">x</span></p>';
    expect(expectStable(text)).toBe(text);
    const box =
      '<p><span style="display: inline-block; padding: 4px; color: white;">a <span style="font-size: 20px;">b</span> c</span></p>';
    expect(expectStable(box)).toBe(box);
  });

  it('keeps HTML attributes on their elements', () => {
    const html = expectStable(
      '<table width="600" height="10" bgcolor="#eeeeee" background="https://example.com/a.png" align="center" cellpadding="1" cellspacing="2" border="0" role="presentation" dir="rtl"><colgroup><col width="30%"><col style="width: 70%"></colgroup><tbody><tr bgcolor="#ffffff" valign="top"><td width="50%" height="20" align="center" valign="middle"><p>x</p></td><th align="right"><p>y</p></th></tr></tbody></table><hr width="50%" align="left"><img src="https://example.com/a.png" width="100" height="50" align="left" border="0"><p dir="rtl">x</p>',
    );
    const content = parse(html);
    const attributes = (selector: string) =>
      Object.fromEntries(
        Array.from(content.querySelector(selector)!.attributes).map(({ name, value }) => [
          name,
          value,
        ]),
      );
    expect(attributes('table')).toEqual({
      width: '600',
      height: '10',
      bgcolor: '#eeeeee',
      background: 'https://example.com/a.png',
      align: 'center',
      cellpadding: '1',
      cellspacing: '2',
      border: '0',
      role: 'presentation',
      dir: 'rtl',
    });
    expect(attributes('tr')).toEqual({ bgcolor: '#ffffff', valign: 'top' });
    expect(attributes('td')).toEqual({
      width: '50%',
      height: '20',
      align: 'center',
      valign: 'middle',
    });
    expect(attributes('col')).toEqual({ width: '30%' });
    expect(attributes('hr')).toEqual({ width: '50%', align: 'left' });
    expect(attributes('img')).toMatchObject({ width: '100', height: '50', align: 'left' });
    expect(attributes('p[dir]')).toEqual({ dir: 'rtl' });
  });

  it.each(['div', 'section', 'header', 'footer', 'main', 'article', 'center'])(
    'keeps nested %s containers',
    (tag) => {
      const value = `<${tag} style="max-width: 600px; margin: 0px auto;"><div style="display: flex;"><div style="flex: 1 1 0%;"><p>a</p></div><div style="flex: 1 1 0%;"><p>b</p></div></div></${tag}><p>c</p>`;
      expect(expectStable(value)).toBe(value);
    },
  );

  it('wraps loose text without adding margins', () => {
    expect(
      expectStable(
        '<div style="padding: 4px;">Text <b>fett</b><p>Absatz</p></div><table width="100"><tbody><tr><td>Zelle</td><td height="10"></td></tr></tbody></table><p>c</p>',
      ),
    ).toBe(
      '<div style="padding: 4px;"><p style="margin: 0px;">Text <strong>fett</strong></p><p>Absatz</p></div><table width="100"><tbody><tr><td><p style="margin: 0px;">Zelle</p></td><td height="10"><p style="margin: 0px;"></p></td></tr></tbody></table><p>c</p>',
    );
  });

  it('turns inline flex items into blocks', () => {
    expect(
      expectStable(
        '<div style="display: flex;"><span style="flex: 1 1 0%;">a</span></div><p>b</p>',
      ),
    ).toContain('<div style="flex: 1 1 0%;"><p style="margin: 0px;">a</p></div>');
  });
});

describe('HtmlEmailEditor toolbar and kept styles', () => {
  it('stores alignment and indent only once and lets the toolbar win', () => {
    const { editor, html } = setup(
      '<p style="text-align: center; margin: 1px 2px 3px 40px; color: red;">x</p>',
    );
    expect(editor.state.doc.firstChild?.attrs).toMatchObject({ textAlign: 'center', indent: 1 });
    expect(editor.state.doc.firstChild?.attrs.style).not.toMatch(/text-align|margin-left|40px/);
    fireEvent.click(screen.getByRole('button', { name: 'Rechtsbündig' }));
    fireEvent.click(screen.getByRole('button', { name: 'Einzug vergrößern' }));
    const style = styleOf(html(), 'p');
    expect(style.textAlign).toBe('right');
    expect(style.marginLeft).toBe('80px');
    expect(style.marginTop).toBe('1px');
    expect(style.color).toBe('red');
  });

  it('keeps margins that are no indent until the indent changes', () => {
    const { html } = setup('<p style="margin-left: 15px;">x</p>');
    expect(html()).toBe('<p style="margin-left: 15px;">x</p>');
    fireEvent.click(screen.getByRole('button', { name: 'Einzug verkleinern' }));
    expect(html()).toBe('<p>x</p>');
  });

  it('reads the align attribute of paragraphs as toolbar alignment', () => {
    const { html } = setup('<p align="center">x</p>');
    expect(html()).toBe('<p style="text-align: center;">x</p>');
    fireEvent.click(screen.getByRole('button', { name: 'Linksbündig' }));
    expect(html()).toBe('<p style="text-align: left;">x</p>');
  });

  it('shows the inherited alignment only where it reaches the text', () => {
    const { editor } = setup(
      '<table width="100"><tbody><tr><td align="center"><p>Außen</p><table width="50"><tbody><tr><td><p>Innen</p></td></tr></tbody></table></td></tr></tbody></table>',
    );
    const centered = () => screen.getByRole('button', { name: 'Zentriert' });
    selectText(editor, 'Außen');
    expect(centered()).toHaveAttribute('aria-pressed', 'true');
    selectText(editor, 'Innen');
    expect(centered()).toHaveAttribute('aria-pressed', 'false');
  });

  it('replaces font values of a span and keeps its other styles', () => {
    const { editor, html } = setup(
      '<p><span style="font: italic 14px Georgia; letter-spacing: 1px; color: red">Text</span></p>',
    );
    expect(screen.getByRole('button', { name: 'Schriftart' })).toHaveTextContent('Georgia');
    selectText(editor, 'Text');
    pickOption('Schriftart', 'Arial');
    pickOption('Schriftgröße', '20pt');
    act(() => {
      editor.commands.setColor('#0000ff');
    });
    const style = styleOf(html(), 'span');
    expect(style.fontFamily).toBe('Arial');
    expect(style.fontSize).toBe('20pt');
    expect(style.letterSpacing).toBe('1px');
    expect(html()).not.toMatch(/Georgia|14px|red/);
  });

  it('shows inherited fonts and can switch back to the default font', () => {
    const { editor, html } = setup(
      '<div style="font-family: Georgia; font-size: 12pt;"><p>Text</p></div>',
    );
    selectText(editor, 'Text');
    expect(screen.getByRole('button', { name: 'Schriftart' })).toHaveTextContent('Georgia');
    expect(screen.getByRole('button', { name: 'Schriftgröße' })).toHaveTextContent('12pt');
    pickOption('Schriftart', 'Segoe UI');
    pickOption('Schriftgröße', '11pt');
    const style = styleOf(html(), 'span');
    expect(style.fontFamily).toContain('Segoe UI');
    expect(style.fontSize).toBe('11pt');
  });

  it('removes formatting marks that come from inline styles', () => {
    const { editor, html } = setup(
      '<p><span style="font-weight: 700; text-decoration: underline; letter-spacing: 1px">Text</span></p>',
    );
    selectText(editor, 'Text');
    fireEvent.click(screen.getByRole('button', { name: 'Fett' }));
    fireEvent.click(screen.getByRole('button', { name: 'Unterstrichen' }));
    expect(html()).toBe('<p><span style="letter-spacing: 1px;">Text</span></p>');
  });

  it('keeps the color of links inside colored text', () => {
    const { html } = setup(
      '<p><span style="color: black">a <a href="https://example.com" style="color: red">b</a></span></p>',
    );
    const link = parse(html()).querySelector('a')!;
    expect(link.style.color).toBe('red');
    expect(link.querySelector('span')?.style.color).toBe('red');
  });

  it('uses the size of a newly picked block format', () => {
    const { editor, html } = setup('<p style="font-size: 12px; color: red;">Text</p>');
    selectText(editor, 'Text');
    pickOption('Absatzformat', 'Überschrift 1');
    expect(html()).toContain('<h1 style="color: red;">Text</h1>');
  });

  it('keeps styles when a paragraph is split', () => {
    const { editor, html } = setup('<p style="line-height: 2; margin: 0px;">ab</p>');
    act(() => {
      editor.commands.setTextSelection(2);
      editor.commands.splitBlock();
    });
    expect(html()).toBe(
      '<p style="line-height: 2; margin: 0px;">a</p><p style="line-height: 2; margin: 0px;">b</p>',
    );
  });

  it('adds blank lines inside a container instead of splitting it', () => {
    const { editor, html } = setup('<div style="padding: 4px;"><p>a</p><p></p><p>b</p></div>');
    act(() => {
      editor.commands.setTextSelection(5);
    });
    fireEvent.keyDown(screen.getByRole('textbox', { name: 'E-Mail' }), { key: 'Enter' });
    expect(html()).toContain('<div style="padding: 4px;"><p>a</p><p></p><p></p><p>b</p></div>');
  });

  it('keeps the style of a link when its URL and text change', () => {
    const { editor, html } = setup(
      '<p><a href="https://example.com" style="display: inline-block; padding: 8px;">Los</a></p>',
    );
    const edit = (text: string, href: string) => {
      selectText(editor, html().includes('Los') ? 'Los' : 'Neu');
      fireEvent.click(screen.getByRole('button', { name: 'Einfügen' }));
      fireEvent.click(screen.getByRole('menuitem', { name: 'Link' }));
      fireEvent.change(screen.getByRole('textbox', { name: 'Text' }), { target: { value: text } });
      fireEvent.change(screen.getByRole('textbox', { name: 'URL' }), { target: { value: href } });
      fireEvent.click(screen.getByRole('button', { name: 'Speichern' }));
    };
    edit('Los', 'https://example.com/a');
    expect(html()).toContain('href="https://example.com/a"');
    expect(styleOf(html(), 'a').padding).toBe('8px');
    edit('Neu', 'https://example.com/b');
    expect(html()).toContain('href="https://example.com/b"');
    expect(parse(html()).querySelector('a')?.textContent).toBe('Neu');
    expect(styleOf(html(), 'a').padding).toBe('8px');
  });
});

describe('HtmlEmailEditor images', () => {
  const image = '<img src="https://example.com/a.png" alt="Logo">';

  it('keeps links, alignment and text around images', () => {
    const html = expectStable(
      `<table width="100"><tbody><tr><td><a href="https://example.com" style="display: block;">${image}</a></td></tr></tbody></table><p style="text-align: center;">a ${image} b</p>`,
    );
    expect(parse(html).querySelector('td > p > a > img')).not.toBeNull();
    expect(styleOf(html, 'a').display).toBe('block');
    expect(html).toContain(`<p style="text-align: center;">a ${image} b</p>`);
  });

  it('keeps every image of a flex container as its own item', () => {
    const html = expectStable(`<div style="display: flex;">${image}${image}</div><p>b</p>`);
    expect(parse(html).querySelectorAll('div > p > img:only-child')).toHaveLength(2);
  });

  it.each([
    ['changes the URL of a linked image', `<a href="https://example.com/old">${image}</a>`],
    ['links a selected image', image],
  ])('%s without replacing the image', (_, content) => {
    const { editor, html } = setup(`<p>${content}</p>`);
    act(() => {
      editor.commands.setNodeSelection(1);
    });
    fireEvent.click(screen.getByRole('button', { name: 'Einfügen' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Link' }));
    expect(screen.queryByRole('textbox', { name: 'Text' })).toBeNull();
    fireEvent.change(screen.getByRole('textbox', { name: 'URL' }), {
      target: { value: 'https://example.com/new' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Speichern' }));
    expect(parse(html()).querySelector('a')?.getAttribute('href')).toBe('https://example.com/new');
    expect(parse(html()).querySelector('a > img')).not.toBeNull();
  });
});

describe('HtmlEmailEditor unsafe styles', () => {
  const unsafe = [
    'position: fixed',
    'position: absolute',
    'position: sticky',
    '--p: fixed; position: var(--p)',
    'z-index: 99',
    'behavior: url(x.htc)',
    'width: expression(alert(1))',
    'background: url("javascript:alert(1)")',
    'background-image: url("data:image/svg+xml;base64,AAAA")',
    'background-image: image-set("data:text/html,x" 1x)',
    '--u: \\75rl(javascript:x)',
    'background: var(--x) url("javascript:x")',
    'list-style-image: url("java\\73 cript:x")',
  ];
  const forbidden = /[\s;"]position:|z-index|behavior|expression|java|data:|75rl/;

  it.each(unsafe)('removes %s when loading and inserting', (style) => {
    const attribute = `style='color: red; ${style}'`;
    const value = `<div ${attribute}><p ${attribute}><span ${attribute}>a</span><a href="https://example.com" ${attribute}>b</a></p></div><table ${attribute}><tbody><tr ${attribute}><td ${attribute}><p>c</p></td></tr></tbody></table>`;
    const loaded = setup(value);
    expect(loaded.html()).not.toMatch(forbidden);
    expect(styleOf(loaded.html(), 'div').color).toBe('red');
    const { editor, html } = setup('<p>x</p>');
    act(() => {
      // jsdom has no ClipboardEvent, which pasteHTML would create by default.
      editor.view.pasteHTML(value, new Event('paste') as ClipboardEvent);
    });
    expect(html()).toContain('red');
    expect(html()).not.toMatch(forbidden);
  });

  it('keeps the safe part of a shorthand', () => {
    const { html } = setup(
      '<div style=\'background: url("javascript:x") no-repeat rgb(1, 2, 3)\'><p>a</p></div>',
    );
    expect(styleOf(html(), 'div').backgroundColor).toBe('rgb(1, 2, 3)');
    expect(html()).not.toContain('javascript');
  });

  it('removes unsafe attributes, handlers and highlight colors', () => {
    const { html } = setup(
      '<table background="javascript:x" onclick="x()"><tbody><tr><td background="data:text/html,x"><p>a</p></td></tr></tbody></table><p><mark data-color="red; position: fixed">b</mark><span style="color: expression(x)">c</span></p><div onload="x()"><script>x()</script><p>d</p></div>',
    );
    expect(html()).not.toMatch(/background=|onclick|onload|script|fixed|expression/);
  });
});

describe('HtmlEmailEditor tables', () => {
  const ownTable =
    '<table style="border-collapse: separate;"><tbody><tr><td style="padding: 20px; border: 2px dashed red;"><p>a</p></td><td><p>b</p></td></tr></tbody></table>';

  it('keeps own borders and spacing in the email output', () => {
    const { handle } = setup(`<div data-editable-region="r">${ownTable}</div>`);
    for (const html of [handle.getEmailHTML(), handle.getRegionContents().r!]) {
      const cell = styleOf(html, 'td');
      expect(cell.padding).toBe('20px');
      expect(cell.border).toBe('2px dashed red');
      expect(styleOf(html, 'table').borderCollapse).toBe('separate');
      expect(styleOf(html, 'td + td').cssText).toBe('');
    }
  });

  it.each([
    ['width attribute', '<table width="100%"><tbody><tr><td><p>a</p></td></tr></tbody></table>'],
    ['cell alignment', '<table><tbody><tr><td align="center"><p>a</p></td></tr></tbody></table>'],
    [
      'columns',
      '<table><colgroup><col width="9"></colgroup><tbody><tr><td><p>a</p></td></tr></tbody></table>',
    ],
  ])('does not add borders to a table with %s', (_, value) => {
    const { handle } = setup(value);
    expect(handle.getEmailHTML()).not.toContain('1px solid');
    expect(document.querySelector('.chayns-html-email-editor__default-table')).toBeNull();
  });

  it('gives tables from the insert menu default borders, also after reloading', () => {
    const { html } = setup('<p>x</p>');
    fireEvent.click(screen.getByRole('button', { name: 'Einfügen' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Tabelle' }));
    const value = html();
    const reloaded = setup(value);
    expect(reloaded.html()).toBe(value);
    expect(document.querySelectorAll('.chayns-html-email-editor__default-table')).toHaveLength(1);
    const email = reloaded.handle.getEmailHTML();
    expect(email.match(/border: 1px solid; padding: 4px/g)).toHaveLength(9);
    expect(styleOf(email, 'table').borderCollapse).toBe('collapse');
  });

  it('judges nested tables on their own', () => {
    const plain = '<table><tbody><tr><td><p>b</p></td></tr></tbody></table>';
    const { handle } = setup(
      `<table width="600"><tbody><tr><td>${plain}</td></tr></tbody></table>`,
    );
    const email = handle.getEmailHTML();
    expect(styleOf(email, 'table[width] > tbody > tr > td').cssText).toBe('');
    expect(styleOf(email, 'table table td').border).toBe('1px solid');
  });

  it('writes the cell alignment to nested tables unless they have own margins', () => {
    const nested = (align: string, style: string) => {
      const { handle } = setup(
        `<table width="100%"><tbody><tr><td align="${align}"><table style="max-width: 650px; ${style}"><tbody><tr><td><p>a</p></td></tr></tbody></table></td></tr></tbody></table>`,
      );
      expect(parse(handle.getEmailHTML()).querySelector('td')?.getAttribute('align')).toBe(align);
      const { marginLeft, marginRight } = styleOf(handle.getEmailHTML(), 'table table');
      return [marginLeft, marginRight];
    };
    expect(nested('center', '')).toEqual(['auto', 'auto']);
    expect(nested('right', '')).toEqual(['auto', '0px']);
    expect(nested('center', 'margin: 0px 10px')).toEqual(['10px', '10px']);
    expect(nested('left', '')).toEqual(['', '']);
  });

  it('keeps spacers empty and drops the trailing caret line in the email output', () => {
    const { handle } = setup(
      '<table width="100"><tbody><tr><td height="10"></td></tr></tbody></table>',
    );
    expect(handle.getEmailHTML()).not.toContain('<br>');
    expect(handle.getEmailHTML()).toMatch(/<\/table><\/div>$/);
  });

  it('moves section text styles to the rows', () => {
    const { html } = setup(
      '<table><thead style="background-color: red; color: white;"><tr><th><p>a</p></th></tr></thead></table>',
    );
    expect(styleOf(html(), 'tr').cssText).toBe('background-color: red; color: white;');
  });
});

describe('HtmlEmailEditor locked containers', () => {
  it('locks content of containers around editable regions', () => {
    const value =
      '<div style="padding: 4px;"><p>Fest</p><div data-editable-region="a"><p>Frei</p></div></div><p>Ende</p>';
    const { editor, html } = setup(value, { restrictToEditableRegions: true });
    act(() => {
      editor.commands.insertContentAt(3, 'X');
    });
    expect(html()).toBe(value);
    act(() => {
      editor.commands.insertContentAt(9, 'Y');
    });
    expect(html()).toContain('YFrei');
  });
});
