import AccordionHead from './AccordionHead.js';
import { useAccordionMotion } from './hooks/useAccordionMotion.js';
import {
  Children,
  createElement,
  forwardRef,
  isValidElement,
  useContext,
  useId,
  useState,
} from 'react';
import type { ReactElement } from 'react';

import {
  AccordionDepthContext,
  AccordionGroupContext,
  AccordionItemContext,
  useAccordionItemContext,
} from './AccordionContext.js';
import type {
  AccordionContentProps,
  AccordionHeadContentProps,
  AccordionHeadProps,
  AccordionPartProps,
  AccordionProps,
} from './Accordion.types.js';

function createHeadPart(name: 'Leading' | 'Trailing') {
  const HeadPart = forwardRef<HTMLSpanElement, AccordionPartProps>(function HeadPart(
    { children, className, ...spanProps },
    ref,
  ) {
    useAccordionItemContext(`Head.${name}`);
    return (
      <span
        {...spanProps}
        className={[`chayns-accordion__${name.toLowerCase()}`, className].filter(Boolean).join(' ')}
        ref={ref}
      >
        {children}
      </span>
    );
  });
  HeadPart.displayName = `Accordion.Head.${name}`;
  return HeadPart;
}

const HeadLeading = createHeadPart('Leading');
const HeadTrailing = createHeadPart('Trailing');

const HeadContent = forwardRef<HTMLSpanElement, AccordionHeadContentProps>(function HeadContent(
  { className, subtitle, title, ...spanProps },
  ref,
) {
  useAccordionItemContext('Head.Content');
  return (
    <span
      {...spanProps}
      className={['chayns-accordion__head-content', className].filter(Boolean).join(' ')}
      ref={ref}
    >
      <span className="chayns-accordion__title">{title}</span>
      {subtitle ? <span className="chayns-accordion__subtitle">{subtitle}</span> : null}
    </span>
  );
});

const AccordionContent = forwardRef<HTMLDivElement, AccordionContentProps>(
  function AccordionContent({ children, className, ...panelProps }, ref) {
    const depth = useContext(AccordionDepthContext);
    const panelRef = useAccordionMotion(ref);
    const { hasContentPadding, headerId, isOpen, nestedContent, panelId } =
      useAccordionItemContext('Content');

    return (
      <div
        {...panelProps}
        aria-hidden={!isOpen}
        aria-labelledby={headerId}
        className={['chayns-accordion__panel', className].filter(Boolean).join(' ')}
        id={panelId}
        inert={!isOpen}
        ref={panelRef}
        role="region"
        style={{
          ...panelProps.style,
          gridTemplateRows: `var(--chayns-accordion-row, ${isOpen ? '1fr' : '0fr'})`,
        }}
      >
        <div className="chayns-accordion__inner">
          <AccordionGroupContext.Provider value={null}>
            <AccordionDepthContext.Provider value={depth + 1}>
              {hasContentPadding ? (
                <div className="chayns-accordion__content">{children}</div>
              ) : (
                children
              )}
              {nestedContent}
            </AccordionDepthContext.Provider>
          </AccordionGroupContext.Provider>
        </div>
      </div>
    );
  },
);

const AccordionRoot = forwardRef<HTMLDivElement, AccordionProps>(function Accordion(
  {
    add = false,
    appearance = 'default',
    children,
    className,
    defaultOpen = false,
    disabled = false,
    id,
    leading,
    onOpenChange,
    open,
    subtitle,
    title,
    ...rootProps
  },
  ref,
) {
  const depth = useContext(AccordionDepthContext);
  const group = useContext(AccordionGroupContext);
  const generatedId = useId();
  const baseId = id ?? generatedId;
  const headerId = `${baseId}-header`;
  const panelId = `${baseId}-panel`;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isGrouped = group !== null;
  const isOpen = isGrouped ? group.isOpen(baseId) : (open ?? uncontrolledOpen);
  const wrapped = depth > 0;
  const isList = appearance === 'list';

  function handleToggle() {
    if (isGrouped) {
      group.toggle(baseId);
      return;
    }

    const nextOpen = !isOpen;
    if (open === undefined) setUncontrolledOpen(nextOpen);
    onOpenChange?.(nextOpen);
  }

  const directChildren = Children.toArray(children);
  const compoundHead = directChildren.find(
    (child): child is ReactElement<AccordionHeadProps> =>
      isValidElement(child) && child.type === AccordionHead,
  );
  const head = compoundHead?.props;
  // A locked item in a managed group must not fall back to a legacy handle.
  const grip = group?.grip ? (id && !disabled ? group.grip(id) : undefined) : head?.dragHandle;
  const hasActions = !disabled && (Boolean(head?.actions) || Boolean(grip));
  const hasCompoundLeading = Children.toArray(head?.children).some(
    (child) => isValidElement(child) && child.type === HeadLeading,
  );
  const rootClassName = [
    'chayns-accordion',
    isGrouped ? 'chayns-accordion--grouped' : null,
    wrapped ? 'chayns-accordion--wrapped' : null,
    !isGrouped && !wrapped ? 'chayns-accordion--standalone' : null,
    isOpen ? 'chayns-accordion--open' : null,
    disabled ? 'chayns-accordion--disabled' : null,
    hasActions ? 'chayns-accordion--has-actions' : null,
    leading || hasCompoundLeading ? 'chayns-accordion--has-leading' : null,
    isList ? 'chayns-accordion--list' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const hasCompoundHead = compoundHead !== undefined;
  const compoundContent = directChildren.find(
    (child) => isValidElement(child) && child.type === AccordionContent,
  );
  const hasCompoundContent = compoundContent !== undefined;
  const panelChildren = directChildren.filter((child) => child !== compoundHead);
  const nestedContent = hasCompoundContent
    ? panelChildren.filter((child) => child !== compoundContent)
    : null;

  return (
    <div {...rootProps} className={rootClassName} id={id} ref={ref}>
      <AccordionItemContext.Provider
        value={{
          disabled,
          grip,
          hasActions,
          hasContentPadding: hasCompoundContent,
          headerId,
          isOpen,
          nestedContent,
          onToggle: handleToggle,
          panelId,
        }}
      >
        {hasCompoundHead ? (
          compoundHead
        ) : (
          <AccordionHead add={add}>
            {leading ? <HeadLeading>{leading}</HeadLeading> : null}
            <HeadContent title={title} subtitle={subtitle} />
          </AccordionHead>
        )}
        {hasCompoundContent ? (
          createElement(AccordionContent, {
            ...(compoundContent as ReactElement<AccordionContentProps>).props,
          })
        ) : (
          <AccordionContent>{panelChildren}</AccordionContent>
        )}
      </AccordionItemContext.Provider>
    </div>
  );
});

const Accordion = Object.assign(AccordionRoot, {
  Content: AccordionContent,
  Head: Object.assign(AccordionHead, {
    Content: HeadContent,
    Leading: HeadLeading,
    Trailing: HeadTrailing,
  }),
});

Object.assign(HeadLeading, { displayName: 'Accordion.Head.Leading' });
Object.assign(HeadTrailing, { displayName: 'Accordion.Head.Trailing' });
Object.assign(HeadContent, { displayName: 'Accordion.Head.Content' });
AccordionContent.displayName = 'Accordion.Content';
AccordionRoot.displayName = 'Accordion';

export default Accordion;
