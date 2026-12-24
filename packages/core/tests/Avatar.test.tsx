import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import Avatar, { getColorFromInitials } from '../src/components/avatar/Avatar.js';

describe('Avatar', () => {
  it('uses the clickable presentation only with onClick', () => {
    const onClick = vi.fn();
    const { rerender } = render(<Avatar name="Peter Schmidt" />);
    const avatar = screen.getByRole('img', { name: 'Peter Schmidt' });
    expect(avatar).not.toHaveClass('chayns-avatar--clickable');

    rerender(<Avatar name="Peter Schmidt" onClick={onClick} />);
    expect(avatar).toHaveClass('chayns-avatar--clickable');
    fireEvent.click(avatar);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('renders initials from the first and last name words', () => {
    render(<Avatar name="Peter Schmidt" />);

    expect(screen.getByRole('img', { name: 'Peter Schmidt' })).toHaveTextContent('PS');
  });

  it('ignores email tokens and non-letter characters when deriving initials', () => {
    render(<Avatar name="Max Mustermann (mmustermann@hallo.com)" />);

    const initials = screen.getByRole('img', {
      name: 'Max Mustermann (mmustermann@hallo.com)',
    }).textContent;
    expect(initials).toBe('MM');
    expect(initials).toMatch(/^\p{L}+$/u);
  });

  it('supports Unicode letters in initials', () => {
    render(<Avatar name="Élodie Brontë" />);

    expect(screen.getByRole('img', { name: 'Élodie Brontë' })).toHaveTextContent('ÉB');
  });

  it('uses the first initial for a single-word name', () => {
    render(<Avatar name="Madonna" />);

    expect(screen.getByRole('img', { name: 'Madonna' })).toHaveTextContent('M');
  });

  it('derives a deterministic HSL color from the name', () => {
    expect(getColorFromInitials('Peter Schmidt')).toBe(
      'hsl(328 65% var(--chayns-avatar-initials-lightness))',
    );
    expect(getColorFromInitials('Peter Schmidt')).toBe(getColorFromInitials('Peter Schmidt'));
    expect(getColorFromInitials('Eva Fischer')).not.toBe(getColorFromInitials('Peter Schmidt'));
  });

  it('provides the derived initials color through a CSS custom property', () => {
    render(<Avatar name="Peter Schmidt" />);

    expect(screen.getByRole('img', { name: 'Peter Schmidt' })).toHaveAttribute(
      'style',
      '--chayns-avatar-initials-color: hsl(328 65% var(--chayns-avatar-initials-lightness));',
    );
  });

  it('supports the small avatar geometry', () => {
    render(<Avatar name="Peter Schmidt" size="small" />);

    expect(screen.getByRole('img', { name: 'Peter Schmidt' })).toHaveClass('chayns-avatar--small');
  });

  it('supports the Bodywork large geometry and native span ownership', () => {
    const ref = createRef<HTMLSpanElement>();

    render(<Avatar data-purpose="profile" name="Peter Schmidt" ref={ref} size="large" />);

    expect(ref.current).toHaveClass('chayns-avatar--large');
    expect(ref.current).toHaveAttribute('data-purpose', 'profile');
  });

  it('renders an image and falls back to initials when it fails', () => {
    render(<Avatar name="Peter Schmidt" src="/missing.jpg" />);

    const image = screen.getByRole('img', { name: 'Peter Schmidt' }).querySelector('img');
    expect(image).toHaveAttribute('src', '/missing.jpg');

    fireEvent.error(image!);

    expect(screen.getByRole('img', { name: 'Peter Schmidt' })).toHaveTextContent('PS');
    expect(screen.queryByRole('img', { name: '' })).not.toBeInTheDocument();
  });

  it('applies the optional background color only while an image is rendered', () => {
    render(<Avatar backgroundColor="rebeccapurple" name="Peter Schmidt" src="/avatar.png" />);

    const avatar = screen.getByRole('img', { name: 'Peter Schmidt' });
    expect(avatar).toHaveStyle({ backgroundColor: 'rgb(102, 51, 153)' });

    fireEvent.error(avatar.querySelector('img')!);

    expect(avatar.style.backgroundColor).toBe('');
    expect(avatar).toHaveTextContent('PS');
  });

  it('prefers the backgroundColor prop over style.backgroundColor for images', () => {
    render(
      <Avatar
        backgroundColor="rebeccapurple"
        name="Peter Schmidt"
        src="/avatar.png"
        style={{ backgroundColor: 'papayawhip' }}
      />,
    );

    expect(screen.getByRole('img', { name: 'Peter Schmidt' })).toHaveStyle({
      backgroundColor: 'rgb(102, 51, 153)',
    });
  });

  it('renders a decorative badge', () => {
    render(<Avatar badge={<span data-testid="badge">✉</span>} name="Peter Schmidt" />);

    expect(screen.getByTestId('badge')).toBeInTheDocument();
    expect(screen.getByTestId('badge').parentElement).toHaveAttribute('aria-hidden', 'true');
  });
});
