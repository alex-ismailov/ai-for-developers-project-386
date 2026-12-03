'use client';

import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '../../lib/classnames';
import { Loading } from '../Loading';

export type LoadingOverlayProps = ComponentPropsWithoutRef<'div'>;

export const LoadingOverlay = (props: LoadingOverlayProps) => {
  const { className, ...rest } = props;

  return (
    <div className={cn('bg-base-100/30 absolute inset-0 z-10 flex items-center justify-center', className)} {...rest}>
      <Loading color='primary' size='xl' />
    </div>
  );
};
