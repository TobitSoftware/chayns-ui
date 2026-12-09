import type { ButtonIcon } from '@chayns-ui/core';
import { Icon } from '@chayns-ui/core';

const TabsIcon = ({ icon }: { icon: ButtonIcon }) => (
  <Icon icon={icon} className="chayns-tabs__icon" />
);

Object.assign(TabsIcon, { displayName: 'TabsIcon' });

export default TabsIcon;
