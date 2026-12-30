import { createRef } from 'react';

import { TextFieldSizes } from '../src/index.js';
import TextField from '../src/components/text-field/TextField.js';

export const validTextField = (
  <TextField
    aria-label="Account email"
    data-purpose="email"
    inputMode="email"
    maxLength={120}
    placeholder="name@example.com"
    ref={createRef<HTMLInputElement>()}
    required
    type="email"
  />
);

export const validPasswordField = (
  <TextField autoComplete="current-password" placeholder="Passwort" type="password" />
);

// @ts-expect-error custom labels are not part of the placeholder contract
export const customLabel = <TextField label="Name" />;
// @ts-expect-error input children are forbidden
export const inputChildren = <TextField>Name</TextField>;
// @ts-expect-error descriptions are component-owned
export const customDescription = <TextField aria-describedby="description" />;
// @ts-expect-error invalid state is component-owned by error
export const customInvalid = <TextField aria-invalid />;

export const compact = <TextField size="compact" aria-label="Limit" />;
export const regular = <TextField size={TextFieldSizes.Default} aria-label="Limit" />;
export const nativeSize = <TextField size={10} aria-label="Limit" />;
export const optionalNativeSize = <TextField size={undefined} aria-label="Limit" />;
// @ts-expect-error Global density values are not field sizes
export const invalidSize = <TextField size="small" />;
