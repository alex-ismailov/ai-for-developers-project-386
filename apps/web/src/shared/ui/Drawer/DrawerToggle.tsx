'use client';

import { ComponentPropsWithoutRef, forwardRef } from 'react';

import { cn } from '../../lib/classnames';

export type DrawerToggleProps = Omit<ComponentPropsWithoutRef<'input'>, 'type'>;

export const DrawerToggle = forwardRef<HTMLInputElement, DrawerToggleProps>((props, ref) => {
  const { className, ...rest } = props;

  return <input ref={ref} type='checkbox' className={cn('drawer-toggle', className)} {...rest} />;
});

DrawerToggle.displayName = 'DrawerToggle';
