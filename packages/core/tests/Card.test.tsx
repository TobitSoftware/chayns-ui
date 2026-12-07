import { createRef } from 'react';
import { renderToString } from 'react-dom/server';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import Card from '../src/components/card/Card.js';

describe('Card', () => {
  it('renders one surface container with children', () => {
    const { container } = render(<Card>Inhalt</Card>);
    const card = container.firstElementChild;

    expect(container.children).toHaveLength(1);
    expect(card).toHaveClass('chayns-card');
    expect(card).toHaveTextContent('Inhalt');
    expect(card).not.toHaveClass('chayns-card--sectioned');
  });

  it('renders the optional semantic header and leading icon', () => {
    render(
      <Card>
        <Card.Header icon="fa-chart-line">Q3-Budget</Card.Header>
        <p>Freigegeben</p>
      </Card>,
    );

    expect(screen.getByText('Q3-Budget')).toHaveClass('chayns-card__header-content');
    expect(document.querySelector('.chayns-card__header-icon')).toBeInTheDocument();
  });

  it('renders the direct parts in order and forwards their native props and refs', () => {
    const headerRef = createRef<HTMLElement>();
    const contentRef = createRef<HTMLDivElement>();
    const footerRef = createRef<HTMLElement>();
    const { container } = render(
      <Card>
        <Card.Header ref={headerRef} data-part="header" className="custom-header">
          Header
        </Card.Header>
        <Card.Content ref={contentRef} data-part="content" className="custom-content">
          Content
        </Card.Content>
        <Card.Footer ref={footerRef} data-part="footer" className="custom-footer">
          Footer
        </Card.Footer>
      </Card>,
    );

    const card = container.firstElementChild;
    expect(card).toHaveClass('chayns-card--sectioned');
    expect(Array.from(card!.children)).toEqual([
      headerRef.current,
      contentRef.current,
      footerRef.current,
    ]);
    expect(headerRef.current).toHaveClass('chayns-card__header', 'custom-header');
    expect(contentRef.current).toHaveClass('chayns-card__content', 'custom-content');
    expect(footerRef.current).toHaveClass('chayns-card__footer', 'custom-footer');
    expect(headerRef.current).toHaveAttribute('data-part', 'header');
    expect(contentRef.current).toHaveAttribute('data-part', 'content');
    expect(footerRef.current).toHaveAttribute('data-part', 'footer');
    expect(headerRef.current?.tagName).toBe('HEADER');
    expect(contentRef.current?.tagName).toBe('DIV');
    expect(footerRef.current?.tagName).toBe('FOOTER');
  });

  it('wraps consecutive direct content around parts without changing its order', () => {
    const { container } = render(
      <Card>
        <span>Before</span>
        <Card.Header>Header</Card.Header>
        <p>First</p>
        <p>Second</p>
        <Card.Footer>Footer</Card.Footer>
        After
      </Card>,
    );
    const parts = Array.from(container.firstElementChild!.children);

    expect(parts.map((part) => part.textContent)).toEqual([
      'Before',
      'Header',
      'FirstSecond',
      'Footer',
      'After',
    ]);
    expect(parts[0]).toHaveClass('chayns-card__content');
    expect(parts[2]).toHaveClass('chayns-card__content');
    expect(parts[2]?.children).toHaveLength(2);
    expect(parts[4]).toHaveClass('chayns-card__content');
  });

  it('preserves direct content when a sibling is inserted in its group', () => {
    const { rerender } = render(
      <Card>
        <Card.Header key="header">Header</Card.Header>
        <input key="input" aria-label="Name" defaultValue="Initial" />
      </Card>,
    );
    const input = screen.getByLabelText<HTMLInputElement>('Name');
    input.value = 'Edited';

    rerender(
      <Card>
        <Card.Header key="header">Header</Card.Header>
        <span key="new">New</span>
        <input key="input" aria-label="Name" defaultValue="Initial" />
      </Card>,
    );

    expect(screen.getByLabelText('Name')).toBe(input);
    expect(input).toHaveValue('Edited');
  });

  it.each(['content', 'footer'] as const)('supports a %s part on its own', (part) => {
    const { container } = render(
      <Card>
        {part === 'content' ? (
          <Card.Content>Content</Card.Content>
        ) : (
          <Card.Footer>Footer</Card.Footer>
        )}
      </Card>,
    );
    expect(container.firstElementChild).toHaveClass('chayns-card--sectioned');
    expect(container.firstElementChild?.children).toHaveLength(1);
  });

  it('forwards native props, className and ref', () => {
    const ref = createRef<HTMLDivElement>();

    render(
      <Card
        aria-label="Zusammenfassung"
        className="consumer-class"
        data-purpose="example"
        ref={ref}
      >
        Inhalt
      </Card>,
    );

    const card = screen.getByLabelText('Zusammenfassung');

    expect(card).toBe(ref.current);
    expect(card).toHaveClass('chayns-card', 'consumer-class');
    expect(card).toHaveAttribute('data-purpose', 'example');
  });

  it('suppresses the decorative hover treatment without forwarding its prop', () => {
    const { container } = render(<Card disableHover>Inhalt</Card>);
    const card = container.firstElementChild;

    expect(card).toHaveClass('chayns-card', 'chayns-card--hover-disabled');
    expect(card).not.toHaveAttribute('disablehover');
  });

  it('renders safely on the server', () => {
    const markup = renderToString(<Card>Server surface</Card>);

    expect(markup).toContain('chayns-card');
    expect(markup).toContain('Server surface');
  });
});
