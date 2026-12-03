'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { ComponentPropsWithoutRef, forwardRef } from 'react';

import { cn } from '../../lib/classnames';

const drawerPanelVariants = cva('flex-y min-h-dvh max-h-full items-start overflow-hidden bg-base-200', {
  variants: {
    isOpen: {
      true: 'w-60',
      false: 'w-18 max-lg:w-60',
    },
  },
});

interface DrawerPanelProps extends ComponentPropsWithoutRef<'div'>, VariantProps<typeof drawerPanelVariants> {
  isOpen: boolean;
}

export const DrawerPanel = forwardRef<HTMLDivElement, DrawerPanelProps>((props, ref) => {
  const { className, isOpen, ...rest } = props;

  return <div ref={ref} className={cn(drawerPanelVariants({ isOpen }), className)} {...rest} />;
});

DrawerPanel.displayName = 'DrawerPanel';
