'use client';

import { forwardRef, type ReactNode, type ToggleEventHandler } from 'react';

import { cn } from '../../lib/classnames';

type CalendarPopoverProps = {
  id: string;
  children: ReactNode;
  className?: string;
  onToggle?: ToggleEventHandler<HTMLDivElement>;
};

export const CalendarPopover = forwardRef<HTMLDivElement, CalendarPopoverProps>((props, ref) => {
  const { children, id, className, onToggle } = props;
  const anchorName = `--${id}`;

  return (
    <div
      ref={ref}
      id={id}
      className={cn('dropdown rounded-box border-base-content/10 bg-base-100 border shadow-lg', className)}
      style={{
        positionAnchor: anchorName,
        positionArea: 'bottom span-left',
      }}
      popover='auto'
      onToggle={onToggle}
    >
      {children}
    </div>
  );
});

CalendarPopover.displayName = 'CalendarPopover';
