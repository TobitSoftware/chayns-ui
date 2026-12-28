import { renderToString } from 'react-dom/server';
import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import Accordion from '../src/components/accordion/Accordion.js';
import AccordionGroup from '../src/components/accordion-group/AccordionGroup.js';
import List from '../src/components/list/List.js';

describe('Accordion', () => {
  it('keeps named controls separate and omits actions when disabled', async () => {
    const ref = createRef<HTMLButtonElement>();
    const move = vi.fn();
    const action = vi.fn();
    const toggle = vi.fn();
    const user = userEvent.setup();
    const item = (disabled: boolean) => (
      <Accordion disabled={disabled} onOpenChange={toggle}>
        <Accordion.Head
          actions={
            <button type="button" onClick={action}>
              Edit
            </button>
          }
          dragHandle={{
            'aria-label': 'Move',
            ref,
            draggable: true,
            onClick: move,
            className: 'handle',
          }}
        >
          <Accordion.Head.Content title="Section" />
        </Accordion.Head>
        <Accordion.Content>Body</Accordion.Content>
      </Accordion>
    );
    expect(renderToString(item(false))).toContain('fa-grip-dots-vertical');
    expect(renderToString(item(false))).toContain('chayns-accordion--has-actions');
    expect(renderToString(item(true))).not.toContain('chayns-accordion--has-actions');
    const { rerender } = render(item(false));
    const header = screen.getByRole('button', { name: 'Section' });
    const grip = screen.getByRole('button', { name: 'Move' });
    expect(ref.current).toBe(grip);
    expect(grip).toHaveClass('handle');
    expect(grip).toHaveAttribute('type', 'button');
    expect(grip).toHaveAttribute('draggable', 'true');
    await user.click(screen.getByRole('button', { name: 'Edit' }));
    await user.tab();
    expect(grip).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(move).toHaveBeenCalledOnce();
    expect(action).toHaveBeenCalledOnce();
    expect(toggle).not.toHaveBeenCalled();
    rerender(item(true));
    expect(header.parentElement).not.toHaveClass('chayns-accordion--has-actions');
    expect(header.parentElement).not.toHaveAttribute('data-actions-active');
    expect(ref.current).toBeNull();
    expect(screen.getAllByRole('button')).toEqual([header]);
  });

  it('preserves nested siblings beside explicit content within one owning panel', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Accordion defaultOpen title="Outer">
        <Accordion.Content ref={ref} data-content="ordinary">
          Introduction
        </Accordion.Content>
        <Accordion defaultOpen title="Inner">
          <Accordion.Content>Details</Accordion.Content>
        </Accordion>
      </Accordion>,
    );
    const panel = screen.getByRole('region', { name: 'Outer' });
    expect(ref.current).toBe(panel);
    expect(panel).toHaveAttribute('data-content', 'ordinary');
    expect(panel).toHaveTextContent('Introduction');
    const nested = screen
      .getByRole('button', { name: 'Inner' })
      .closest<HTMLElement>('.chayns-accordion');
    expect(nested).toHaveClass('chayns-accordion--wrapped');
    const padded = panel.querySelector('.chayns-accordion__content');
    expect(padded).toHaveTextContent('Introduction');
    expect(padded).not.toContainElement(nested);
    expect(screen.getAllByRole('region')).toHaveLength(2);
  });

  it('keeps a nested list unwrapped and excludes compound header parts from the panel', () => {
    render(
      <Accordion appearance="list" defaultOpen>
        <Accordion.Head>
          <Accordion.Head.Content title="Entries" />
        </Accordion.Head>
        <List>
          <List.Item>
            <List.Item.Action>Entry</List.Item.Action>
          </List.Item>
        </List>
      </Accordion>,
    );
    const panel = screen.getByRole('region', { name: 'Entries' });
    expect(panel.querySelector('.chayns-accordion__content')).toBeNull();
    expect(panel).toContainElement(screen.getByRole('list'));
    expect(panel.querySelector('.chayns-accordion__header')).toBeNull();
    expect(screen.getAllByRole('button', { name: 'Entries' })).toHaveLength(1);
  });

  it('forwards compatible native span props and refs on public header parts', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Accordion>
        <Accordion.Head>
          <Accordion.Head.Content title="Section" ref={ref} data-part="content" />
        </Accordion.Head>
        <Accordion.Content>Body</Accordion.Content>
      </Accordion>,
    );
    expect(ref.current).toHaveAttribute('data-part', 'content');
    expect(ref.current).toHaveTextContent('Section');
  });

  it('forwards native root props and ref to the Accordion root', () => {
    const rootRef = createRef<HTMLDivElement>();

    render(
      <Accordion aria-label="Details" data-purpose="accordion" ref={rootRef} title="Titel">
        Inhalt
      </Accordion>,
    );

    expect(rootRef.current).toHaveAttribute('data-purpose', 'accordion');
    expect(rootRef.current).toHaveAttribute('aria-label', 'Details');
    expect(rootRef.current).toHaveClass('chayns-accordion');
  });

  it('renders closed from the first paint and wires its header to an inert labelled panel', () => {
    render(<Accordion title="Titel">Inhalt</Accordion>);

    const header = screen.getByRole('button', { name: 'Titel' });
    const panel = screen.getByRole('region', { hidden: true });

    expect(header).toHaveAttribute('aria-expanded', 'false');
    expect(header).toHaveAttribute('aria-controls', panel.id);
    expect(panel).toHaveAttribute('aria-labelledby', header.id);
    expect(panel).toHaveAttribute('aria-hidden', 'true');
    expect(panel).toHaveAttribute('inert');
    expect(panel).toHaveStyle({ gridTemplateRows: 'var(--chayns-accordion-row, 0fr)' });
  });

  it('toggles uncontrolled open state on click', async () => {
    const user = userEvent.setup();
    render(<Accordion title="Titel">Inhalt</Accordion>);

    const header = screen.getByRole('button', { name: 'Titel' });
    expect(header).toHaveAttribute('aria-expanded', 'false');

    await user.click(header);
    expect(header).toHaveAttribute('aria-expanded', 'true');
    expect(header.closest('.chayns-accordion')).toHaveClass('chayns-accordion--open');
    expect(screen.getByRole('region', { name: 'Titel' })).not.toHaveAttribute('inert');
  });

  it('respects the controlled open prop and reports intended changes', async () => {
    const user = userEvent.setup();
    const handleOpenChange = vi.fn();

    render(
      <Accordion onOpenChange={handleOpenChange} open title="Titel">
        Inhalt
      </Accordion>,
    );

    const header = screen.getByRole('button', { name: 'Titel' });
    expect(header).toHaveAttribute('aria-expanded', 'true');

    await user.click(header);

    expect(handleOpenChange).toHaveBeenCalledWith(false);
    expect(header).toHaveAttribute('aria-expanded', 'true');
  });

  it('renders as standalone at the top level', () => {
    render(<Accordion title="Titel">Inhalt</Accordion>);

    expect(screen.getByRole('button', { name: 'Titel' }).closest('.chayns-accordion')).toHaveClass(
      'chayns-accordion--standalone',
    );
  });

  it('renders the Bodywork list presentation with a subtitle and fixed panel alignment', () => {
    render(
      <Accordion
        appearance="list"
        defaultOpen
        leading={<span>EF</span>}
        subtitle="Freigabe durch Eva Sommer"
        title="Q3-Budget"
      >
        Inhalt
      </Accordion>,
    );

    const root = screen
      .getByRole('button', { name: /Q3-Budget.*Freigabe durch Eva Sommer/ })
      .closest<HTMLElement>('.chayns-accordion');
    expect(root).toHaveClass('chayns-accordion--list');
    expect(root?.querySelector('.chayns-accordion__subtitle')).toHaveTextContent(
      'Freigabe durch Eva Sommer',
    );
  });

  it('supports the documented compound Head and Content contract', async () => {
    const user = userEvent.setup();

    render(
      <Accordion>
        <Accordion.Head>
          <Accordion.Head.Leading>Icon</Accordion.Head.Leading>
          <Accordion.Head.Content subtitle="Untertitel" title="Titel" />
          <Accordion.Head.Trailing>Badge</Accordion.Head.Trailing>
        </Accordion.Head>
        <Accordion.Content>Inhalt</Accordion.Content>
      </Accordion>,
    );

    const header = screen.getByRole('button', { name: /Icon.*Titel.*Untertitel.*Badge/ });
    expect(header).toHaveAttribute('aria-expanded', 'false');
    const panel = screen.getByRole('region', { hidden: true });
    expect(panel).toHaveAttribute('aria-hidden', 'true');

    await user.click(header);
    expect(panel).toHaveAttribute('aria-hidden', 'false');
  });

  it('auto-detects nesting and renders the inner accordion as wrapped', async () => {
    const user = userEvent.setup();

    render(
      <Accordion defaultOpen title="Außen">
        <Accordion title="Innen">Verschachtelt</Accordion>
      </Accordion>,
    );

    const inner = screen
      .getByRole('button', { name: 'Innen' })
      .closest<HTMLElement>('.chayns-accordion');
    expect(inner).toHaveClass('chayns-accordion--wrapped');
    expect(inner).not.toHaveClass('chayns-accordion--standalone');

    // sanity: interaction still works on the nested accordion
    await user.click(screen.getByRole('button', { name: 'Innen' }));
    expect(screen.getByRole('button', { name: 'Innen' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('does not toggle when disabled', async () => {
    const user = userEvent.setup();
    const handleOpenChange = vi.fn();

    render(
      <Accordion disabled onOpenChange={handleOpenChange} title="Titel">
        Inhalt
      </Accordion>,
    );

    const header = screen.getByRole('button', { name: 'Titel' });
    expect(header).toBeDisabled();

    await user.click(header);
    expect(handleOpenChange).not.toHaveBeenCalled();
  });

  it('renders safely on the server', () => {
    const markup = renderToString(<Accordion title="Titel">Inhalt</Accordion>);

    expect(markup).toContain('chayns-accordion--standalone');
    expect(markup).toContain('Titel');
  });
});

describe('AccordionGroup', () => {
  it('forwards native root props and ref to the group root', () => {
    const rootRef = createRef<HTMLDivElement>();

    render(
      <AccordionGroup aria-label="Sections" data-purpose="accordion-group" ref={rootRef}>
        <Accordion id="a" title="A">
          Inhalt A
        </Accordion>
      </AccordionGroup>,
    );

    expect(rootRef.current).toHaveAttribute('data-purpose', 'accordion-group');
    expect(rootRef.current).toHaveAttribute('aria-label', 'Sections');
    expect(rootRef.current).toHaveClass('chayns-accordion-group');
  });

  it('keeps items mutually exclusive', async () => {
    const user = userEvent.setup();

    render(
      <AccordionGroup>
        <Accordion id="a" title="A">
          Inhalt A
        </Accordion>
        <Accordion id="b" title="B">
          Inhalt B
        </Accordion>
      </AccordionGroup>,
    );

    const a = screen.getByRole('button', { name: 'A' });
    const b = screen.getByRole('button', { name: 'B' });

    await user.click(a);
    expect(a).toHaveAttribute('aria-expanded', 'true');
    expect(b).toHaveAttribute('aria-expanded', 'false');

    await user.click(b);
    expect(a).toHaveAttribute('aria-expanded', 'false');
    expect(b).toHaveAttribute('aria-expanded', 'true');
  });

  it('closes the open item when its header is clicked again', async () => {
    const user = userEvent.setup();

    render(
      <AccordionGroup defaultOpenId="a">
        <Accordion id="a" title="A">
          Inhalt A
        </Accordion>
        <Accordion id="b" title="B">
          Inhalt B
        </Accordion>
      </AccordionGroup>,
    );

    const a = screen.getByRole('button', { name: 'A' });
    expect(a).toHaveAttribute('aria-expanded', 'true');

    await user.click(a);
    expect(a).toHaveAttribute('aria-expanded', 'false');
  });

  it('renders grouped items with the grouped variant', () => {
    render(
      <AccordionGroup>
        <Accordion id="a" title="A">
          Inhalt A
        </Accordion>
      </AccordionGroup>,
    );

    expect(screen.getByRole('button', { name: 'A' }).closest('.chayns-accordion')).toHaveClass(
      'chayns-accordion--grouped',
    );
  });

  it('supports controlled open state', async () => {
    const user = userEvent.setup();
    const handleOpenChange = vi.fn();

    render(
      <AccordionGroup onOpenChange={handleOpenChange} openId="a">
        <Accordion id="a" title="A">
          Inhalt A
        </Accordion>
        <Accordion id="b" title="B">
          Inhalt B
        </Accordion>
      </AccordionGroup>,
    );

    expect(screen.getByRole('button', { name: 'A' })).toHaveAttribute('aria-expanded', 'true');

    await user.click(screen.getByRole('button', { name: 'B' }));

    expect(handleOpenChange).toHaveBeenCalledWith('b');
    // stays controlled by the prop until the parent updates it
    expect(screen.getByRole('button', { name: 'A' })).toHaveAttribute('aria-expanded', 'true');
  });
});

it.each([true, false])(
  'uses one add indicator and keeps group semantics (compound %s)',
  async (compound) => {
    const user = userEvent.setup();
    render(
      <AccordionGroup>
        <Accordion title="Berlin">Berlin</Accordion>
        {compound ? (
          <Accordion>
            <Accordion.Head add>
              <Accordion.Head.Content title="Add" />
            </Accordion.Head>
            <Accordion.Content>Form</Accordion.Content>
          </Accordion>
        ) : (
          <Accordion add title="Add">
            Form
          </Accordion>
        )}
        <Accordion disabled add title="Locked">
          Unavailable
        </Accordion>
      </AccordionGroup>,
    );
    const add = screen.getByRole('button', { name: 'Add' });
    expect(add.querySelectorAll('.chayns-icon')).toHaveLength(1);
    expect(add.querySelector('.fa-plus')).toBeInTheDocument();
    expect(add.querySelector('.fa-chevron-right')).toBeNull();
    expect(add).not.toHaveAttribute('add');
    const other = screen.getByRole('button', { name: 'Berlin' });
    await user.click(other);
    await user.tab();
    expect(add).toHaveFocus();
    await user.keyboard(' ');
    expect(other).toHaveAttribute('aria-expanded', 'false');
    expect(add).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: 'Add' }).id).toBe(add.getAttribute('aria-controls'));
    await user.keyboard('{Enter}');
    expect(add).toHaveFocus();
    expect(add).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('button', { name: 'Locked' })).toBeDisabled();
  },
);
