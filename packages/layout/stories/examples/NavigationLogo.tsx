import { useState } from 'react';
import { AppLayout } from '@chayns-ui/layout';
import type { AppLayoutProps } from '@chayns-ui/layout';

const mark =
  '%3Crect width="22" height="22" rx="6" fill="%230f6d7e"/%3E%3Cpath d="M6 7h10M11 7v9" stroke="white" stroke-width="2.5"/%3E';
const fullLogo = `data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="104" height="22" viewBox="0 0 104 22"%3E${mark}%3Ctext x="30" y="16" fill="%230f6d7e" font-family="Arial" font-size="15" font-weight="700"%3ETobit.one%3C/text%3E%3C/svg%3E`;
const compactLogo = `data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22"%3E${mark}%3C/svg%3E`;

function NavigationLogo(props: Omit<AppLayoutProps, 'children'>) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <AppLayout {...props} collapsed={isCollapsed} onCollapsedChange={setIsCollapsed}>
      <AppLayout.Navigation aria-label="Application navigation">
        <AppLayout.Logo src={isCollapsed ? compactLogo : fullLogo} />
        <AppLayout.Navigation.Item icon="fa-house" isActive label="Home" />
        <AppLayout.Navigation.Item icon="fa-inbox" label="Inbox" />
      </AppLayout.Navigation>
      <AppLayout.Footer>
        <AppLayout.Footer.Item icon="fa-gear" label="Settings" />
        <AppLayout.CollapseToggle
          collapseLabel="Collapse navigation"
          expandLabel="Expand navigation"
        />
      </AppLayout.Footer>
      <AppLayout.Content>
        <div className="chayns-storybook-example-layout-content">Workspace</div>
      </AppLayout.Content>
    </AppLayout>
  );
}
NavigationLogo.displayName = 'NavigationLogo';
export default NavigationLogo;
