import { createRef } from 'react';
import { act, render, screen } from '@testing-library/react';
import { beforeAll, expect, it, vi } from 'vitest';

import RichTextEditor from '../src/components/rich-text-editor/RichTextEditor.js';
import type { RichTextEditorCommands } from '../src/components/rich-text-editor/RichTextEditor.types.js';
import { textDocument } from '../src/components/rich-text-editor/utils/document.js';

beforeAll(() => {
  // jsdom provides selections but no caret geometry for Lexical's scroll check.
  Object.defineProperty(Range.prototype, 'getBoundingClientRect', {
    configurable: true,
    value: () => new DOMRect(),
  });
  return () => {
    Reflect.deleteProperty(Range.prototype, 'getBoundingClientRect');
  };
});

it('keeps edits made after a controlled echo commits but before passive effects run', () => {
  const commands = createRef<RichTextEditorCommands>();
  const onValueChange = vi.fn();
  const props = { 'aria-label': 'Draft', onValueChange, commandsRef: commands };
  const { rerender } = render(<RichTextEditor {...props} value={textDocument('')} />);
  const editor = screen.getByRole('textbox');

  act(() => commands.current!.insertText('Erst'));
  expect(onValueChange).toHaveBeenLastCalledWith(textDocument('Erst'));

  // The ref is attached during commit. Insert the next character in the exact
  // window where a deferred comparison used to overwrite it with "Erst".
  rerender(
    <RichTextEditor
      {...props}
      value={textDocument('Erst')}
      commandsRef={(api) => api?.insertText('e')}
    />,
  );
  expect(onValueChange).toHaveBeenLastCalledWith(textDocument('Erste'));
  expect(editor.textContent).toBe('Erste');
  expect(editor).toHaveFocus();

  rerender(<RichTextEditor {...props} value={textDocument('Erste')} />);
  act(() => commands.current!.insertText(' Zeile'));
  expect(onValueChange).toHaveBeenLastCalledWith(textDocument('Erste Zeile'));
  expect(editor.textContent).toBe('Erste Zeile');
  expect(onValueChange).toHaveBeenCalledTimes(3);
});

it('still accepts an external replacement matching an earlier edit without emitting it again', () => {
  const commands = createRef<RichTextEditorCommands>();
  const onValueChange = vi.fn();
  const props = { 'aria-label': 'Draft', onValueChange, commandsRef: commands };
  const { rerender } = render(<RichTextEditor {...props} value={textDocument('')} />);
  act(() => commands.current!.insertText('A'));
  rerender(<RichTextEditor {...props} value={textDocument('A')} />);
  act(() => commands.current!.insertText('B'));
  rerender(<RichTextEditor {...props} value={textDocument('AB')} />);
  rerender(<RichTextEditor {...props} value={textDocument('A')} />);

  expect(screen.getByRole('textbox').textContent).toBe('A');
  expect(onValueChange).toHaveBeenCalledTimes(2);
});
