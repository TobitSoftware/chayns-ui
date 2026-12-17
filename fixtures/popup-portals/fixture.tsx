import { StrictMode, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';

import { Popup, ThemeScope } from '../../packages/core/dist/index.js';
import '../../packages/core/dist/popup.css';
import '../../packages/core/dist/theme-scope.css';
import '../../packages/tokens/dist/scoped.css';
import './fixture.css';

const caseId = new URLSearchParams(location.search).get('case') ?? '';
const colors = { '--theme-accent-light': '#8254ca', '--theme-accent-dark': '#b390ef' } as const;

function Action() {
  const [clicked, setClicked] = useState(false);
  const [replacement, setReplacement] = useState(false);
  const [open, setOpen] = useState(caseId === 'controlled');
  const keepOpen = caseId === 'host-order';

  useEffect(() => {
    if (caseId !== 'trigger-change') return;
    const changeTrigger = () => setReplacement(true);
    document.addEventListener('change-trigger', changeTrigger);
    return () => document.removeEventListener('change-trigger', changeTrigger);
  }, []);

  return (
    <Popup
      defaultOpen={caseId === 'initial'}
      closeOnEscape={caseId !== 'escape-disabled'}
      interactiveContent
      open={caseId === 'controlled' || keepOpen ? open : undefined}
      onOpenChange={(next) => {
        if (next || !keepOpen) setOpen(next);
      }}
    >
      <Popup.Trigger key={String(replacement)} id="anchor">
        {replacement ? 'Replacement' : 'Options'}
      </Popup.Trigger>
      <Popup.Content aria-label="Actions">
        <button id="action" onClick={() => setClicked(true)}>
          {clicked ? 'Confirmed' : 'Activate'}
        </button>
        {caseId === 'nested' && (
          <Popup interactiveContent>
            <Popup.Trigger id="nested-anchor">More</Popup.Trigger>
            <Popup.Content aria-label="More actions">
              <button id="nested-action">Apply</button>
            </Popup.Content>
          </Popup>
        )}
      </Popup.Content>
    </Popup>
  );
}

function OtherRoot() {
  const [slot, setSlot] = useState<HTMLDivElement | null>(null);
  const shared = caseId === 'react-portal';

  useEffect(() => {
    if (!slot || shared) return;
    const root = createRoot(slot);
    root.render(
      <StrictMode>
        {caseId === 'own-scope' ? (
          <ThemeScope colorMode="light" themeColors={colors}>
            <Action />
          </ThemeScope>
        ) : (
          <Action />
        )}
      </StrictMode>,
    );

    let removed = false;
    const unmount = () => {
      if (removed) return;
      removed = true;
      queueMicrotask(() => root.unmount());
    };
    document.addEventListener('remove-popup-root', unmount, { once: true });
    return () => {
      document.removeEventListener('remove-popup-root', unmount);
      unmount();
    };
  }, [shared, slot]);

  return (
    <>
      <div ref={setSlot} />
      {shared && slot && createPortal(<Action />, slot)}
    </>
  );
}

function Clip({ children }: { children: ReactNode }) {
  const transform = !['clip-only', 'late-transform'].includes(caseId);
  return (
    <div id="clip" data-transform={transform} data-clip={caseId !== 'transform-only'}>
      <div>{children}</div>
    </div>
  );
}

function Modal({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    if (caseId === 'initial' || caseId === 'controlled') dialog.current?.showModal();
  }, []);

  const open = () => {
    if (caseId === 'non-modal') dialog.current?.show();
    else dialog.current?.showModal();
  };
  return (
    <>
      <button id="open-modal" ref={opener} onClick={open}>
        Open confirmation
      </button>
      <dialog
        id="modal"
        aria-label="Confirmation"
        ref={dialog}
        onClose={() => opener.current?.focus()}
      >
        <form method="dialog">
          <button>Close confirmation</button>
        </form>
        {children}
      </dialog>
    </>
  );
}

function ForeignDocument() {
  const [frameDocument, setFrameDocument] = useState<Document | null>(null);
  return (
    <>
      <iframe
        title="Separate document"
        srcDoc="<!doctype html><html lang='en'><body></body></html>"
        onLoad={(event) => setFrameDocument(event.currentTarget.contentDocument)}
      />
      {frameDocument && createPortal(<Action />, frameDocument.body)}
    </>
  );
}

function Variant() {
  switch (caseId) {
    case 'foreign-document':
      return <ForeignDocument />;
    case 'no-scope':
    case 'own-scope':
    case 'react-portal':
      return <OtherRoot />;
    case 'host-order':
    case 'transform-clip':
    case 'transform-only':
    case 'clip-only':
    case 'late-transform':
      return (
        <Clip>
          <ThemeScope colorMode="light" themeColors={colors}>
            <Action />
          </ThemeScope>
        </Clip>
      );
    case 'outer-scope':
      return (
        <Clip>
          <Action />
        </Clip>
      );
    case 'inner-scope':
    case 'inner-before-transform':
      return (
        <Modal>
          <ThemeScope colorMode="light" themeColors={colors}>
            {caseId === 'inner-scope' ? (
              <Action />
            ) : (
              <Clip>
                <Action />
              </Clip>
            )}
          </ThemeScope>
        </Modal>
      );
    case 'double-modal':
      return (
        <Modal>
          <button
            id="open-inner"
            onClick={(event) => {
              event.currentTarget.focus();
              document.querySelector<HTMLDialogElement>('#inner-modal')?.showModal();
            }}
          >
            Open inner confirmation
          </button>
          <dialog id="inner-modal" aria-label="Inner confirmation">
            <ThemeScope colorMode="light" themeColors={colors}>
              <Action />
            </ThemeScope>
          </dialog>
        </Modal>
      );
    case 'combined':
      return (
        <Modal>
          <Clip>
            <OtherRoot />
          </Clip>
        </Modal>
      );
    case 'nested':
      return (
        <Clip>
          <ThemeScope colorMode="light" themeColors={colors}>
            <Action />
          </ThemeScope>
        </Clip>
      );
    default:
      return (
        <Modal>
          <Action />
        </Modal>
      );
  }
}

const root = createRoot(document.querySelector('#fixture')!);
document.addEventListener('remove-fixture', () => root.unmount(), { once: true });
root.render(
  <StrictMode>
    <ThemeScope id="scope" colorMode="dark" themeColors={colors}>
      <Variant />
      <input id="outside" aria-label="Outside" />
    </ThemeScope>
  </StrictMode>,
);
