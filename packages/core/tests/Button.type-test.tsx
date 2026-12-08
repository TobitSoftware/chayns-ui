import { createRef } from 'react';

import Button from '../src/components/button/Button.js';
import IconButton from '../src/components/icon-button/IconButton.js';

export const controlledGhost = (
  <Button variant="ghost" isActive={false}>
    Anheften
  </Button>
);
export const controlledGhostIcon = (
  <IconButton variant="ghost" isActive icon="fa-thumbtack" aria-label="Anheften" />
);
export const invalidToggle = (
  // @ts-expect-error toggle state is boolean
  <Button variant="ghost" isActive="true">
    Anheften
  </Button>
);

export const validButton = (
  <Button icon="fa-plus" radius="md" variant="primary">
    Create
  </Button>
);
export const validBrandsButton = (
  <Button icon="fab fa-github" variant="primary">
    Open GitHub
  </Button>
);
export const validSubmitButton = (
  <Button ref={createRef<HTMLButtonElement>()} type="submit" variant="outline">
    Submit
  </Button>
);
export const validLabelledIconButton = (
  <IconButton aria-label="Settings" icon="fa-gear" variant="ghost" />
);
export const validBrandsIconButton = (
  <IconButton aria-label="GitHub" icon="fab fa-github" variant="ghost" />
);
export const validReferencedIconButton = (
  <IconButton aria-labelledby="settings-label" icon="fa-gear" variant="danger" />
);

// @ts-expect-error variant is required
export const missingVariant = <Button>Create</Button>;
// @ts-expect-error visible content is required
export const missingContent = <Button variant="primary" />;
// @ts-expect-error unsupported variant
export const invalidVariant = <Button variant="secondary">Create</Button>;
export const invalidButtonIcon = (
  // @ts-expect-error icon names require the FontAwesome fa- prefix
  <Button icon="plus" variant="primary">
    Create
  </Button>
);
export const loadingButton = (
  <Button loading variant="primary">
    Create
  </Button>
);
export const polymorphicButton = (
  // @ts-expect-error polymorphism is not supported
  <Button as="a" variant="primary">
    Create
  </Button>
);
// @ts-expect-error IconButton requires exactly one accessible-name mechanism
export const unnamedIconButton = <IconButton icon="fa-gear" variant="ghost" />;
// @ts-expect-error IconButton requires an icon
export const iconlessIconButton = <IconButton aria-label="Settings" variant="ghost" />;
export const duplicateNameIconButton = (
  // @ts-expect-error accessible-name mechanisms are mutually exclusive
  <IconButton
    aria-label="Settings"
    aria-labelledby="settings-label"
    icon="fa-gear"
    variant="ghost"
  />
);
export const iconButtonWithChildren = (
  // @ts-expect-error IconButton does not accept children
  <IconButton aria-label="Settings" icon="fa-gear" variant="ghost">
    Settings
  </IconButton>
);

export const invalidRadius = (
  // @ts-expect-error only documented radius values are supported
  <Button radius="round" variant="primary">
    Create
  </Button>
);
