import { forwardRef, type Ref } from 'react';

import { ListContext, ListItemContext, useListContext, useListItemContext } from './ListContext.js';
import type {
  ListItemActionProps,
  ListItemBodyProps,
  ListItemPartProps,
  ListItemProps,
  ListItemStatusProps,
  ListProps,
} from './List.types.js';

const Item = forwardRef<HTMLLIElement, ListItemProps>(function Item(
  { children, className, appearance = 'default', ...itemProps },
  ref,
) {
  useListContext();
  const resolvedClassName = [
    'chayns-list-item',
    appearance === 'three-line' && 'chayns-list-item--three-line',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <ListItemContext.Provider value>
      <li {...itemProps} className={resolvedClassName} ref={ref}>
        {children}
      </li>
    </ListItemContext.Provider>
  );
});

const Action = forwardRef<HTMLAnchorElement | HTMLButtonElement, ListItemActionProps>(
  function Action(props, ref) {
    useListItemContext('Action');

    if (props.href !== undefined) {
      const { children, className, href, ...anchorProps } = props;
      const resolvedClassName = ['chayns-list-item__action', className].filter(Boolean).join(' ');

      return (
        <a
          {...anchorProps}
          className={resolvedClassName}
          href={href}
          ref={ref as Ref<HTMLAnchorElement>}
        >
          {children}
        </a>
      );
    }

    const { children, className, ...buttonProps } = props;
    const resolvedClassName = ['chayns-list-item__action', className].filter(Boolean).join(' ');

    return (
      <button
        {...buttonProps}
        className={resolvedClassName}
        ref={ref as Ref<HTMLButtonElement>}
        type="button"
      >
        {children}
      </button>
    );
  },
);

const Body = forwardRef<HTMLSpanElement, ListItemBodyProps>(function Body(
  { children, className, sender, info, status, ...spanProps },
  ref,
) {
  useListItemContext('Body');
  return (
    <span
      {...spanProps}
      className={['chayns-list-item__body', className].filter(Boolean).join(' ')}
      ref={ref}
    >
      {sender != null || info != null ? (
        <span className="chayns-list-item__header">
          {sender != null ? <span className="chayns-list-item__sender">{sender}</span> : null}
          {info != null ? <span className="chayns-list-item__info">{info}</span> : null}
        </span>
      ) : null}
      {status != null ? (
        <span className="chayns-list-item__body-content">
          {children}
          <span className="chayns-list-item__body-status">{status}</span>
        </span>
      ) : (
        children
      )}
    </span>
  );
});
Body.displayName = 'List.Item.Body';

function createPart(name: 'Leading' | 'Title' | 'Description' | 'Trailing') {
  const className = `chayns-list-item__${name.toLowerCase()}`;

  const ListItemPart = forwardRef<HTMLSpanElement, ListItemPartProps>(function ListItemPart(
    { children, className: consumerClassName, ...spanProps },
    ref,
  ) {
    useListItemContext(name);
    const resolvedClassName = [className, consumerClassName].filter(Boolean).join(' ');

    return (
      <span {...spanProps} className={resolvedClassName} ref={ref}>
        {children}
      </span>
    );
  });

  ListItemPart.displayName = `List.Item.${name}`;
  return ListItemPart;
}

const Status = forwardRef<HTMLSpanElement, ListItemStatusProps>(function Status(
  { label, className, ...spanProps },
  ref,
) {
  useListItemContext('Status');

  return (
    <span
      {...spanProps}
      className={['chayns-list-item__status', className].filter(Boolean).join(' ')}
      ref={ref}
    >
      <span aria-hidden="true" className="chayns-list-item__status-dot" />
      <span className="chayns-visually-hidden">{label}</span>
    </span>
  );
});

const ListRoot = forwardRef<HTMLUListElement, ListProps>(function List(
  { children, className, ...listProps },
  ref,
) {
  const resolvedClassName = ['chayns-list', className].filter(Boolean).join(' ');

  return (
    <ListContext.Provider value>
      <ul {...listProps} className={resolvedClassName} ref={ref}>
        {children}
      </ul>
    </ListContext.Provider>
  );
});

const List = Object.assign(ListRoot, {
  Item: Object.assign(Item, {
    Action,
    Body,
    Description: createPart('Description'),
    Leading: createPart('Leading'),
    Status,
    Title: createPart('Title'),
    Trailing: createPart('Trailing'),
  }),
});

Item.displayName = 'List.Item';
Object.assign(Action, { displayName: 'List.Item.Action' });
Object.assign(Status, { displayName: 'List.Item.Status' });
ListRoot.displayName = 'List';

export default List;
