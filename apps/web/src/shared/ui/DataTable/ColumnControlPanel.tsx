'use client';

import { flexRender, type Table, type Column } from '@tanstack/react-table';
import { Settings } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { isNotNil, isNumber, isString } from '../../lib/guards';
import { Button } from '../Button';
import { Checkbox } from '../Checkbox';
import { Dropdown } from '../Dropdown';
import type { TableSize } from '../Table';

interface ColumnControlPanelProps<TData> {
  size?: TableSize;
  table: Table<TData>;
}

const renderColumnVisibilityLabel = <TData,>(table: Table<TData>, column: Column<TData, unknown>) => {
  const flatHeader = table.getFlatHeaders().find(h => h.column.id === column.id);

  if (isNotNil(flatHeader)) {
    return flexRender(flatHeader.column.columnDef.header, flatHeader.getContext());
  }

  const def = column.columnDef.header;

  if (isString(def) || isNumber(def)) {
    return def;
  }

  return column.id;
};

export const ColumnControlPanel = <TData,>(props: ColumnControlPanelProps<TData>) => {
  const { size, table } = props;

  const t = useTranslations('shared.table.ui');

  const hideableColumns = table.getAllColumns().filter(column => column.getCanHide());

  const handleShowAllColumns = () => {
    table.toggleAllColumnsVisible(true);
  };

  return (
    <Dropdown
      id='column-visibility-dropdown'
      label={<Settings aria-hidden className='size-4 shrink-0' />}
      name='--column-visibility'
      aria-label={t('columnsTip')}
      size={size}
      tip={t('columnsTip')}
      tipAlign='end'
      withTriggerIcon={false}
      options={[
        ...hideableColumns.map(column => {
          const columnLabel = renderColumnVisibilityLabel(table, column);

          return {
            id: column.id,
            node: (
              <label className='label cursor-pointer justify-start gap-3'>
                <Checkbox checked={column.getIsVisible()} size={size} onChange={column.getToggleVisibilityHandler()} />
                {columnLabel}
              </label>
            ),
          };
        }),
        {
          id: 'show-all-columns',
          node: (
            <Button
              type='button'
              disabled={table.getIsAllColumnsVisible()}
              className='w-full justify-center'
              size={size}
              variant='ghost'
              onClick={handleShowAllColumns}
            >
              {t('showAllColumns')}
            </Button>
          ),
        },
      ]}
    />
  );
};
