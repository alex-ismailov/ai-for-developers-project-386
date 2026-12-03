'use client';

import {
  getCoreRowModel,
  getSortedRowModel,
  SortingState,
  Updater,
  useReactTable,
  VisibilityState,
} from '@tanstack/react-table';
import { CSSProperties, ReactNode, useLayoutEffect, useRef, useState } from 'react';

import { isFunction, isEmpty } from '../../lib/guards';
import type { Meta, PerPageOption } from '../../lib/paginated-list';
import { Table, TableProps, type TableColumn, TableSize } from '../Table';
import { ColumnControlPanel } from './ColumnControlPanel';
import { Footer } from './Footer';

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData, TValue> {
    className?: string;
    __types?: [TData, TValue];
    colClassName?: string;
    truncate?: boolean;
  }
}

interface DataTableProps<TData, TValue> extends Omit<TableProps<TData>, 'table'> {
  boundaryCount?: number;
  columns: TableColumn<TData, TValue>[];
  data: TData[];
  getRowId?: (row: TData) => string;
  hiddenColumns?: string[];
  leftSlot?: ReactNode;
  meta: Meta;
  rightSlot?: ReactNode;
  siblingCount?: number;
  size?: TableSize;
  onActiveChange: (id: string) => void;
  onColumnVisibilityChange: (hiddenColumns: string[]) => void;
  onPageChange: (page: number) => void;
  onPerPageChange: (perPage: PerPageOption) => void;
}

const DEFAULT_SIZE = 'md';

export const DataTable = <TData, TValue>(props: DataTableProps<TData, TValue>) => {
  const {
    isLoading,
    activeId,
    boundaryCount,
    columns,
    data,
    getRowId,
    hiddenColumns = [],
    leftSlot,
    meta,
    rightSlot,
    siblingCount,
    size = DEFAULT_SIZE,
    onActiveChange,
    onColumnVisibilityChange,
    onPageChange,
    onPerPageChange,
  } = props;

  const [sorting, setSorting] = useState<SortingState>([]);

  const initialColumnVisibility: VisibilityState = {};

  hiddenColumns.forEach(columnId => {
    initialColumnVisibility[columnId] = false;
  });

  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(initialColumnVisibility);

  const toolbarRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const [heightVars, setHeightVars] = useState<CSSProperties | undefined>();

  const handleColumnVisibilityChange = (updater: Updater<VisibilityState>) => {
    setColumnVisibility(updater);

    if (onColumnVisibilityChange) {
      const newVisibility = isFunction(updater) ? updater(columnVisibility) : updater;
      const hidden = Object.keys(newVisibility).filter(id => newVisibility[id] === false);
      onColumnVisibilityChange(hidden);
    }
  };

  const table = useReactTable<TData>({
    data,
    columns,
    getRowId,
    defaultColumn: {
      minSize: 1,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onColumnVisibilityChange: handleColumnVisibilityChange,
    manualPagination: true,
    pageCount: meta.totalPages,
    state: {
      sorting,
      columnVisibility,
      pagination: {
        pageIndex: meta.currentPage - 1,
        pageSize: meta.perPage,
      },
    },
  });

  const visibleColumns = table.getVisibleLeafColumns();
  const controlsDisabled = isLoading || isEmpty(visibleColumns);

  useLayoutEffect(() => {
    const toolbarEl = toolbarRef.current;
    const footerEl = footerRef.current;
    if (!toolbarEl || !footerEl) return;

    const update = () => {
      setHeightVars({
        '--toolbar-h': `${toolbarEl.offsetHeight}px`,
        '--footer-h': `${footerEl.offsetHeight}px`,
      } as CSSProperties);
    };

    update();
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(toolbarEl);
    resizeObserver.observe(footerEl);
    return () => resizeObserver.disconnect();
  }, []);

  return (
    <div className='flex-y-grow w-full gap-3' style={heightVars}>
      <div
        ref={toolbarRef}
        className='flex-y md:flex-x w-full justify-between gap-4 py-1 align-baseline lg:items-center'
      >
        {leftSlot}
        <div className='flex-x max-w-full shrink-0 items-center justify-between gap-4 overflow-x-auto md:justify-end md:overflow-x-visible'>
          <div className='flex-x flex-shrink-0 items-center gap-4'>{rightSlot}</div>
          <ColumnControlPanel size={size} table={table} />
        </div>
      </div>
      <Table
        pinRows
        isLoading={isLoading}
        className='datatable-max-h'
        activeId={activeId}
        size={size}
        table={table}
        onActiveChange={onActiveChange}
      />
      <Footer
        ref={footerRef}
        isDisabled={controlsDisabled}
        boundaryCount={boundaryCount}
        meta={meta}
        siblingCount={siblingCount}
        size={size}
        onPageChange={onPageChange}
        onPerPageChange={onPerPageChange}
      />
    </div>
  );
};

export { DataTableSkeleton } from './DataTableSkeleton';
