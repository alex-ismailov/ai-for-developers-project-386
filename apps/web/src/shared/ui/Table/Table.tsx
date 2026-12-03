'use client';

import { ColumnDef, flexRender, Table as TanstackTable } from '@tanstack/react-table';
import { cva, type VariantProps } from 'class-variance-authority';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

import { cn } from '../../lib/classnames';
import { isEmpty, isNotEmpty } from '../../lib/guards';
import { Skeleton } from '../Skeleton';
import { EMPTY_STATE_BODY_PX, HEADER_CELL_CHROME, HEIGHT_TRANSITION } from './config';
import { EmptyState } from './EmptyState';
import { PresenceRailItem } from './PresenceRailItem';
import { PresenceTableRow } from './PresenceTableRow';

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData, TValue> {
    className?: string;
    __types?: [TData, TValue];
    colClassName?: string;
    truncate?: boolean;
  }
}

const DEFAULT_SIZE = 'md';
const SKELETON_VISIBILITY_DELAY_MS = 1000;

const ROW_SIZE = {
  xs: { px: 32, heightClass: 'h-8', tableClass: 'table-xs [&_th]:h-8 [&_td]:h-8', skeletonTopClass: 'top-8' },
  sm: { px: 40, heightClass: 'h-10', tableClass: 'table-sm [&_th]:h-10 [&_td]:h-10', skeletonTopClass: 'top-10' },
  md: { px: 48, heightClass: 'h-12', tableClass: 'table-md [&_th]:h-12 [&_td]:h-12', skeletonTopClass: 'top-12' },
  lg: { px: 56, heightClass: 'h-14', tableClass: 'table-lg [&_th]:h-14 [&_td]:h-14', skeletonTopClass: 'top-14' },
  xl: { px: 64, heightClass: 'h-16', tableClass: 'table-xl [&_th]:h-16 [&_td]:h-16', skeletonTopClass: 'top-16' },
} as const;

const rowHeightVariants = cva('', {
  variants: {
    size: {
      xs: ROW_SIZE.xs.heightClass,
      sm: ROW_SIZE.sm.heightClass,
      md: ROW_SIZE.md.heightClass,
      lg: ROW_SIZE.lg.heightClass,
      xl: ROW_SIZE.xl.heightClass,
    },
  },
  defaultVariants: {
    size: DEFAULT_SIZE,
  },
});

const tableVariants = cva(
  'table table-fixed min-w-full rounded-none [&_th]:overflow-hidden [&_td]:overflow-hidden [&_th]:!py-0 [&_td]:!py-0',
  {
    variants: {
      size: {
        xs: ROW_SIZE.xs.tableClass,
        sm: ROW_SIZE.sm.tableClass,
        md: ROW_SIZE.md.tableClass,
        lg: ROW_SIZE.lg.tableClass,
        xl: ROW_SIZE.xl.tableClass,
      },
      zebra: {
        true: 'table-zebra',
      },
      pinRows: {
        true: 'table-pin-rows [&_thead]:z-30',
      },
      pinCols: {
        true: 'table-pin-cols',
      },
    },
    defaultVariants: {
      size: DEFAULT_SIZE,
      zebra: false,
      pinRows: false,
      pinCols: false,
    },
  }
);

const skeletonVariants = cva('absolute inset-x-0 bottom-0 z-10 rounded-none opacity-25', {
  variants: {
    size: {
      xs: ROW_SIZE.xs.skeletonTopClass,
      sm: ROW_SIZE.sm.skeletonTopClass,
      md: ROW_SIZE.md.skeletonTopClass,
      lg: ROW_SIZE.lg.skeletonTopClass,
      xl: ROW_SIZE.xl.skeletonTopClass,
    },
  },
  defaultVariants: {
    size: DEFAULT_SIZE,
  },
});

export type TableSize = NonNullable<VariantProps<typeof tableVariants>['size']>;

export type TableColumn<TData, TValue = unknown> = ColumnDef<TData, TValue>;

export interface TableProps<TData> extends VariantProps<typeof tableVariants> {
  isLoading?: boolean;
  className?: string;
  activeId?: string | null;
  table: TanstackTable<TData>;
  onActiveChange?: (id: string) => void;
}

export const Table = <TData,>(props: TableProps<TData>) => {
  const { isLoading = false, className, activeId, pinCols, pinRows, size, table, zebra, onActiveChange } = props;

  const [isSkeletonDelayed, setIsSkeletonDelayed] = useState(false);
  const [prevIsLoading, setPrevIsLoading] = useState(isLoading);
  const [isPageFlipping, setIsPageFlipping] = useState(false);

  if (prevIsLoading !== isLoading) {
    setPrevIsLoading(isLoading);
    setIsSkeletonDelayed(false);
  }

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const indicatorLayoutId = useId();

  const resolvedSize = size ?? DEFAULT_SIZE;
  const rowHeightClass = rowHeightVariants({ size: resolvedSize });
  const rowHeightPx = ROW_SIZE[resolvedSize].px;

  const visibleColumns = table.getVisibleLeafColumns();
  const rows = table.getRowModel().rows;
  const hasRows = isNotEmpty(visibleColumns) && isNotEmpty(rows);
  const headerGroups = table.getHeaderGroups();
  const { pageIndex } = table.getState().pagination;
  const prevPageIndexRef = useRef(pageIndex);

  const rowsHeight = (headerGroups.length + rows.length) * rowHeightPx;
  const emptyHeight = headerGroups.length * rowHeightPx + EMPTY_STATE_BODY_PX;
  const animatedHeight = hasRows ? rowsHeight : emptyHeight;

  const handleRowClick = (rowId: string) => () => {
    onActiveChange?.(rowId);
  };

  const handleRailExitComplete = () => {
    setIsPageFlipping(false);
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useLayoutEffect(() => {
    if (prevPageIndexRef.current === pageIndex) return;

    prevPageIndexRef.current = pageIndex;
    setIsPageFlipping(true);
  }, [pageIndex]);

  useEffect(() => {
    if (!isLoading) return;

    const delayId = setTimeout(() => {
      setIsSkeletonDelayed(true);
    }, SKELETON_VISIBILITY_DELAY_MS);

    return () => clearTimeout(delayId);
  }, [isLoading]);

  const isSkeletonVisible = isLoading && isSkeletonDelayed;

  return (
    <motion.div
      className={cn(
        'flex-y rounded-tl-box rounded-tr-box border-base-content/5 relative min-h-0 overflow-hidden border-b',
        className
      )}
      animate={{ height: animatedHeight }}
      transition={HEIGHT_TRANSITION}
    >
      {isSkeletonVisible && <Skeleton className={skeletonVariants({ size })} duration='1s' from='130%' />}
      {!hasRows && (
        <div
          className='border-base-content/5 pointer-events-none absolute inset-x-0 z-0 overflow-hidden border-r border-l'
          style={{ top: headerGroups.length * rowHeightPx, height: EMPTY_STATE_BODY_PX }}
        >
          <motion.div animate={{ y: 0 }} initial={{ y: '-100%' }} transition={HEIGHT_TRANSITION}>
            <EmptyState variant={isEmpty(visibleColumns) ? 'no-visible-columns' : 'no-results'} />
          </motion.div>
        </div>
      )}
      <motion.div layoutScroll ref={scrollContainerRef} className='relative h-full min-h-0 overflow-auto'>
        <div className='pointer-events-none sticky left-0 z-20 h-0 w-0 overflow-visible'>
          {headerGroups.map(headerGroup => (
            <div key={headerGroup.id} className={rowHeightClass} />
          ))}
          <AnimatePresence initial={false} onExitComplete={handleRailExitComplete}>
            {hasRows ? (
              rows.map(row => (
                <PresenceRailItem key={row.id} className={cn('relative', rowHeightClass)}>
                  {activeId === row.id && !isPageFlipping && (
                    <motion.div
                      className='bg-primary absolute top-0 bottom-px left-0 w-1 rounded-l-sm'
                      layoutId={`table-active-row-indicator-${indicatorLayoutId}`}
                    />
                  )}
                </PresenceRailItem>
              ))
            ) : (
              <PresenceRailItem key='table-empty-rail' />
            )}
          </AnimatePresence>
        </div>
        <table className={cn(tableVariants({ size, zebra, pinRows, pinCols }))}>
          {isNotEmpty(visibleColumns) && (
            <colgroup>
              {visibleColumns.map(col => (
                <col key={col.id} className={col.columnDef.meta?.colClassName} />
              ))}
            </colgroup>
          )}
          <thead>
            {isEmpty(visibleColumns) ? (
              <tr>
                <th aria-hidden='true' className={cn(HEADER_CELL_CHROME, isLoading && 'pointer-events-none')} />
              </tr>
            ) : (
              table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => {
                    const meta = header.column.columnDef.meta;
                    return (
                      <th
                        key={header.id}
                        className={cn(
                          meta?.truncate && 'truncate',
                          meta?.className,
                          HEADER_CELL_CHROME,
                          isLoading && 'pointer-events-none'
                        )}
                      >
                        {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                      </th>
                    );
                  })}
                </tr>
              ))
            )}
          </thead>
          <tbody>
            {hasRows && (
              <AnimatePresence initial={false}>
                {rows.map((row, index) => (
                  <PresenceTableRow
                    key={row.id}
                    className={cn(
                      'hover:[&>td]:bg-base-200',
                      activeId === row.id && '[&>td]:bg-base-200',
                      index === rows.length - 1 && '[&>td]:border-b-0'
                    )}
                    onClick={handleRowClick(row.id)}
                  >
                    {row.getVisibleCells().map(cell => {
                      const meta = cell.column.columnDef.meta;
                      return (
                        <td
                          key={cell.id}
                          className={cn(
                            'bg-base-100',
                            meta?.truncate && 'truncate',
                            'border-t-none border-base-content/5 border-b first:border-l last:border-r',
                            meta?.className
                          )}
                        >
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      );
                    })}
                  </PresenceTableRow>
                ))}
              </AnimatePresence>
            )}
          </tbody>
        </table>
      </motion.div>
    </motion.div>
  );
};
