import { useState, useRef } from 'react';
import Avatar from '../../src/components/avatar/Avatar.js';
import Badge from '../../src/components/badge/Badge.js';
import ContextMenu from '../../src/components/context-menu/ContextMenu.js';
import Icon from '../../src/components/icon/Icon.js';
import List from '../../src/components/list/List.js';
import Switch from '../../src/components/switch/Switch.js';

function Member({ name, position }: { name: string; position: number }) {
  const [active, setActive] = useState(true);
  const [busy, setBusy] = useState(false);
  const [details, setDetails] = useState(false);
  const revision = useRef(0);
  async function save(next: boolean) {
    const current = ++revision.current;
    setActive(next);
    setBusy(true);
    await new Promise((resolve) => setTimeout(resolve, 300));
    if (current === revision.current) setBusy(false);
  }
  return (
    <List.Item appearance="responsive" aria-setsize={500} aria-posinset={position}>
      <List.Item.Leading>
        {position === 101 ? <Avatar name={name} /> : <Icon icon="fa-users" interactive={false} />}
      </List.Item.Leading>
      <List.Item.Body>
        <List.Item.Title>{name}</List.Item.Title>
        <List.Item.Description>
          {position === 101
            ? 'Verantwortlich für die internationale Unternehmenskommunikation'
            : 'Gemeinsamer Arbeitsbereich'}
          {details ? ' · Zugriff seit Dezember 2026' : null}
        </List.Item.Description>
      </List.Item.Body>
      <List.Item.Trailing>
        {position === 101 && (
          <Badge size="sm" tone="success">
            Admin
          </Badge>
        )}
        <ContextMenu
          aria-label={'Aktionen für ' + name}
          items={[
            {
              id: 'details',
              text: details ? 'Details ausblenden' : 'Details einblenden',
              icon: 'fa-circle-info',
              onClick: () => setDetails(!details),
            },
          ]}
        />
        <Switch
          hideLabel
          aria-busy={busy}
          checked={active}
          onChange={(event) => void save(event.currentTarget.checked)}
        >
          Zugriff für {name}
        </Switch>
      </List.Item.Trailing>
    </List.Item>
  );
}
export function ResponsiveRows() {
  return (
    <List aria-label="Zugriffsrechte">
      {['Alexandra Mustermann', 'Vertriebsinnendienst Nordwest'].map((name, index) => (
        <Member key={name} name={name} position={101 + index} />
      ))}
    </List>
  );
}
