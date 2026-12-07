import { Children, forwardRef, isValidElement } from 'react';
import type { ReactElement, ReactNode } from 'react';

import ButtonIcon from '../button/button-icon/ButtonIcon.js';
import type {
  CardContentProps,
  CardFooterProps,
  CardHeaderProps,
  CardProps,
} from './Card.types.js';

const CardHeader = forwardRef<HTMLElement, CardHeaderProps>(function CardHeader(
  { children, className, icon, ...headerProps },
  ref,
) {
  const resolvedClassName = ['chayns-card__header', className].filter(Boolean).join(' ');

  return (
    <header {...headerProps} className={resolvedClassName} ref={ref}>
      {icon ? (
        <span aria-hidden="true" className="chayns-card__header-icon">
          <ButtonIcon icon={icon} />
        </span>
      ) : null}
      <span className="chayns-card__header-content">{children}</span>
    </header>
  );
});

const CardContent = forwardRef<HTMLDivElement, CardContentProps>(function CardContent(
  { className, ...contentProps },
  ref,
) {
  const resolvedClassName = ['chayns-card__content', className].filter(Boolean).join(' ');
  return <div {...contentProps} className={resolvedClassName} ref={ref} />;
});

const CardFooter = forwardRef<HTMLElement, CardFooterProps>(function CardFooter(
  { className, ...footerProps },
  ref,
) {
  const resolvedClassName = ['chayns-card__footer', className].filter(Boolean).join(' ');
  return <footer {...footerProps} className={resolvedClassName} ref={ref} />;
});

function isCardPart(child: ReactNode): child is ReactElement {
  return (
    isValidElement(child) &&
    (child.type === CardHeader || child.type === CardContent || child.type === CardFooter)
  );
}

const CardRoot = forwardRef<HTMLDivElement, CardProps>(function Card(
  { children, className, disableHover = false, ...cardProps },
  ref,
) {
  const directChildren = Children.toArray(children);
  const sectioned = directChildren.some(isCardPart);
  const resolvedClassName = [
    'chayns-card',
    disableHover && 'chayns-card--hover-disabled',
    sectioned && 'chayns-card--sectioned',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  let content = children;
  if (sectioned) {
    const sections: ReactNode[] = [];
    let pending: ReactNode[] = [];
    let pendingKey = 'content-start';

    const flush = () => {
      if (pending.length) {
        sections.push(
          <div className="chayns-card__content" key={pendingKey}>
            {pending}
          </div>,
        );
        pending = [];
      }
    };

    directChildren.forEach((child, index) => {
      if (isCardPart(child)) {
        flush();
        sections.push(child);
        pendingKey = `content-after-${child.key ?? index}`;
      } else {
        pending.push(child);
      }
    });
    flush();
    content = sections;
  }

  return (
    <div {...cardProps} className={resolvedClassName} ref={ref}>
      {content}
    </div>
  );
});

const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Content: CardContent,
  Footer: CardFooter,
});

CardHeader.displayName = 'Card.Header';
CardContent.displayName = 'Card.Content';
CardFooter.displayName = 'Card.Footer';
CardRoot.displayName = 'Card';

export default Card;
