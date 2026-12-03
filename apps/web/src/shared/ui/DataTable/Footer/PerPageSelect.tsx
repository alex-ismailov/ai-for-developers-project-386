'use client';

import { useTranslations } from 'next-intl';

import { cn } from '../../../lib/classnames';
import { DEFAULT_PER_PAGE_OPTIONS, type PerPageOption } from '../../../lib/paginated-list';
import { Select, type SelectSize } from '../../Select';

const rowsPerPageLabelTextClass = {
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-sm',
  lg: 'text-base',
  xl: 'text-lg',
} as const satisfies Record<SelectSize, string>;

interface PerPageSelectProps {
  isDisabled?: boolean;
  options?: readonly PerPageOption[];
  perPage: number;
  size?: SelectSize;
  onPerPageChange: (perPage: PerPageOption) => void;
}

export const PerPageSelect = (props: PerPageSelectProps) => {
  const { isDisabled, options = DEFAULT_PER_PAGE_OPTIONS, perPage, size, onPerPageChange } = props;
  const t = useTranslations('shared.table.ui');

  const handleValueChange = (value: string) => {
    const option = options.find(item => String(item) === value);
    if (option !== undefined) {
      onPerPageChange(option);
    }
  };

  return (
    <div className='flex items-center gap-2 whitespace-nowrap'>
      <p className={cn('font-medium', size !== undefined ? rowsPerPageLabelTextClass[size] : 'text-sm')}>
        {t('rowsPerPage')}
      </p>
      <Select
        value={`${perPage}`}
        disabled={isDisabled}
        className='w-fit min-w-16'
        aria-label={t('rowsPerPage')}
        size={size}
        onChange={e => handleValueChange(e.target.value)}
      >
        {options.map(option => (
          <option key={option} value={`${option}`}>
            {option}
          </option>
        ))}
      </Select>
    </div>
  );
};
