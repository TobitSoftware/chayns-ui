import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import CalendarSourceList from '../src/components/calendar-source-list/CalendarSourceList.js';

describe('CalendarSourceList', () => {
  it('groups calendars under headings and reports toggles', async () => {
    const onToggle = vi.fn();
    const user = userEvent.setup();
    render(
      <CalendarSourceList
        data-purpose="sources"
        groups={[
          {
            id: 'mine',
            label: 'Meine Kalender',
            sources: [
              {
                id: 'work',
                name: 'Kalender',
                color: '#2e9e5b',
                checked: true,
                action: <button type="button">Optionen</button>,
              },
            ],
          },
          {
            id: 'other',
            label: 'Weitere Kalender',
            sources: [{ id: 'rooms', name: 'Räume', checked: false }],
          },
        ]}
        footer={<button type="button">Verwalten</button>}
        onToggle={onToggle}
      />,
    );

    expect(screen.getByRole('heading', { level: 3, name: 'Meine Kalender' })).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Weitere Kalender' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Optionen' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Verwalten' })).toBeInTheDocument();

    await user.click(screen.getByRole('checkbox', { name: 'Kalender' }));
    await user.click(screen.getByRole('checkbox', { name: 'Räume' }));
    expect(onToggle.mock.calls).toEqual([
      ['work', false],
      ['rooms', true],
    ]);
  });
});
