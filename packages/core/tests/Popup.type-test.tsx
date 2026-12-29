import { CONTEXT_MENU_ALIGNMENTS, ContextMenuAlignments, Popup } from '../src/index.js';
import PopupList from '../src/components/popup/PopupList.js';

export const validPopupList = (
  <PopupList
    items={[{ icon: 'fa-clock', onClick: () => undefined, text: 'Later' }]}
    trigger={<button type="button">More</button>}
  />
);

export const invalidPopupItem = (
  <PopupList
    items={[
      {
        // @ts-expect-error Popup icons use the FontAwesome fa- contract
        icon: 'clock',
        onClick: () => undefined,
        text: 'Later',
      },
    ]}
    trigger={<button type="button">More</button>}
  />
);

export const popupAlignments = CONTEXT_MENU_ALIGNMENTS.map((alignment) => (
  <Popup alignment={alignment} key={alignment}>
    <Popup.Trigger>Open</Popup.Trigger>
    <Popup.Content>Details</Popup.Content>
  </Popup>
));

export const rightAligned = (
  <Popup interactiveContent alignment={ContextMenuAlignments.BottomLeft}>
    <Popup.Trigger>Open</Popup.Trigger>
    <Popup.Content aria-label="Details" />
  </Popup>
);

export const invalidAlignment = (
  // @ts-expect-error Popup only accepts the existing ContextMenu alignments.
  <Popup alignment="left">
    <Popup.Trigger>Open</Popup.Trigger>
  </Popup>
);
