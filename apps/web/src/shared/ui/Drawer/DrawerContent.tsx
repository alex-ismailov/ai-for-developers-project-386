'use client';

import { ComponentPropsWithoutRef, forwardRef } from 'react';

import { cn } from '../../lib/classnames';

export const DrawerContent = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'>>((props, ref) => {
  const { children, className, ...rest } = props;

  return (
    <main ref={ref} className={cn('drawer-content flex-y-grow relative isolate', className)} {...rest}>
      {children}
    </main>
  );
});

DrawerContent.displayName = 'DrawerContent';
