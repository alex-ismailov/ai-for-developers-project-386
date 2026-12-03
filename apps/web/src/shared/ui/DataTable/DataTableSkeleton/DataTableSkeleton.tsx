import type { ColumnMeta } from '@tanstack/react-table';
import type { ReactNode } from 'react';

import { cn } from '../../../lib/classnames';
import { HEADER_CELL_CHROME } from '../../Table/config';
import { FooterSkeleton } from './FooterSkeleton';

export interface DataTableSkeletonColumn {
  header: string;
  meta?: ColumnMeta<unknown, unknown>;
}

interface DataTableSkeletonProps {
  columns: DataTableSkeletonColumn[];
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
  rows?: number;
}

export const DataTableSkeleton = (props: DataTableSkeletonProps) => {
  const { columns, leftSlot, rightSlot, rows = 10 } = props;

  return (
    <div aria-hidden className='flex-y-grow w-full gap-3'>
      <div className='flex-y md:flex-x w-full justify-between gap-4 py-1 align-baseline lg:items-center'>
        {leftSlot}
        <div className='flex-x max-w-full shrink-0 items-center justify-between gap-4 overflow-x-auto md:justify-end md:overflow-x-visible'>
          <div className='flex-x flex-shrink-0 items-center gap-4'>{rightSlot}</div>
          <div className='btn skeleton rounded-field btn-ghost btn-md pointer-events-none h-10 w-12.5 shrink-0' />
        </div>
      </div>

      <div className='datatable-max-h rounded-tl-box rounded-tr-box border-base-content/5 relative min-h-0 overflow-hidden border-b'>
        <div className='overflow-auto'>
          <table className='table-pin-rows table-md table min-w-full table-fixed rounded-none [&_td]:!py-0 [&_th]:!py-0'>
            <colgroup>
              {columns.map(col => (
                <col key={col.header} className={col.meta?.colClassName} />
              ))}
            </colgroup>
            <thead>
              <tr>
                {columns.map(col => (
                  <th
                    key={col.header}
                    className={cn(HEADER_CELL_CHROME, 'h-12 px-4 align-middle', col.meta?.className)}
                  >
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: rows }, (_, index) => (
                <tr key={index} className='h-12'>
                  {columns.map(col => (
                    <td
                      aria-hidden='true'
                      key={col.header}
                      className='border-base-content/5 bg-base-100 border-b first:border-l last:border-r'
                    >
                      <div className='skeleton rounded-field h-4 w-full' />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <FooterSkeleton />
    </div>
  );
};
