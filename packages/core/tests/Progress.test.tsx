import { createRef } from 'react';
import { renderToString } from 'react-dom/server';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import Progress from '../src/components/progress/Progress.js';

describe('Progress', () => {
  it('renders a labelled progressbar with visible and semantic percentage values', () => {
    render(<Progress label="Upload" value={64} />);

    const progressbar = screen.getByRole('progressbar', { name: 'Upload' });
    expect(screen.getByText('64 %')).toBeInTheDocument();
    expect(progressbar).toHaveAttribute('aria-valuemin', '0');
    expect(progressbar).toHaveAttribute('aria-valuemax', '100');
    expect(progressbar).toHaveAttribute('aria-valuenow', '64');
    expect(progressbar).toHaveAttribute('aria-valuetext', '64 %');
    expect(progressbar.querySelector('.chayns-progress__fill')).toHaveStyle({ width: '64%' });
  });

  it.each([
    [64.5, 65],
    [-5, 0],
    [120, 100],
    [Number.NaN, 0],
    [Infinity, 100],
    [-Infinity, 0],
  ])('normalizes %s to %s', (value, expectedValue) => {
    render(<Progress label="Upload" value={value} />);

    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', String(expectedValue));
    expect(screen.getByText(`${expectedValue} %`)).toBeInTheDocument();
  });

  it('forwards direct props and refs to the progressbar and root props to the layout root', () => {
    const ref = createRef<HTMLDivElement>();
    const rootRef = createRef<HTMLDivElement>();
    const handleClick = vi.fn();

    render(
      <Progress
        className="consumer-bar"
        data-testid="progressbar"
        label="Upload"
        onClick={handleClick}
        ref={ref}
        rootProps={{ className: 'consumer-root', 'data-testid': 'progress-root', ref: rootRef }}
        value={64}
      />,
    );

    const progressbar = screen.getByTestId('progressbar');
    const root = screen.getByTestId('progress-root');
    expect(progressbar).toBe(ref.current);
    expect(root).toBe(rootRef.current);
    expect(progressbar).toHaveClass('chayns-progress__bar', 'consumer-bar');
    expect(root).toHaveClass('chayns-progress', 'consumer-root');

    fireEvent.click(progressbar);
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it('renders on the server without a focus target', () => {
    const html = renderToString(<Progress label="Upload" value={64} />);
    expect(html).toContain('role="progressbar"');
    expect(html).not.toContain('tabindex');
  });
});

const part = { label: 'Team', color: 'var(--accent)', value: 30, valueText: '30 GB' };
it('exposes absolute consumption, a visible legend and an optional remainder', () => {
  const { rerender } = render(
    <Progress
      label="Speicher"
      max={200}
      value={30}
      valueText="30 von 200 GB"
      segments={[part]}
      remainingLabel="Frei"
      remainingValueText="170 GB"
    />,
  );
  const bar = screen.getByRole('progressbar', { name: 'Speicher' });
  expect(bar).toHaveAttribute('aria-valuenow', '30');
  expect(bar).toHaveAttribute('aria-valuemax', '200');
  expect(bar).toHaveAttribute('aria-valuetext', '30 von 200 GB');
  expect(bar).toHaveAccessibleDescription(/Team 30 GB Frei 170 GB/);
  expect(screen.getByText('15 %')).toBeInTheDocument();
  expect(bar.firstChild).toHaveStyle({ width: '15%' });
  rerender(
    <Progress label="Speicher" max={30} value={30} valueText="30 von 30 GB" segments={[part]} />,
  );
  expect(screen.queryByText('Frei')).toBeNull();
  expect(screen.getByText('100 %')).toBeInTheDocument();
});
it.each([
  [0, 0, 0],
  [10, 11, 11],
  [10, 3, -1],
  [10, 2, 1],
  [10, NaN, NaN],
  [Infinity, 0, 0],
])('rejects invalid max %s, value %s and segment %s', (max, value, amount) => {
  expect(() =>
    renderToString(
      <Progress
        label="Usage"
        value={value}
        max={max}
        valueText="Usage"
        segments={[{ ...part, value: amount }]}
      />,
    ),
  ).toThrow(RangeError);
});

describe('compact Progress', () => {
  it.each([
    [0, '0 / 100.000', '0 %', 0],
    [51.925, '51.925 / 100.000', '52 %', 51.925],
    [27.6408, '69.102 / 250.000', '28 %', 27.6408],
    [100, '1.000.000 / 1.000.000', '100 %', 100],
    [130.5, '130.500 / 100.000', '130,5 %', 100],
    [-1, '-1 / 100', '-1%', 0],
  ] as const)('keeps the supplied readings for %s percent', (value, amount, percent, now) => {
    const { container } = render(
      <Progress
        variant="compact"
        label="Persönlich"
        value={value}
        valueText={amount}
        percentageText={percent}
      />,
    );

    const bar = screen.getByRole('progressbar', { name: 'Persönlich' });
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
    expect(bar).toHaveAttribute('aria-valuenow', String(now));
    expect(bar).toHaveAttribute('aria-valuetext', `${amount} · ${percent}`);
    expect(bar.firstChild).toHaveStyle({ width: `${now}%` });
    expect(container.textContent).toBe(`Persönlich${amount}${percent}`);
    expect(screen.getByText(percent).closest('[aria-hidden="true"]')).toContainElement(
      screen.getByText(amount),
    );
    expect(screen.queryByRole('list')).toBeNull();
  });

  it('keeps names, refs and consumer descriptions separate across instances', () => {
    const ref = createRef<HTMLDivElement>();
    const rootRef = createRef<HTMLDivElement>();
    const reading = {
      variant: 'compact',
      value: 0,
      valueText: '0 / 10',
      percentageText: '0%',
    } as const;
    render(
      <>
        <span id="period">Dezember</span>
        <Progress
          {...reading}
          label="Persönlich"
          ref={ref}
          rootProps={{ ref: rootRef }}
          aria-describedby="period"
        />
        <Progress {...reading} label="Workspace" />
      </>,
    );
    const personal = screen.getByRole('progressbar', { name: 'Persönlich' });
    expect(personal).toBe(ref.current);
    expect(rootRef.current).toContainElement(personal);
    expect(personal).toHaveAccessibleDescription('Dezember');
    expect(personal).not.toHaveAttribute('tabindex');
    expect(personal).not.toHaveAttribute('variant');
    expect(personal).not.toHaveAttribute('percentageText');
    expect(
      screen.getByRole('progressbar', { name: 'Workspace' }),
    ).not.toHaveAccessibleDescription();
  });
});
