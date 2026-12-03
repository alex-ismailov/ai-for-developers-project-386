'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { ComponentPropsWithoutRef, forwardRef } from 'react';

const drawerVariants = cva('drawer min-h-dvh', {
  variants: {
    side: {
      start: '',
      end: 'drawer-end',
    },
    open: {
      true: 'drawer-open',
    },
    responsiveOpen: {
      sm: 'sm:drawer-open',
      md: 'md:drawer-open',
      lg: 'lg:drawer-open',
      xl: 'xl:drawer-open',
    },
  },
  defaultVariants: {
    side: 'start',
    responsiveOpen: 'lg',
  },
});

export type DrawerProps = ComponentPropsWithoutRef<'div'> & VariantProps<typeof drawerVariants>;

export const Drawer = forwardRef<HTMLDivElement, DrawerProps>(
  ({ className, open, responsiveOpen, side, ...props }, ref) => {
    return <div ref={ref} className={drawerVariants({ side, open, responsiveOpen, className })} {...props} />;
  }
);

Drawer.displayName = 'Drawer';
