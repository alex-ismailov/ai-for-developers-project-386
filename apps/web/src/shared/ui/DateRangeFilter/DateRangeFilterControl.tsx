'use client';

import { cva } from 'class-variance-authority';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import { cn } from '../../lib/classnames';
import { isNil, isNotNil } from '../../lib/guards';
import { Loading } from '../../ui/Loading';
import { Button, type ButtonProps } from '../Button';
import { formatTriggerLabel, shiftPeriodRange, type DateRangeValue } from './presets';

export type DateRangeFilterControlProps = {
  id: string;
  selected: DateRangeValue | null;
  onSelect: (value: DateRangeValue) => void;
  onReset: () => void;
  timeZone?: string;
  className?: string;
  disabled?: boolean;
  size?: ButtonProps['size'];
};

const triggerVariants = cva('flex-x justify-start gap-2', {
  variants: {
    periodType: {
      day: 'min-w-43',
      week: 'min-w-59',
      custom: 'min-w-65 justify-center',
      month: 'min-w-38',
      year: 'min-w-30',
      all: 'min-w-40 justify-center',
    },
  },
  defaultVariants: {
    periodType: 'all',
  },
});

export const DateRangeFilterControl = (props: DateRangeFilterControlProps) => {
  const { id, disabled, selected, className, size, timeZone, onReset, onSelect } = props;
  const t = useTranslations('shared.dateRangeFilter.ui');
  const locale = useLocale();

  const anchorName = `--${id}`;
  const isArrowNavEnabled = isNotNil(selected) && selected.periodType !== 'custom';
  const isClearButtonVisible = isNotNil(selected) && !disabled && timeZone;

  const handleShift = (direction: -1 | 1) => () => {
    if (isNil(selected) || selected.periodType === 'custom') return;
    onSelect(shiftPeriodRange(selected, direction));
  };

  return (
    <div className={cn('join', className)}>
      {isArrowNavEnabled && (
        <Button
          type='button'
          disabled={disabled}
          className='join-item hover:z-10'
          shape='square'
          size={size}
          onClick={handleShift(-1)}
        >
          <ChevronLeft className='size-4' />
        </Button>
      )}
      <div className='indicator'>
        {isClearButtonVisible && (
          <Button
            type='button'
            disabled={disabled}
            className={cn('absolute right-3 top-1/2 z-10 size-6 shrink-0 -translate-y-1/2')}
            aria-label={t('clearPeriod')}
            shape='circle'
            variant='ghost'
            onClick={onReset}
          >
            <X aria-hidden className='size-4' />
          </Button>
        )}
        <Button
          type='button'
          disabled={disabled}
          className={cn(
            'join-item',
            triggerVariants({ periodType: selected?.periodType }),
            !timeZone && 'justify-center'
          )}
          style={{ anchorName }}
          popoverTarget={timeZone ? id : ''}
          size={size}
        >
          {timeZone ? (
            <>
              <Calendar aria-hidden className='size-4 shrink-0' />
              {isNil(selected) ? t('triggerAll') : formatTriggerLabel(selected, locale)}
            </>
          ) : (
            <Loading size='xs' />
          )}
        </Button>
      </div>
      {isArrowNavEnabled && (
        <Button
          type='button'
          disabled={disabled}
          className='join-item'
          aria-label={t('nextPeriod')}
          shape='square'
          size={size}
          onClick={handleShift(1)}
        >
          <ChevronRight className='size-4' />
        </Button>
      )}
    </div>
  );
};
