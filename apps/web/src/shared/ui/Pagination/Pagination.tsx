'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ComponentPropsWithoutRef, forwardRef } from 'react';

import { cn } from '../../lib/classnames';
import type { Meta } from '../../lib/paginated-list';
import { Button, type ButtonProps } from '../Button';
import { buildPaginationData } from './lib';
import { PaginationItem } from './PaginationItem';

const paginationVariants = cva('inline-flex overflow-auto max-w-full rounded-field ring-1 ring-base-content/20', {
  variants: {
    direction: {
      horizontal: '',
      vertical: 'flex-col',
    },
    layout: {
      default: '',
      prevNextGrid: 'grid grid-cols-2',
    },
  },
  defaultVariants: {
    direction: 'horizontal',
    layout: 'default',
  },
});

type PaginationProps = Omit<ComponentPropsWithoutRef<'nav'>, 'children'> &
  VariantProps<typeof paginationVariants> & {
    meta: Meta;
    onPageChange: (page: number) => void;
    isDisabled: boolean;
    buttonProps?: Pick<ButtonProps, 'size' | 'variant' | 'color'>;
    siblingCount?: number;
    boundaryCount?: number;
  };

export const Pagination = forwardRef<HTMLElement, PaginationProps>((props, ref) => {
  const {
    isDisabled,
    className,
    boundaryCount = 1,
    buttonProps,
    direction,
    layout,
    meta,
    siblingCount = 1,
    onPageChange,
    ...rest
  } = props;

  const t = useTranslations('shared.pagination.ui');
  const boundaryPages = Math.max(1, Math.floor(boundaryCount));

  const { currentPage, totalPages: totalPagesFromMeta } = meta;
  const pageCount = totalPagesFromMeta;

  const isPrevDisabled = currentPage <= 1 || isDisabled;
  const isNextDisabled = currentPage >= pageCount || isDisabled;

  const items = buildPaginationData(currentPage, pageCount, siblingCount, boundaryPages);

  const dividerClassName =
    direction === 'vertical' ? 'border-b border-b-base-content/20' : 'border-r border-r-base-content/20';
  const itemClassName = cn('rounded-none border-0', dividerClassName);

  const handlePrevClick = () => {
    onPageChange(currentPage - 1);
  };

  const handleNextClick = () => {
    onPageChange(currentPage + 1);
  };

  if (pageCount <= 0) {
    return null;
  }

  return (
    <nav
      ref={ref}
      className={cn(paginationVariants({ direction, layout }), className)}
      aria-label={t('pageStatus', { current: currentPage, total: pageCount })}
      {...rest}
    >
      <Button
        type='button'
        className={cn(itemClassName, 'bg-base-100 sticky left-0 z-10 shrink-0')}
        aria-label={t('previous')}
        shape='square'
        {...buttonProps}
        disabled={isPrevDisabled}
        state={isPrevDisabled ? 'disabled' : 'default'}
        onClick={handlePrevClick}
      >
        <ChevronLeft aria-hidden className='size-4' />
      </Button>

      {items.map(item => (
        <PaginationItem
          key={item.type === 'page' ? item.page : item.key}
          isDisabled={isDisabled}
          className={itemClassName}
          buttonProps={buttonProps}
          currentPage={currentPage}
          item={item}
          onPageChange={onPageChange}
        />
      ))}

      <Button
        type='button'
        className='bg-base-100 sticky right-0 z-10 shrink-0 rounded-none border-0'
        aria-label={t('next')}
        shape='square'
        {...buttonProps}
        disabled={isNextDisabled}
        state={isNextDisabled ? 'disabled' : 'default'}
        onClick={handleNextClick}
      >
        <ChevronRight aria-hidden className='size-4' />
      </Button>
    </nav>
  );
});

Pagination.displayName = 'Pagination';
