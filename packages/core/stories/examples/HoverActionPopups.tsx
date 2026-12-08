import { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import Button from '../../src/components/button/Button.js';
import DateTimePicker from '../../src/components/date-time-picker/DateTimePicker.js';
import List from '../../src/components/list/List.js';
import MessageBubble from '../../src/components/message-bubble/MessageBubble.js';
import type { MessageBubbleHoverAction } from '../../src/components/message-bubble/MessageBubble.types.js';

function HoverActionPopups({ owner }: { owner: 'list' | 'message' }) {
  const [priority, setPriority] = useState('Normal');
  const [date, setDate] = useState<Date | null>(new Date(2026, 11, 8, 10, 30));
  const [note, setNote] = useState('');
  const actions: MessageBubbleHoverAction[] = [
    {
      id: 'priority',
      icon: 'fa-flag',
      title: 'Priorität',
      popup: ({ close }) => (
        <List aria-label="Priorität auswählen">
          {['Normal', 'Hoch'].map((value) => (
            <List.Item key={value}>
              <List.Item.Action
                onClick={() => {
                  setPriority(value);
                  close();
                }}
              >
                {value}
              </List.Item.Action>
            </List.Item>
          ))}
        </List>
      ),
    },
    {
      id: 'date',
      icon: 'fa-calendar',
      title: 'Termin',
      popup: ({ close }) => (
        <>
          <DateTimePicker
            inline
            mode="date"
            label="Wiedervorlage"
            locale="de-DE"
            placeholder="Datum auswählen"
            value={date}
            onChange={setDate}
            wheelLabels={{
              day: 'Tag',
              month: 'Monat',
              year: 'Jahr',
              hour: 'Stunde',
              minute: 'Minute',
              dayPeriod: 'Tageszeit',
            }}
          />
          <Button variant="ghost" onClick={close}>
            Termin übernehmen
          </Button>
        </>
      ),
    },
    {
      id: 'note',
      icon: 'fa-pen',
      title: 'Notiz',
      popup: ({ close }) => (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const value = new FormData(event.currentTarget).get('note');
            setNote(typeof value === 'string' ? value : '');
            close();
          }}
        >
          <label>
            Notiztext <input name="note" defaultValue={note} />
          </label>
          <Button variant="ghost" type="submit">
            Notiz speichern
          </Button>
        </form>
      ),
    },
  ];
  return (
    <div style={{ width: 400, maxWidth: '100%' }}>
      {owner === 'message' ? (
        <MessageBubble
          id="popup-message"
          type="other"
          locale="de-DE"
          aria-label="Nachricht mit Popup-Aktionen"
          hoverActions={actions}
          content={
            <div style={{ paddingBottom: 'var(--k44)' }}>
              Bitte prüfe den Kundenreport für unseren nächsten Termin.
            </div>
          }
        />
      ) : (
        <List aria-label="Nachrichten">
          <List.Item appearance="three-line" hoverActions={actions}>
            <List.Item.Action>
              <List.Item.Body sender="Anna Müller" info="09:12">
                <List.Item.Title>Kundenreport</List.Item.Title>
                <List.Item.Description>
                  Bitte prüfe den Report für unseren nächsten Termin.
                </List.Item.Description>
              </List.Item.Body>
            </List.Item.Action>
          </List.Item>
        </List>
      )}
      <p>Priorität: {priority}</p>
      <p>Termin: {date?.toLocaleDateString('de-DE')}</p>
      <p>Notiz: {note}</p>
      <button type="button">Außerhalb</button>
    </div>
  );
}
HoverActionPopups.displayName = 'HoverActionPopups';
export default HoverActionPopups;

export async function exerciseHoverActionPopups(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  const body = within(document.body);
  const root = canvasElement.querySelector<HTMLElement>(
    '.chayns-message-bubble, .chayns-list-item',
  )!;
  root.querySelector<HTMLElement>('.chayns-list-item__action')?.focus();
  if (root.classList.contains('chayns-message-bubble')) root.focus();
  const trigger = canvas.getByRole('button', { name: 'Priorität' });
  await userEvent.click(trigger);
  const selection = body.getByRole('dialog', { name: 'Priorität' });
  await expect(within(selection).getByRole('button', { name: 'Normal' })).toHaveFocus();
  await userEvent.unhover(root);
  await waitFor(async () => {
    await expect(getComputedStyle(trigger.parentElement!).opacity).toBe('1');
  });
  await userEvent.click(within(selection).getByRole('button', { name: 'Hoch' }));
  await expect(canvas.getByText('Priorität: Hoch')).toBeInTheDocument();
  await expect(trigger).toHaveFocus();
  await userEvent.click(canvas.getByRole('button', { name: 'Termin' }));
  const dateDialog = body.getByRole('dialog', { name: 'Termin' });
  const wheels = within(dateDialog).getAllByRole('listbox');
  await expect(wheels.length).toBe(3);
  await expect(wheels[0]).toHaveFocus();
  await userEvent.keyboard('{ArrowDown}');
  await userEvent.tab();
  await expect(wheels[1]).toHaveFocus();
  await expect(dateDialog).toBeInTheDocument();
  await userEvent.keyboard('{Escape}');
  await expect(body.queryByRole('dialog')).not.toBeInTheDocument();
  await expect(canvas.getByRole('button', { name: 'Termin' })).toHaveFocus();
  await userEvent.click(canvas.getByRole('button', { name: 'Notiz' }));
  const noteDialog = body.getByRole('dialog', { name: 'Notiz' });
  await expect(within(noteDialog).getByRole('textbox', { name: 'Notiztext' })).toHaveFocus();
  await userEvent.keyboard('Nachfragen');
  await userEvent.tab();
  await userEvent.keyboard('{Enter}');
  await expect(canvas.getByText('Notiz: Nachfragen')).toBeInTheDocument();
  await userEvent.click(canvas.getByRole('button', { name: 'Notiz' }));
  await userEvent.tab({ shift: true });
  await expect(body.queryByRole('dialog')).not.toBeInTheDocument();
  await expect(canvas.getByRole('button', { name: 'Außerhalb' })).toHaveFocus();
  root.querySelector<HTMLElement>('.chayns-list-item__action')?.focus();
  if (root.classList.contains('chayns-message-bubble')) root.focus();
  await userEvent.click(canvas.getByRole('button', { name: 'Notiz' }));
  await userEvent.click(canvas.getByRole('button', { name: 'Außerhalb' }));
  await expect(body.queryByRole('dialog')).not.toBeInTheDocument();
  await expect(canvas.getByRole('button', { name: 'Außerhalb' })).toHaveFocus();
}
