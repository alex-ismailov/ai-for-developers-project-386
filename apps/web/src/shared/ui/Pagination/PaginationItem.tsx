'use client';

import { MoreHorizontal } from 'lucide-react';

import { cn } from '../../lib/classnames';
import { Button, type ButtonProps } from '../Button';
import type { PaginationItemType } from './types';

export type PaginationItemProps = {
  item: PaginationItemType;
  className?: string;
  buttonProps?: Pick<ButtonProps, 'size' | 'variant' | 'color'>;
  currentPage: number;
  isDisabled?: boolean;
  onPageChange: (page: number) => void;
};

export const PaginationItem = (props: PaginationItemProps) => {
  const { isDisabled, className, buttonProps, currentPage, item, onPageChange } = props;

  if (item.type === 'page') {
    const pageState: ButtonProps['state'] = isDisabled ? 'disabled' : currentPage === item.page ? 'active' : 'default';
    return (
      <Button
        type='button'
        className={className}
        {...buttonProps}
        disabled={isDisabled}
        state={pageState}
        onClick={() => onPageChange(item.page)}
      >
        {item.page}
      </Button>
    );
  }

  return (
    <Button type='button' className={cn('w-12', className)} {...buttonProps} aria-hidden disabled state='disabled'>
      <MoreHorizontal aria-hidden className='size-4' />
    </Button>
  );
};
