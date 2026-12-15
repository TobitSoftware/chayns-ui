import { createRef } from 'react';
import Typewriter from '../src/components/typewriter/Typewriter.js';
export const supported = (
  <Typewriter ref={createRef<HTMLDivElement>()} lang="de" locale="de" isStreaming>
    Hallo
  </Typewriter>
);
// @ts-expect-error locale must be explicit
export const missingLocale = <Typewriter>Hallo</Typewriter>;
export const unsafe: React.ComponentProps<typeof Typewriter> = {
  locale: 'de',
  children: 'Hallo',
  // @ts-expect-error the root belongs to the progressive children
  dangerouslySetInnerHTML: { __html: 'Hallo' },
};
