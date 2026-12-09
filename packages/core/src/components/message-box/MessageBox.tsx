import { forwardRef, useId } from 'react';
import Icon from '../icon/Icon.js';
import { MessageBoxHeadingLevels, type MessageBoxProps } from './MessageBox.types.js';

const headings = { 1: 'h1', 2: 'h2', 3: 'h3', 4: 'h4', 5: 'h5', 6: 'h6' } as const;

const MessageBox = forwardRef<HTMLDivElement, MessageBoxProps>(function MessageBox(
  {
    action,
    children,
    className,
    heading,
    headingLevel = MessageBoxHeadingLevels.Three,
    icon,
    role = 'note',
    tone = 'neutral',
    'aria-labelledby': labelledBy,
    ...rootProps
  },
  ref,
) {
  const headingId = useId();
  const Heading = headings[headingLevel];
  return (
    <div
      {...rootProps}
      ref={ref}
      role={role}
      aria-labelledby={labelledBy ?? (rootProps['aria-label'] ? undefined : headingId)}
      className={['chayns-message-box', `chayns-message-box--${tone}`, className]
        .filter(Boolean)
        .join(' ')}
    >
      {icon && (
        <span className="chayns-message-box__icon" aria-hidden="true">
          <Icon icon={icon} interactive={false} />
        </span>
      )}
      <div className="chayns-message-box__content">
        <Heading id={headingId} className="chayns-message-box__heading">
          {heading}
        </Heading>
        <p className="chayns-message-box__text">{children}</p>
        {action != null && <div className="chayns-message-box__actions">{action}</div>}
      </div>
    </div>
  );
});
MessageBox.displayName = 'MessageBox';
export default MessageBox;
