import { forwardRef, useId } from 'react';

import { Button, Card, DayAgenda, RadioGroup, SectionState } from '@chayns-ui/core';
import type { AgendaEvent, AgendaGroup, CardProps, DayAgendaProps } from '@chayns-ui/core';

export interface ScheduledEvent extends AgendaEvent {
  start: number;
  end: number;
  allDay?: boolean;
  spansDays?: boolean;
  groupLabel: string;
}
export interface AvailabilitySlot {
  id: string;
  label: string;
  description: string;
  available: boolean;
}
export interface CalendarProposal {
  id: string;
  revision: string;
  slots: readonly AvailabilitySlot[];
  selectedSlotId?: string;
}
export interface SchedulePlannerAdapter {
  dayLabel: string;
  events: readonly ScheduledEvent[];
  allDayLabel?: string;
  sources?: DayAgendaProps['sources'];
  previous?: DayAgendaProps['previous'];
  next?: DayAgendaProps['next'];
  proposal?: CalendarProposal;
  chooseSlot?: (proposalId: string, slotId: string) => void;
  invite?: (proposalId: string, slotId: string, availabilityRevision: string) => void;
  inviting?: boolean;
  invitationError?: string;
  invitationStatus?: string;
  followUp?: { eventId: string; description: string; create: (eventId: string) => void };
}
export interface SchedulePlannerProps extends Omit<CardProps, 'children'> {
  adapter: SchedulePlannerAdapter;
  labels: { proposal: string; invite: string; followUp: string; empty: string };
}

function groupOverlaps(events: readonly ScheduledEvent[]): AgendaGroup[] {
  const timed = events
    .filter((event) => !event.allDay && !event.spansDays)
    .sort((a, b) => a.start - b.start);
  const groups: { id: string; timeLabel: string; events: ScheduledEvent[] }[] = [];
  let overlapEnd = -Infinity;
  for (const event of timed) {
    const group = groups.at(-1);
    if (!group || event.start >= overlapEnd) {
      groups.push({ id: event.id, timeLabel: event.groupLabel, events: [event] });
      overlapEnd = event.end;
    } else {
      group.events.push(event);
      overlapEnd = Math.max(overlapEnd, event.end);
    }
  }
  return groups;
}

const SchedulePlanner = forwardRef<HTMLDivElement, SchedulePlannerProps>(function SchedulePlanner(
  { adapter, labels, ...cardProps },
  ref,
) {
  const id = useId();
  const { proposal, events, previous, next, sources, allDayLabel, followUp } = adapter;
  const groups = groupOverlaps(events);
  const allDay = events.filter((event) => event.allDay === true || event.spansDays === true);
  const selected = proposal?.slots.find(
    (slot) => slot.available && slot.id === proposal.selectedSlotId,
  );

  return (
    <Card {...cardProps} ref={ref} disableHover>
      <DayAgenda
        dayLabel={adapter.dayLabel}
        groups={groups}
        {...(sources ? { sources } : {})}
        {...(previous ? { previous } : {})}
        {...(next ? { next } : {})}
        {...(allDayLabel && allDay.length
          ? { allDay: { label: allDayLabel, events: allDay } }
          : {})}
      />
      {events.length ? null : <SectionState state="empty" title={labels.empty} />}
      {proposal ? (
        <Card role="region" aria-label={labels.proposal} disableHover>
          <Card.Header role="presentation" icon="fa-sparkles">
            <span role="heading" aria-level={3}>
              {labels.proposal}
            </span>
          </Card.Header>
          <RadioGroup
            aria-label={labels.proposal}
            name={id}
            value={proposal.selectedSlotId ?? ''}
            onValueChange={(value) => adapter.chooseSlot?.(proposal.id, value)}
          >
            {proposal.slots.map(({ id, label, description, available }) => (
              <RadioGroup.Radio
                key={id}
                value={id}
                description={description}
                disabled={!available || !adapter.chooseSlot}
              >
                {label}
              </RadioGroup.Radio>
            ))}
          </RadioGroup>
          {adapter.invitationError ? (
            <SectionState state="error" title={adapter.invitationError} />
          ) : null}
          {adapter.invitationStatus ? <span role="status">{adapter.invitationStatus}</span> : null}
          {adapter.invite ? (
            <Button
              variant="primary"
              icon="fa-paper-plane"
              disabled={!selected}
              loading={adapter.inviting === true}
              onClick={() => {
                if (selected) adapter.invite?.(proposal.id, selected.id, proposal.revision);
              }}
            >
              {labels.invite}
            </Button>
          ) : null}
        </Card>
      ) : null}
      {followUp ? (
        <Card disableHover>
          <Card.Header role="presentation">
            <span role="heading" aria-level={3}>
              {labels.followUp}
            </span>
          </Card.Header>
          <p>{followUp.description}</p>
          <Button variant="outline" onClick={() => followUp.create(followUp.eventId)}>
            {labels.followUp}
          </Button>
        </Card>
      ) : null}
    </Card>
  );
});
SchedulePlanner.displayName = 'SchedulePlanner';

export default SchedulePlanner;
