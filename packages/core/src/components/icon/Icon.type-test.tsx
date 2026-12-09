import { createRef } from 'react';
import { Icon, type IconName, type IconProps, type ButtonIcon } from '../../index.js';

const name: IconName = 'fa-user';
const compatible: ButtonIcon = name;
const props: IconProps = { icon: compatible, active: false, interactive: false };
export const icon = <Icon {...props} aria-label="Person" ref={createRef<HTMLSpanElement>()} />;
// @ts-expect-error Icon requires a glyph name.
export const missingName = <Icon />;
// @ts-expect-error Icon owns its glyph children.
export const children = <Icon icon={name}>Content</Icon>;
// @ts-expect-error Active is a boolean, not a weight string.
export const invalidActive = <Icon icon={name} active="solid" />;
