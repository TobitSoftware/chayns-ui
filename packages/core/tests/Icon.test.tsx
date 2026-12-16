import { createRef } from 'react';
import { renderToString } from 'react-dom/server';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import Icon from '../src/components/icon/Icon.js';

describe('Icon', () => {
  it('renders decorative Regular/Solid glyphs with stable weight wrappers', () => {
    const { container } = render(<Icon icon="fa-user" />);
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('.chayns-icon__weight .far.fa-user')).toBeInTheDocument();
    expect(
      container.querySelector('.chayns-icon__weight--active .fas.fa-user'),
    ).toBeInTheDocument();
    expect(container.firstElementChild).not.toHaveAttribute('tabindex');
    expect(container.firstElementChild).not.toHaveAttribute('interactive');
  });

  it('forwards native span props, events and ref with labelled semantics', () => {
    const ref = createRef<HTMLSpanElement>();
    const click = vi.fn();
    render(
      <Icon
        aria-label="Person"
        className="consumer-icon"
        data-purpose="identity"
        icon="fa-user"
        interactive={false}
        onClick={click}
        ref={ref}
      />,
    );
    const icon = screen.getByRole('img', { name: 'Person' });
    expect(icon).toBe(ref.current);
    expect(icon).toHaveClass('chayns-icon', 'consumer-icon');
    expect(icon).toHaveAttribute('data-purpose', 'identity');
    expect(icon).not.toHaveAttribute('aria-hidden');
    fireEvent.click(icon);
    expect(click).toHaveBeenCalledOnce();
  });

  it('preserves explicit native accessibility overrides and labelledby', () => {
    const { rerender } = render(
      <>
        <span id="icon-name">Person</span>
        <Icon aria-labelledby="icon-name" icon="fa-user" />
      </>,
    );
    expect(screen.getByRole('img', { name: 'Person' })).toBeInTheDocument();
    rerender(<Icon aria-label="Person" aria-hidden="true" icon="fa-user" role="presentation" />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByRole('presentation', { hidden: true })).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('locks informative icons and gives controlled active precedence', () => {
    const { container, rerender } = render(<Icon icon="fa-user" interactive={false} />);
    const weights = () => container.querySelectorAll<HTMLElement>('.chayns-icon__weight');
    expect(weights()[0]).toHaveStyle({ display: 'inline-flex' });
    expect(weights()[1]).toHaveStyle({ display: 'none' });
    rerender(<Icon active icon="fa-user" interactive={false} />);
    expect(weights()[0]).toHaveStyle({ display: 'none' });
    expect(weights()[1]).toHaveStyle({ display: 'inline-flex' });
    rerender(<Icon active={false} icon="fa-user" />);
    expect(weights()[0]).toHaveStyle({ display: 'inline-flex' });
    expect(weights()[1]).toHaveStyle({ display: 'none' });
    rerender(<Icon icon="fa-user" />);
    expect(weights()[0]?.style.display).toBe('');
    expect(weights()[1]?.style.display).toBe('');
  });

  it.each(['fab fa-github', 'fa-brands fa-github', 'ts-logo'] as const)(
    'does not add Classic weights to %s',
    (icon) => {
      const { container } = render(<Icon active icon={icon} />);
      expect(container.querySelector('.far, .fas')).not.toBeInTheDocument();
      expect(container.querySelector('i')).toHaveAttribute('class', icon);
    },
  );

  it('renders without browser globals on the server', () => {
    expect(renderToString(<Icon icon="fa-user" />)).toContain('far fa-user');
  });
});
it.each(['regular', 'solid', 'light', 'duotone', 'sharp'] as const)(
  'fixes the preview family %s',
  (iconStyle) => {
    const { container } = render(<Icon icon="fa-star" iconStyle={iconStyle} active />);
    const icon = container.querySelector('i');
    expect(icon).toHaveClass('fa-' + iconStyle);
    if (iconStyle === 'duotone' || iconStyle === 'sharp') expect(icon).toHaveClass('fa-solid');
    expect(icon?.parentElement).toHaveStyle({ display: 'inline-flex' });
  },
);
