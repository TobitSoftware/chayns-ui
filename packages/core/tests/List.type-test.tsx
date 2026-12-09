import { createRef } from 'react';
import List from '../src/components/list/List.js';
import { ListItemAppearances } from '../src/components/list/List.types.js';
import type { ListItemAppearance, ListItemHoverAction } from '../src/components/list/List.types.js';

export const hoverAction: ListItemHoverAction = {
  id: 'complete',
  icon: 'fa-check',
  title: 'Erledigen',
  onClick: (event) => {
    event.currentTarget.focus();
  },
};
export const withHoverActions = <List.Item appearance="three-line" hoverActions={[hoverAction]} />;
export const activeItem = <List.Item active hoverActions={[hoverAction]} />;
// @ts-expect-error Active is a boolean visual state.
export const invalidActive = <List.Item active="true" />;

export const withPopup = (
  <List.Item
    hoverActions={[
      {
        id: 'popup',
        icon: 'fa-calendar',
        title: 'Termin',
        popup: ({ close }) => <button onClick={close}>Übernehmen</button>,
      },
    ]}
  />
);
export const withoutAction = (
  // @ts-expect-error An action requires onClick or popup.
  <List.Item hoverActions={[{ id: 'empty', icon: 'fa-plus', title: 'Leer' }]} />
);

export const appearance: ListItemAppearance = ListItemAppearances.ThreeLine;
export const threeLine = (
  <List.Item appearance="three-line">
    <List.Item.Body sender="Anna" info="09:12" status={<List.Item.Status label="Neu" />}>
      <List.Item.Title>Betreff</List.Item.Title>
      <List.Item.Description>Vorschau</List.Item.Description>
    </List.Item.Body>
  </List.Item>
);
// @ts-expect-error Only documented appearances exist.
export const invalidAppearance = <List.Item appearance="large" />;

export const validList = (
  <List ref={createRef<HTMLUListElement>()}>
    <List.Item ref={createRef<HTMLLIElement>()}>
      <List.Item.Action data-purpose="row" onClick={() => undefined}>
        <List.Item.Body>
          <List.Item.Title>Titel</List.Item.Title>
          <List.Item.Description>Beschreibung</List.Item.Description>
        </List.Item.Body>
      </List.Item.Action>
    </List.Item>
  </List>
);
export const validLink = <List.Item.Action href="#target">Navigation</List.Item.Action>;
export const validButton = <List.Item.Action>Aktion</List.Item.Action>;
// @ts-expect-error Status needs an accessible label
export const missingStatusLabel = <List.Item.Status />;
