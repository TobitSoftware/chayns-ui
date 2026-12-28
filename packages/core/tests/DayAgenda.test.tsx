import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import DayAgenda from '../src/components/day-agenda/DayAgenda.js';

describe('DayAgenda', () => {
  it('keeps link events and adds selectable, coloured and status events', async () => {
    const onSelect = vi.fn();
    const user = userEvent.setup();
    render(
      <DayAgenda
        dayLabel="Montag"
        recurringLabel="Serientermin"
        groups={[
          {
            id: 'g',
            timeLabel: '09:00',
            events: [
              {
                id: 'link',
                title: 'Verlinkt',
                sourceLabel: 'Team',
                timeLabel: '09:00–09:20',
                href: '/events/link',
              },
              {
                id: 'select',
                title: 'Auswählbar',
                sourceLabel: 'Kalender',
                timeLabel: '09:00–10:00',
                location: 'M7',
                color: '#7c3aed',
                status: 'cancelled',
                response: 'needsAction',
                statusLabel: 'Abgesagt',
                isRecurring: true,
                onSelect,
              },
            ],
          },
        ]}
      />,
    );

    expect(screen.getByRole('link', { name: 'Verlinkt' })).toHaveAttribute('href', '/events/link');
    expect(screen.getByText('09:00–09:20 · Team')).toBeInTheDocument();
    expect(screen.getByText('09:00–10:00 · M7 · Kalender · Abgesagt')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Serientermin' })).toBeInTheDocument();

    const button = screen.getByRole('button', { name: 'Auswählbar' });
    const card = button.closest('li');
    expect(card).toHaveAttribute('data-cancelled');
    expect(card).toHaveAttribute('data-needs-action');
    expect(card).toHaveAttribute('data-selectable');
    expect(card?.style.getPropertyValue('--chayns-agenda-source')).toBe('#7c3aed');

    await user.click(button);
    button.focus();
    await user.keyboard(' ');
    expect(onSelect.mock.calls).toEqual([['select'], ['select']]);
  });

  it('shows a decorative header icon and no legend without sources', () => {
    const { container } = render(<DayAgenda dayLabel="Heute" icon="fa-calendar" groups={[]} />);

    const heading = screen.getByRole('heading', { name: 'Heute', level: 3 });
    expect(heading.querySelector('.chayns-icon')).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('.chayns-day-agenda__sources')).not.toBeInTheDocument();
  });
});
