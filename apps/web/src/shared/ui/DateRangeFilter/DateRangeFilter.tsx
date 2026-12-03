'use client';

import { type DateRange } from '@daypicker/react';
import { useTranslations } from 'next-intl';
import { type ComponentProps, type ToggleEvent, useRef, useState } from 'react';

import { useLocalTimeZone } from '../../lib/dates';
import { isNil, isNotNil } from '../../lib/guards';
import { Button } from '../Button';
import { Calendar } from '../Calendar';
import { CalendarPopover } from '../CalendarPopover';
import { DateRangeFilterControl } from './DateRangeFilterControl';
import { PeriodPresetMenu } from './PeriodPresetMenu';
import {
  buildPeriodRangeFromPreset,
  getCalendarMonth,
  type MenuOption,
  type DateRangeValue,
  type DraftDateRangeValue,
} from './presets';

export type DateRangeFilterProps = {
  id: string;
  selected: DateRangeValue | null;
  onSelect: (value: DateRangeValue | null) => void;
  size?: ComponentProps<typeof Calendar>['size'];
  disabled?: boolean;
};

export const DateRangeFilter = (props: DateRangeFilterProps) => {
  const { id, disabled, selected, size, onSelect } = props;

  const tAction = useTranslations('shared.action.ui');
  const timeZone = useLocalTimeZone();

  const popoverRef = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState<DraftDateRangeValue | null>(selected);
  const [month, setMonth] = useState(getCalendarMonth(selected));

  const isApplyDisabled = isNotNil(draft) && draft.periodType === 'custom' && (isNil(draft.from) || isNil(draft.to));

  const handleCalendarClose = () => {
    popoverRef.current?.hidePopover();
  };

  const handlePresetSelect = (preset: MenuOption) => () => {
    const next = preset === 'all' ? null : buildPeriodRangeFromPreset(preset);
    setDraft(next);
    setMonth(getCalendarMonth(next));
  };

  const handleCustomSelect = (range: DateRange | undefined) => {
    setDraft({ from: range?.from, to: range?.to, periodType: 'custom' });
  };

  const handleApply = () => {
    if (isNil(draft)) {
      onSelect(null);
    } else if (isNotNil(draft.from) && isNotNil(draft.to)) {
      onSelect({ from: draft.from, to: draft.to, periodType: draft.periodType });
    }
    handleCalendarClose();
  };

  const handleControlSelect = (value: DateRangeValue) => {
    setDraft(value);
    setMonth(getCalendarMonth(value));
    onSelect(value);
  };

  const handleControlReset = () => {
    handlePresetSelect('all')();
    onSelect(null);
  };

  const handlePopoverToggle = (e: ToggleEvent<HTMLDivElement>) => {
    if (e.newState === 'open') {
      setDraft(selected);
      setMonth(getCalendarMonth(selected));
      return;
    }
    setDraft(selected);
  };

  return (
    <>
      <DateRangeFilterControl
        id={id}
        disabled={disabled}
        selected={selected}
        size={size}
        timeZone={timeZone}
        onReset={handleControlReset}
        onSelect={handleControlSelect}
      />
      {timeZone && (
        <CalendarPopover
          ref={popoverRef}
          id={id}
          className='[:popover-open]:flex-y max-w-[100dvw] min-w-0 md:max-w-none'
          onToggle={handlePopoverToggle}
        >
          <PeriodPresetMenu periodType={draft?.periodType ?? 'all'} onSelect={handlePresetSelect} />
          <div className='border-base-content/10 overflow-x-auto border-y md:overflow-visible'>
            <Calendar
              resetOnSelect
              selected={draft ? { from: draft.from, to: draft.to } : undefined}
              className='rounded-none border-0'
              mode='range'
              month={month}
              numberOfMonths={2}
              size={size}
              timeZone={timeZone}
              onMonthChange={setMonth}
              onSelect={handleCustomSelect}
            />
          </div>
          <div className='flex justify-center gap-4 p-2'>
            <Button type='button' className='w-24' size={size} variant='outline' onClick={handleCalendarClose}>
              {tAction('cancel')}
            </Button>
            <Button
              type='button'
              disabled={isApplyDisabled}
              className='w-24'
              color='primary'
              size={size}
              onClick={handleApply}
            >
              {tAction('apply')}
            </Button>
          </div>
        </CalendarPopover>
      )}
    </>
  );
};
