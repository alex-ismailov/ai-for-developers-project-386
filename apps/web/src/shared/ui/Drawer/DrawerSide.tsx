'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { useTranslations } from 'next-intl';
import { ComponentPropsWithoutRef, forwardRef } from 'react';

import { cn } from '../../lib/classnames';
import { DrawerOverlay } from './DrawerOverlay';
import { DrawerPanel } from './DrawerPanel';

const drawerSideVariants = cva('drawer-side', {
  variants: {
    isOpen: {
      true: '',
      false: 'overflow-visible',
    },
  },
});

export type DrawerSideProps = ComponentPropsWithoutRef<'div'> &
  VariantProps<typeof drawerSideVariants> & {
    drawerId: string;
    isOpen: boolean;
  };

export const DrawerSide = forwardRef<HTMLDivElement, DrawerSideProps>((props, ref) => {
  const { children, className, drawerId, isOpen, ...rest } = props;
  const t = useTranslations('shared.drawer.ui');

  return (
    <div ref={ref} className={cn(drawerSideVariants({ isOpen }), className)} {...rest}>
      <DrawerOverlay aria-label={t('close')} htmlFor={drawerId} />
      <DrawerPanel className='relative pb-4' isOpen={isOpen}>
        {children}
      </DrawerPanel>
    </div>
  );
});

DrawerSide.displayName = 'DrawerSide';
