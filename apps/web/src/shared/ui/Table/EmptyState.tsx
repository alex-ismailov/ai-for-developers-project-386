'use client';

import { EyeOff, SearchX } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ComponentPropsWithoutRef } from 'react';

import { cn } from '../../lib/classnames';
import { EMPTY_STATE_BODY_PX } from './config';

export type EmptyStateVariant = 'no-results' | 'no-visible-columns';

export interface EmptyStateProps extends ComponentPropsWithoutRef<'output'> {
  variant: EmptyStateVariant;
}

export const EmptyState = (props: EmptyStateProps) => {
  const { className, variant, ...rest } = props;

  const t = useTranslations('shared.table.ui');

  const isNoVisibleColumns = variant === 'no-visible-columns';
  const Icon = isNoVisibleColumns ? EyeOff : SearchX;
  const titleKey = isNoVisibleColumns ? 'noVisibleColumns' : 'noResults';
  const descriptionKey = isNoVisibleColumns ? 'noVisibleColumnsDescription' : 'noResultsDescription';

  return (
    <output
      className={cn('flex-y min-h-0 items-center justify-center gap-2 text-center', className)}
      {...rest}
      style={{ height: EMPTY_STATE_BODY_PX }}
    >
      <div className='rounded-box bg-base-200 text-base-content flex items-center justify-center p-2'>
        <Icon aria-hidden className='size-6' />
      </div>
      <p className='text-base-content text-base font-medium'>{t(titleKey)}</p>
      <p className='text-base-content/70 max-w-sm text-sm'>{t(descriptionKey)}</p>
    </output>
  );
};
