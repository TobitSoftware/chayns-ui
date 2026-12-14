import { forwardRef, useId } from 'react';
import type { CSSProperties } from 'react';

import Checkbox from '../checkbox/Checkbox.js';
import List from '../list/List.js';
import type { CalendarSourceListProps } from './CalendarSourceList.types.js';

type DotStyle = CSSProperties & Record<'--chayns-calendar-source-color', string>;

const CalendarSourceList = forwardRef<HTMLDivElement, CalendarSourceListProps>(
  function CalendarSourceList({ groups, onToggle, footer, className, ...rootProps }, ref) {
    const id = useId();
    return (
      <div
        {...rootProps}
        ref={ref}
        className={['chayns-calendar-source-list', className].filter(Boolean).join(' ')}
      >
        {groups.map((group) => (
          <div className="chayns-calendar-source-list__group" key={group.id}>
            <span
              className="chayns-calendar-source-list__heading"
              id={`${id}-${group.id}`}
              role="heading"
              aria-level={3}
            >
              {group.label}
            </span>
            <List aria-labelledby={`${id}-${group.id}`}>
              {group.sources.map((source) => (
                <List.Item key={source.id}>
                  <div className="chayns-calendar-source-list__row">
                    <span
                      className="chayns-calendar-source-list__dot"
                      aria-hidden="true"
                      style={
                        source.color
                          ? ({ '--chayns-calendar-source-color': source.color } as DotStyle)
                          : undefined
                      }
                    />
                    <Checkbox
                      checked={source.checked}
                      onChange={(event) => onToggle(source.id, event.currentTarget.checked)}
                    >
                      {source.name}
                    </Checkbox>
                    {source.action ? (
                      <span className="chayns-calendar-source-list__action">{source.action}</span>
                    ) : null}
                  </div>
                </List.Item>
              ))}
            </List>
          </div>
        ))}
        {footer ? <div className="chayns-calendar-source-list__footer">{footer}</div> : null}
      </div>
    );
  },
);
CalendarSourceList.displayName = 'CalendarSourceList';
export default CalendarSourceList;
