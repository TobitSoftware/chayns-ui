import { useState } from 'react';
import Accordion from '../../src/components/accordion/Accordion.js';
import AccordionGroup from '../../src/components/accordion-group/AccordionGroup.js';
import ContextMenu from '../../src/components/context-menu/ContextMenu.js';

export function NestedReorder() {
  const [order, setOrder] = useState(Object.keys(names));
  const [changes, setChanges] = useState(0);
  return (
    <Accordion title="Verwaltung" defaultOpen lang="de">
      <Accordion.Content>
        <div style={{ maxInlineSize: 207 }}>
          <AccordionGroup
            defaultOpenId="entry-1"
            reorder={{
              order,
              canMove: () => true,
              handleLabel: (id) => names[id] + ' verschieben',
              instructions:
                'Mit Eingabe aufnehmen, mit Pfeiltasten bewegen und mit Eingabe ablegen. Escape bricht ab.',
              announcement: (id, index, total) =>
                names[id] + ' an Position ' + (index + 1) + ' von ' + total,
              onReorder: (id, index) => {
                const next = order.filter((item) => item !== id);
                next.splice(index, 0, id);
                setOrder(next);
                setChanges((n) => n + 1);
              },
            }}
          >
            {order.map((id) => (
              <Accordion id={id} key={id}>
                <Accordion.Head
                  actions={
                    <ContextMenu
                      aria-label={'Aktionen für ' + names[id]}
                      items={[
                        { id: 'copy', text: 'Kopieren', icon: 'fa-copy', onClick: () => undefined },
                        {
                          id: 'delete',
                          text: 'Löschen',
                          icon: 'fa-trash',
                          destructive: true,
                          onClick: () => undefined,
                        },
                      ]}
                    />
                  }
                >
                  <Accordion.Head.Content title={names[id]} />
                </Accordion.Head>
                <Accordion.Content>Geöffneter Inhalt</Accordion.Content>
              </Accordion>
            ))}
          </AccordionGroup>
        </div>
        <p>Änderungen: {changes}</p>
      </Accordion.Content>
    </Accordion>
  );
}
const names: Record<string, string> = {
  'entry-0': 'Wissen',
  'entry-1': 'KI Development',
  'entry-2': 'Erinnerungsverarbeitung',
};
NestedReorder.displayName = 'NestedReorder';
