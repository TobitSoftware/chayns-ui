import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import Accordion from '../src/components/accordion/Accordion.js';
import AccordionGroup from '../src/components/accordion-group/AccordionGroup.js';

describe('AccordionGroup', () => {
  it('owns the group root DOM contract', () => {
    const rootRef = createRef<HTMLDivElement>();

    render(
      <AccordionGroup aria-label="Sections" data-purpose="accordion-group" ref={rootRef}>
        <Accordion id="one" title="One">
          Content
        </Accordion>
      </AccordionGroup>,
    );

    expect(rootRef.current).toHaveAttribute('aria-label', 'Sections');
    expect(rootRef.current).toHaveAttribute('data-purpose', 'accordion-group');
    expect(rootRef.current).toHaveClass('chayns-accordion-group');
  });

  it('keeps grouping and wrapped nesting independent', async () => {
    const user = userEvent.setup();

    render(
      <AccordionGroup defaultOpenId="outer">
        <Accordion id="outer" title="Outer">
          <Accordion title="Nested">Nested content</Accordion>
        </Accordion>
        <Accordion id="sibling" title="Sibling">
          Sibling content
        </Accordion>
      </AccordionGroup>,
    );

    const nested = screen.getByRole('button', { name: 'Nested' });
    expect(nested.closest('.chayns-accordion')).toHaveClass('chayns-accordion--wrapped');

    await user.click(screen.getByRole('button', { name: 'Sibling' }));

    expect(screen.getByRole('button', { name: 'Outer' })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('button', { name: 'Sibling' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(nested.closest('.chayns-accordion')).toHaveClass('chayns-accordion--wrapped');
  });
});

it('keeps nested group exclusivity inside an open ancestor group', async () => {
  const user = userEvent.setup();
  render(
    <AccordionGroup defaultOpenId="outer">
      <Accordion id="outer" title="Outer">
        <AccordionGroup defaultOpenId="inner-one">
          <Accordion id="inner-one" title="Inner one">
            First
          </Accordion>
          <Accordion id="inner-two" title="Inner two">
            Second
          </Accordion>
        </AccordionGroup>
      </Accordion>
    </AccordionGroup>,
  );
  const first = screen.getByRole('button', { name: 'Inner one' });
  const second = screen.getByRole('button', { name: 'Inner two' });
  expect(first.closest('.chayns-accordion')).toHaveClass(
    'chayns-accordion--wrapped',
    'chayns-accordion--grouped',
  );
  await user.click(second);
  expect(first).toHaveAttribute('aria-expanded', 'false');
  expect(second).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('button', { name: 'Outer' })).toHaveAttribute('aria-expanded', 'true');
});

it('skips forbidden slots, cancels and waits for controlled order confirmation', async () => {
  const user = userEvent.setup();
  const onReorder = vi.fn();
  const group = (order: string[]) => (
    <AccordionGroup
      reorder={{
        order,
        canMove: (id, index) => id === 'a' && index !== 1,
        onReorder,
        instructions: 'Move',
        handleLabel: (id) => 'Move ' + id,
        announcement: (id, i) => id + ' at ' + (i + 1),
      }}
    >
      {order.map((id) => (
        <Accordion id={id} key={id} title={id}>
          Panel
        </Accordion>
      ))}
    </AccordionGroup>
  );
  const { rerender } = render(group(['a', 'b', 'c']));
  const grip = screen.getByRole('button', { name: 'Move a' });
  expect(screen.queryByRole('button', { name: 'Move b' })).toBeNull();
  grip.focus();
  await user.keyboard('{Enter}{ArrowDown}{Escape}');
  expect(grip).toHaveFocus();
  await user.keyboard('  ');
  expect(onReorder).not.toHaveBeenCalled();
  await user.keyboard('{Enter}{ArrowDown}{Enter}');
  expect(onReorder).toHaveBeenCalledExactlyOnceWith('a', 2);
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
  expect(screen.getByRole('button', { name: 'a' })).toHaveAttribute('aria-expanded', 'false');
  rerender(group(['b', 'c', 'a']));
  expect(screen.getByRole('status')).toHaveTextContent('a at 3');
  await user.keyboard('{Enter}{ArrowUp}');
  rerender(group(['a', 'b', 'c']));
  expect(grip).toHaveAttribute('aria-pressed', 'false');
  expect(onReorder).toHaveBeenCalledTimes(1);
});

it('keeps locked sources and drafts inert even with a legacy handle, and rejects a different group', async () => {
  const user = userEvent.setup();
  const onReorder = vi.fn();
  const order = ['first', 'locked', 'draft', 'last'];
  render(
    <>
      <AccordionGroup
        reorder={{
          order,
          canMove: (id, index) => id === 'first' && index === 3,
          onReorder,
          handleLabel: (id) => 'Move ' + id,
          instructions: 'Move',
          announcement: (id) => id,
        }}
      >
        {order.map((id) => (
          <Accordion key={id} id={id}>
            <Accordion.Head dragHandle={{ 'aria-label': 'Legacy' }}>
              <Accordion.Head.Content title={id} />
            </Accordion.Head>
          </Accordion>
        ))}
      </AccordionGroup>
      <AccordionGroup>
        <Accordion title="Outside" id="outside" />
      </AccordionGroup>
    </>,
  );
  expect(screen.queryAllByRole('button', { name: 'Legacy' })).toHaveLength(0);
  expect(document.getElementById('locked')).not.toHaveClass('chayns-accordion--has-actions');
  expect(document.getElementById('first')).toHaveClass('chayns-accordion--has-actions');
  const grip = screen.getByRole('button', { name: 'Move first' });
  grip.focus();
  await user.keyboard('{Enter}');
  await user.click(screen.getByRole('button', { name: 'Outside' }));
  expect(grip).toHaveAttribute('aria-pressed', 'false');
  expect(onReorder).not.toHaveBeenCalled();
});
