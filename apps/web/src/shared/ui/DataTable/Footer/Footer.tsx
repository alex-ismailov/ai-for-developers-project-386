'use client';

import type { Ref } from 'react';

import type { Meta, PerPageOption } from '../../../lib/paginated-list';
import { Pagination } from '../../Pagination';
import type { TableSize } from '../../Table';
import { PerPageSelect } from './PerPageSelect';
import { TotalInfo } from './TotalInfo';

interface FooterProps {
  ref?: Ref<HTMLDivElement>;
  isDisabled: boolean;
  boundaryCount?: number;
  meta: Meta;
  siblingCount?: number;
  size?: TableSize;
  onPageChange: (page: number) => void;
  onPerPageChange?: (perPage: PerPageOption) => void;
}

export const Footer = (props: FooterProps) => {
  const { ref, isDisabled, boundaryCount, meta, siblingCount, size, onPageChange, onPerPageChange } = props;

  const { perPage, totalCount } = meta;

  const handlePerPageChange = (size: PerPageOption) => {
    onPerPageChange?.(size);
  };

  return (
    <div
      ref={ref}
      className='flex-y-reverse lg:flex-x items-center gap-4 py-1 lg:items-center lg:justify-between lg:gap-8'
    >
      <div className='flex-x w-full items-center justify-between gap-2'>
        <TotalInfo total={totalCount} />
        {totalCount > 0 && (
          <PerPageSelect isDisabled={isDisabled} perPage={perPage} size={size} onPerPageChange={handlePerPageChange} />
        )}
      </div>
      <Pagination
        isDisabled={isDisabled}
        className='flex-shrink-0'
        boundaryCount={boundaryCount}
        buttonProps={{ size }}
        meta={meta}
        siblingCount={siblingCount}
        onPageChange={onPageChange}
      />
    </div>
  );
};
