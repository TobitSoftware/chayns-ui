import Avatar from '../../src/components/avatar/Avatar.js';
import { useRef, useState } from 'react';
import Accordion from '../../src/components/accordion/Accordion.js';
import AccordionGroup from '../../src/components/accordion-group/AccordionGroup.js';
import Badge from '../../src/components/badge/Badge.js';
import ContextMenu from '../../src/components/context-menu/ContextMenu.js';
import IconButton from '../../src/components/icon-button/IconButton.js';

export function AccordionActions() {
  const [sections, setSections] = useState(['Projekte', 'Kontakte']);
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');
  const dragged = useRef<string | null>(null);

  function swap(section: string) {
    const next = [...sections].reverse();
    setSections(next);
    setMessage(`${section} steht jetzt an Position ${next.indexOf(section) + 1} von 2.`);
  }

  return (
    <div className="chayns-storybook-example-accordion">
      <p id="move-help">
        Zum Verschieben den Griff ziehen, anklicken oder die Pfeiltasten ↑ und ↓ verwenden.
      </p>
      <AccordionGroup>
        {sections.map((section, index) => (
          <Accordion
            key={section}
            id={section}
            onDragOver={(event) => {
              if (dragged.current && dragged.current !== section) event.preventDefault();
            }}
            onDrop={(event) => {
              event.preventDefault();
              if (dragged.current && dragged.current !== section) swap(dragged.current);
            }}
          >
            <Accordion.Head
              actions={
                <ContextMenu
                  aria-label={`Aktionen für ${section}`}
                  items={[
                    {
                      id: 'move',
                      text: index ? 'Nach oben' : 'Nach unten',
                      icon: index ? 'fa-arrow-up' : 'fa-arrow-down',
                      onClick: () => swap(section),
                    },
                  ]}
                />
              }
              dragHandle={{
                'aria-label': `${section} verschieben`,
                'aria-describedby': 'move-help',
                draggable: true,
                onDragStart: (event) => {
                  dragged.current = section;
                  event.dataTransfer.setData('text/plain', section);
                },
                onDragEnd: () => {
                  dragged.current = null;
                },
                onClick: () => swap(section),
                onKeyDown: (event) => {
                  if (event.key !== (index ? 'ArrowUp' : 'ArrowDown')) return;
                  event.preventDefault();
                  const handle = event.currentTarget;
                  swap(section);
                  requestAnimationFrame(() => handle.focus());
                },
              }}
            >
              <Accordion.Head.Content title={section} />
              <Accordion.Head.Trailing aria-hidden="true">
                {section === 'Projekte' ? 3 : 1}
              </Accordion.Head.Trailing>
            </Accordion.Head>
            <Accordion.Content>
              {section === 'Projekte' ? (
                <Accordion defaultOpen>
                  <Accordion.Head
                    search={{
                      'aria-label': 'Projekt suchen',
                      value: search,
                      onChange: (event) => setSearch(event.currentTarget.value),
                    }}
                    actions={
                      <IconButton
                        variant="ghost"
                        aria-label="Suche löschen"
                        icon="fa-xmark"
                        onClick={() => setSearch('')}
                      />
                    }
                  >
                    <Accordion.Head.Content title="Archiv" />
                  </Accordion.Head>
                  <Accordion.Content>
                    {['Alpha', 'Beta', 'Gamma']
                      .filter((name) => name.toLowerCase().includes(search.toLowerCase()))
                      .join(', ')}
                  </Accordion.Content>
                </Accordion>
              ) : (
                'Ada'
              )}
            </Accordion.Content>
          </Accordion>
        ))}
      </AccordionGroup>
      <p role="status">{message}</p>
    </div>
  );
}

export function ResponsiveActions() {
  const [query, setQuery] = useState('');
  const [order, setOrder] = useState(['Team', 'Erinnerungsverarbeitung', 'Archiv']);
  return (
    <Accordion
      title="Verwaltung"
      defaultOpen
      lang="de"
      className="chayns-storybook-example-accordion"
    >
      <Accordion.Content>
        <AccordionGroup
          defaultOpenId="Archiv"
          reorder={{
            order,
            canMove: (id, index) => id !== 'Team' && index > 0,
            handleLabel: (id) => id + ' verschieben',
            instructions:
              'Mit Eingabe aufnehmen, mit Pfeiltasten bewegen und mit Eingabe ablegen. Escape bricht ab.',
            announcement: (id, index, total) =>
              id + ' an Position ' + (index + 1) + ' von ' + total,
            onReorder: () => setOrder(['Team', ...order.slice(1).reverse()]),
          }}
        >
          {order.map((name) => (
            <Accordion id={name} key={name}>
              <Accordion.Head
                {...(name === 'Archiv'
                  ? {
                      search: {
                        'aria-label': 'Archiv durchsuchen',
                        value: query,
                        onChange: (event) => setQuery(event.currentTarget.value),
                      },
                    }
                  : {})}
                actions={
                  <ContextMenu
                    aria-label={'Aktionen für ' + name}
                    items={[
                      { id: 'copy', text: 'Kopieren', icon: 'fa-copy', onClick: () => undefined },
                    ]}
                  />
                }
              >
                {name === 'Team' && (
                  <Accordion.Head.Leading>
                    <Avatar name="Eva Sommer" size="small" src="./profile-image-agent.svg" />
                  </Accordion.Head.Leading>
                )}
                <Accordion.Head.Content
                  title={name}
                  subtitle={name === 'Team' ? 'Eva Sommer' : undefined}
                />
              </Accordion.Head>
              <Accordion.Content>
                {name === 'Archiv'
                  ? ['Alpha', 'Beta'].filter((item) => item.includes(query)).join(', ')
                  : 'Aktuelle Einträge'}
              </Accordion.Content>
            </Accordion>
          ))}
        </AccordionGroup>
      </Accordion.Content>
    </Accordion>
  );
}

ResponsiveActions.displayName = 'ResponsiveActions';

export function DeleteActionExample() {
  const [message, setMessage] = useState('');
  const [order, setOrder] = useState(['Notiz', 'Gesperrt', 'Laufend']);

  function remove(name: string) {
    setMessage(name + ' zum Löschen ausgewählt.');
  }

  function deleteAction(name: string) {
    return (
      <IconButton
        variant="danger"
        icon="fa-trash"
        aria-label={name + ' löschen'}
        disabled={name === 'Gesperrt'}
        loading={name === 'Laufend'}
        onClick={() => remove(name)}
      />
    );
  }

  function heading(name: string) {
    return (
      <>
        <Accordion.Head.Content title={name} />
        <Accordion.Head.Trailing>
          <Badge>3</Badge>
        </Accordion.Head.Trailing>
      </>
    );
  }

  return (
    <div className="chayns-storybook-example-accordion">
      <AccordionGroup defaultOpenId="Archiv">
        <Accordion id="Entwurf">
          <Accordion.Head actions={deleteAction('Entwurf')}>{heading('Entwurf')}</Accordion.Head>
          <Accordion.Content>Aktueller Entwurf</Accordion.Content>
        </Accordion>
        <Accordion id="Vorlage">
          <Accordion.Head
            actions={
              <ContextMenu
                aria-label="Aktionen für Vorlage"
                items={[
                  {
                    id: 'delete',
                    text: 'Löschen',
                    icon: 'fa-trash',
                    destructive: true,
                    onClick: () => remove('Vorlage'),
                  },
                ]}
              />
            }
          >
            {heading('Vorlage')}
          </Accordion.Head>
          <Accordion.Content>Gespeicherte Vorlage</Accordion.Content>
        </Accordion>
        <Accordion id="Archiv">
          <Accordion.Head>{heading('Archiv')}</Accordion.Head>
          <Accordion.Content>
            <AccordionGroup
              reorder={{
                order,
                canMove: () => true,
                handleLabel: (name) => name + ' verschieben',
                instructions:
                  'Mit Eingabe aufnehmen, mit Pfeiltasten bewegen und mit Eingabe ablegen. Escape bricht ab.',
                announcement: (name, index, total) =>
                  name + ' an Position ' + (index + 1) + ' von ' + total,
                onReorder: (name, index) => {
                  const next = order.filter((item) => item !== name);
                  next.splice(index, 0, name);
                  setOrder(next);
                },
              }}
            >
              {order.map((name) => (
                <Accordion id={name} key={name}>
                  <Accordion.Head actions={deleteAction(name)}>{heading(name)}</Accordion.Head>
                  <Accordion.Content>Archivierter Eintrag</Accordion.Content>
                </Accordion>
              ))}
            </AccordionGroup>
          </Accordion.Content>
        </Accordion>
      </AccordionGroup>
      <p role="status">{message}</p>
    </div>
  );
}

DeleteActionExample.displayName = 'DeleteActionExample';
