'use client';

import { cva } from 'class-variance-authority';
import { Search, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ChangeEvent } from 'react';

import { cn } from '../../lib/classnames';
import { Input, type InputProps } from '../Input';

const DEFAULT_SIZE = 'md';

const iconVariants = cva('shrink-0', {
  variants: {
    size: {
      xs: 'size-2',
      sm: 'size-3',
      md: 'size-4',
      lg: 'size-5',
      xl: 'size-6',
    },
  },
  defaultVariants: {
    size: DEFAULT_SIZE,
  },
});

const clearButtonVariants = cva('btn btn-ghost btn-circle', {
  variants: {
    size: {
      xs: 'size-4',
      sm: 'size-5',
      md: 'size-6',
      lg: 'size-7',
      xl: 'size-8',
    },
  },
  defaultVariants: {
    size: DEFAULT_SIZE,
  },
});

export interface SearchInputProps {
  placeholder?: string;
  value?: string | null;
  disabled?: boolean;
  className?: string;
  size?: InputProps['size'];
  onValueChange: (value: string) => void;
}

export const SearchInput = (props: SearchInputProps) => {
  const { placeholder, value, disabled, className, size, onValueChange } = props;

  const t = useTranslations('shared.table.ui');
  const iconClassName = iconVariants({ size });

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onValueChange(event.target.value);
  };

  const handleClear = () => {
    onValueChange('');
  };

  return (
    <Input
      placeholder={placeholder ?? t('searchPlaceholder')}
      type='search'
      value={value ?? ''}
      disabled={disabled}
      className={className}
      size={size}
      startSlot={<Search aria-hidden className={cn(iconClassName, 'opacity-50')} />}
      onChange={handleChange}
      endSlot={
        value && (
          <button
            type='button'
            disabled={disabled}
            className={clearButtonVariants({ size })}
            aria-label={t('clearSearch')}
            onClick={handleClear}
          >
            <X aria-hidden className={cn(iconClassName, 'opacity-50')} />
          </button>
        )
      }
    />
  );
};
