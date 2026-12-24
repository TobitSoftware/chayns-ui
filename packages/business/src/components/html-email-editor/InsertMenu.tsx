import { Button, Icon, Popup, TextField } from '@chayns-ui/core';
import type { Editor } from '@tiptap/core';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import type { HtmlEmailEditorImage, HtmlEmailEditorLabels } from './HtmlEmailEditor.types.js';
import { isSafeImageSrc, isUnsafeHref } from './utils/email-html.js';

type IconName = Parameters<typeof Icon>[0]['icon'];

interface InsertMenuProps {
  editor: Editor;
  labels: HtmlEmailEditorLabels;
  disabled: boolean;
  onInsertImage?: () => Promise<HtmlEmailEditorImage | null>;
  onAttachmentClick?: () => void;
}

interface MenuEntry {
  id: string;
  icon: IconName;
  text: string;
  run: (event: MouseEvent<HTMLButtonElement>) => void;
}

interface LinkDraft {
  from: number;
  to: number;
  isExistingLink: boolean;
  /** The link wraps an image, so only its URL can be edited. */
  hasImage: boolean;
}

function InsertMenu({
  editor,
  labels,
  disabled,
  onInsertImage,
  onAttachmentClick,
}: InsertMenuProps) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<'menu' | 'link'>('menu');
  const [draft, setDraft] = useState<LinkDraft | null>(null);
  const [text, setText] = useState('');
  const [href, setHref] = useState('');
  const [hovered, setHovered] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const urlRef = useRef<HTMLInputElement>(null);
  const hasError = href.trim().length === 0 || isUnsafeHref(href);

  useEffect(() => {
    if (open && view === 'link') urlRef.current?.focus();
  }, [open, view]);

  const takeFocus = useCallback((menu: HTMLDivElement | null) => {
    menu?.querySelector<HTMLButtonElement>('[role=menuitem]')?.focus();
  }, []);

  function close() {
    setOpen(false);
    setView('menu');
  }

  function openLinkForm() {
    const { from, to } = editor.state.selection;
    const currentHref = (editor.getAttributes('link') as { href?: string }).href ?? '';
    let range = { from, to };
    if (currentHref) {
      editor.chain().extendMarkRange('link').run();
      range = { from: editor.state.selection.from, to: editor.state.selection.to };
    }
    let hasImage = false;
    editor.state.doc.nodesBetween(range.from, range.to, (node) => {
      if (node.type.name === 'image') hasImage = true;
    });
    setDraft({ ...range, isExistingLink: !!currentHref, hasImage });
    setText(editor.state.doc.textBetween(range.from, range.to, ' ') || currentHref);
    setHref(currentHref);
    setView('link');
  }

  function saveLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft || hasError) return;
    const linkText = text || href;
    const { doc } = editor.state;
    const range = { from: draft.from, to: draft.to };
    const unchanged =
      draft.hasImage ||
      (draft.isExistingLink && doc.textBetween(draft.from, draft.to, ' ') === linkText);
    // Editing a link keeps its style and the formatting of its text.
    const marks = draft.isExistingLink
      ? (doc.nodeAt(draft.from)?.marks ?? []).map(
          (mark) => mark.toJSON() as { type: string; attrs?: Record<string, unknown> },
        )
      : [];
    const chain = editor.chain().focus();
    if (!unchanged)
      chain.insertContentAt(range, [
        { type: 'text', text: linkText, ...(marks.length ? { marks } : {}) },
      ]);
    chain
      .setTextSelection({
        from: draft.from,
        to: unchanged ? draft.to : draft.from + linkText.length,
      })
      .setLink({ href })
      .run();
    close();
  }

  function removeLink() {
    if (!draft) return;
    editor.chain().focus().setTextSelection({ from: draft.from, to: draft.to }).unsetLink().run();
    close();
  }

  function insertImage() {
    close();
    if (!onInsertImage) return;
    void onInsertImage().then((image) => {
      if (!image || !isSafeImageSrc(image.src)) return;
      editor.chain().focus().setImage({ src: image.src, alt: image.alt }).run();
    });
  }

  const entries: MenuEntry[] = [
    {
      id: 'link',
      icon: 'fa-link',
      text: labels.link,
      run: (event) => {
        // Keeps the Core Popup open so it can switch to the link form.
        event.preventDefault();
        openLinkForm();
      },
    },
    ...(onInsertImage
      ? [{ id: 'image', icon: 'fa-image' as IconName, text: labels.image, run: insertImage }]
      : []),
    {
      id: 'table',
      icon: 'fa-table',
      text: labels.table,
      run: () => {
        close();
        editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
      },
    },
    {
      id: 'horizontal-rule',
      icon: 'fa-minus',
      text: labels.horizontalRule,
      run: () => {
        close();
        editor.chain().focus().setHorizontalRule().run();
      },
    },
    {
      id: 'blockquote',
      icon: 'fa-quote-left',
      text: labels.blockquote,
      run: () => {
        close();
        editor.chain().focus().toggleBlockquote().run();
      },
    },
    ...(onAttachmentClick
      ? [
          {
            id: 'attachment',
            icon: 'fa-paperclip' as IconName,
            text: labels.attachment,
            run: () => {
              close();
              onAttachmentClick();
            },
          },
        ]
      : []),
  ];

  function handleMenuKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    const commands = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>('[role=menuitem]'),
    );
    if (!(event.target instanceof HTMLButtonElement)) return;
    const current = commands.indexOf(event.target);
    if (current === -1) return;
    event.preventDefault();
    let next = current;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = commands.length - 1;
    if (event.key === 'ArrowDown') next = (current + 1) % commands.length;
    if (event.key === 'ArrowUp') next = (current - 1 + commands.length) % commands.length;
    commands[next]?.focus();
  }

  return (
    <Popup
      open={!disabled && open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (!nextOpen) setView('menu');
      }}
    >
      <Popup.Trigger
        ref={triggerRef}
        aria-haspopup="menu"
        aria-label={labels.insert}
        className="chayns-html-email-editor__button chayns-html-email-editor__button--menu"
        disabled={disabled}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        title={labels.insert}
      >
        <Icon icon="fa-plus" active={open || hovered} className="chayns-html-email-editor__icon" />
        <Icon icon="fa-chevron-down" active={false} className="chayns-html-email-editor__chevron" />
      </Popup.Trigger>
      <Popup.Content
        className={view === 'menu' ? 'chayns-context-menu' : 'chayns-html-email-editor__link-popup'}
      >
        {view === 'menu' ? (
          <div
            role="menu"
            aria-label={labels.insert}
            ref={takeFocus}
            tabIndex={-1}
            onKeyDown={handleMenuKeys}
          >
            {entries.map((entry) => (
              <div role="none" key={entry.id}>
                <button
                  type="button"
                  tabIndex={-1}
                  role="menuitem"
                  className="chayns-context-menu__item"
                  onClick={entry.run}
                >
                  <Icon icon={entry.icon} />
                  <span>{entry.text}</span>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <form className="chayns-html-email-editor__link-form" onSubmit={saveLink}>
            {draft?.hasImage ? null : (
              <TextField
                aria-label={labels.linkText}
                placeholder={labels.linkText}
                value={text}
                onChange={(event) => setText(event.currentTarget.value)}
              />
            )}
            <TextField
              ref={urlRef}
              aria-label={labels.linkUrl}
              placeholder={labels.linkUrl}
              value={href}
              error={hasError ? labels.invalidUrl : undefined}
              onChange={(event) => setHref(event.currentTarget.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }
              }}
            />
            <div className="chayns-html-email-editor__link-actions">
              {draft?.isExistingLink ? (
                <Button onClick={removeLink} variant="danger">
                  {labels.removeLink}
                </Button>
              ) : null}
              <Button
                onClick={() => {
                  close();
                  triggerRef.current?.focus();
                }}
                variant="ghost"
              >
                {labels.cancel}
              </Button>
              <Button disabled={hasError} type="submit" variant="primary">
                {labels.save}
              </Button>
            </div>
          </form>
        )}
      </Popup.Content>
    </Popup>
  );
}

InsertMenu.displayName = 'InsertMenu';
export default InsertMenu;
