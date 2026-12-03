'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { Calendar as CalendarIcon } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useRef } from 'react';

import { cn } from '../../lib/classnames';
import { formatLocalDate, useLocalTimeZone } from '../../lib/dates';
import { Calendar } from '../Calendar';
import { CalendarPopover } from '../CalendarPopover';
import { Loading } from '../Loading';

const datePickerTriggerVariants = cva('input inline-flex w-full cursor-pointer items-center gap-2 text-start', {
  variants: {
    color: {
      neutral: 'input-neutral',
      primary: 'input-primary',
      secondary: 'input-secondary',
      accent: 'input-accent',
      info: 'input-info',
      success: 'input-success',
      warning: 'input-warning',
      error: 'input-error',
      ghost: 'input-ghost',
    },
    size: {
      xs: 'input-xs',
      sm: 'input-sm',
      md: 'input-md',
      lg: 'input-lg',
      xl: 'input-xl',
    },
    bordered: {
      true: 'input-border',
      false: '',
    },
  },
  defaultVariants: {
    size: 'md',
    bordered: true,
  },
});

export type DatePickerProps = VariantProps<typeof datePickerTriggerVariants> & {
  id: string;
  selected?: Date;
  onSelect: (date: Date | undefined) => void;
  placeholder?: string;
  triggerClassName?: string;
  popoverClassName?: string;
  calendarClassName?: string;
  triggerDisabled?: boolean;
};

export const DatePicker = (props: DatePickerProps) => {
  const {
    id,
    placeholder,
    selected,
    bordered,
    calendarClassName,
    color,
    popoverClassName,
    size,
    triggerClassName,
    triggerDisabled,
    onSelect,
  } = props;

  const locale = useLocale();
  const t = useTranslations('shared.datePicker.ui');
  const timeZone = useLocalTimeZone();
  const popoverId = `${id}-popover`;
  const anchor = `--${popoverId}`;
  const popoverRef = useRef<HTMLDivElement>(null);
  const triggerPlaceholder = placeholder ?? t('placeholder');
  const triggerLabel = selected instanceof Date ? formatLocalDate(selected, undefined, locale) : triggerPlaceholder;

  const handleSelect = (date: Date | undefined) => {
    onSelect(date);
    popoverRef.current?.hidePopover();
  };

  return (
    <>
      <button
        id={id}
        type='button'
        disabled={triggerDisabled}
        className={cn(datePickerTriggerVariants({ color, size, bordered }), triggerClassName)}
        style={{ anchorName: anchor }}
        popoverTarget={popoverId}
      >
        {timeZone ? (
          <>
            <CalendarIcon aria-hidden className='size-4 shrink-0' />
            <span className='truncate'>{triggerLabel}</span>
          </>
        ) : (
          <Loading size={size ?? 'md'} />
        )}
      </button>
      {timeZone && (
        <CalendarPopover ref={popoverRef} id={popoverId} className={popoverClassName}>
          <Calendar
            selected={selected}
            className={calendarClassName}
            captionLayout='dropdown'
            mode='single'
            size={size}
            timeZone={timeZone}
            onSelect={handleSelect}
          />
        </CalendarPopover>
      )}
    </>
  );
};
