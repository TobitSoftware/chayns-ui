import { version } from 'react';

// React 18 drops boolean inert on native elements.
export const inertProps = version.startsWith('18.')
  ? ({ inert: '' } as unknown as { inert: boolean })
  : { inert: true };
