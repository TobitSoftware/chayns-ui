import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import Button from '../src/components/button/Button.js';
import IconButton from '../src/components/icon-button/IconButton.js';
import SplitButton from '../src/components/split-button/SplitButton.js';
import { BUTTON_VARIANTS } from '../src/components/button/Button.types.js';

describe.each(BUTTON_VARIANTS)('disableHoverLift: %s', (variant) => {
  it('is consumed and applies to Button, IconButton and both SplitButton controls', () => {
    const example = (disableHoverLift: boolean) => (
      <>
        <Button variant={variant} disableHoverLift={disableHoverLift}>
          Aktion
        </Button>
        <IconButton
          variant={variant}
          icon="fa-plus"
          aria-label="Hinzufügen"
          disableHoverLift={disableHoverLift}
        />
        <SplitButton variant={variant} items={[]} disableHoverLift={disableHoverLift}>
          Senden
        </SplitButton>
      </>
    );
    const { rerender, container } = render(example(true));
    for (const button of screen.getAllByRole('button')) {
      expect(button).toHaveClass('chayns-button--no-hover-lift');
    }
    expect(container.innerHTML.toLowerCase()).not.toContain('disablehoverlift');
    rerender(example(false));
    for (const button of screen.getAllByRole('button')) {
      expect(button).not.toHaveClass('chayns-button--no-hover-lift');
    }
  });
});
