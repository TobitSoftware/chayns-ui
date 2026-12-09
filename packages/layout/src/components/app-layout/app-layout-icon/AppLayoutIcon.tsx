import { Icon } from '@chayns-ui/core';

type AppLayoutIconName = `fa-${string}`;

const AppLayoutIcon = ({ icon }: { icon: AppLayoutIconName }) => (
  <Icon icon={icon} className="chayns-app-layout__icon" />
);

Object.assign(AppLayoutIcon, { displayName: 'AppLayoutIcon' });

export default AppLayoutIcon;
