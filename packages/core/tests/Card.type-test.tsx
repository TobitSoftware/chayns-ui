import { createRef } from 'react';

import Card from '../src/components/card/Card.js';

export const flatCard = <Card>Content</Card>;
export const composedCard = (
  <Card>
    <Card.Header icon="fa-chart-line">Content</Card.Header>
    <Card.Content ref={createRef<HTMLDivElement>()} data-content="true">
      Details
    </Card.Content>
    <Card.Footer ref={createRef<HTMLElement>()} aria-label="Actions">
      Footer
    </Card.Footer>
  </Card>
);
export const referencedCard = (
  <Card ref={createRef<HTMLDivElement>()} aria-label="Panel" role="group">
    Content
  </Card>
);
export const emptyCard = <Card />;
export const hoverDisabledCard = <Card disableHover>Content</Card>;
