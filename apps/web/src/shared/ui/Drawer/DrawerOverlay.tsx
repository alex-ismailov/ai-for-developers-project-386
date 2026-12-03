'use client';

import { ComponentPropsWithoutRef, forwardRef } from 'react';

import { cn } from '../../lib/classnames';

export type DrawerOverlayProps = Omit<ComponentPropsWithoutRef<'label'>, 'htmlFor'> & {
  htmlFor: string;
};

export const DrawerOverlay = forwardRef<HTMLLabelElement, DrawerOverlayProps>((props, ref) => {
  const { className, htmlFor, ...rest } = props;

  return <label ref={ref} className={cn('drawer-overlay', className)} htmlFor={htmlFor} {...rest} />;
});

DrawerOverlay.displayName = 'DrawerOverlay';
