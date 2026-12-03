'use client';

import { ComponentPropsWithoutRef, forwardRef } from 'react';

import { cn } from '../../lib/classnames';

export const DrawerMenu = forwardRef<HTMLUListElement, ComponentPropsWithoutRef<'ul'>>((props, ref) => {
  const { className, ...rest } = props;

  return <ul ref={ref} className={cn('menu w-full p-0', className)} {...rest} />;
});

DrawerMenu.displayName = 'DrawerMenu';
