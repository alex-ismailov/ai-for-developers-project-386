import type { DateRange } from '@daypicker/react';
import dayjs from 'dayjs';

import { formatLocalDate } from '../../lib/dates';
import { isNil } from '../../lib/guards';

export const PERIOD_UNITS = ['day', 'week', 'month', 'year'] as const;
export const PERIOD_TYPES = [...PERIOD_UNITS, 'custom'] as const;
export const MENU_OPTIONS = [...PERIOD_UNITS, 'all'] as const;

export type PeriodUnit = (typeof PERIOD_UNITS)[number];
export type PeriodType = (typeof PERIOD_TYPES)[number];
export type MenuOption = (typeof MENU_OPTIONS)[number];

export type DateRangeValue = {
  from: Date;
  to: Date;
  periodType: PeriodType;
};

export type DraftDateRangeValue = DateRange & { periodType: PeriodType };

export const getCalendarMonth = (value: DateRangeValue | null): Date => {
  if (isNil(value)) return new Date();

  const fromMonth = dayjs.tz(value.from).startOf('month');
  const toMonth = dayjs.tz(value.to).startOf('month');

  if (fromMonth.isBefore(toMonth)) {
    return toMonth.subtract(1, 'month').toDate();
  }

  return value.to;
};

const buildPeriodRange = (day: dayjs.Dayjs, periodType: PeriodUnit): DateRangeValue => ({
  from: day.startOf(periodType).toDate(),
  to: day.endOf(periodType).toDate(),
  periodType,
});

export const buildPeriodRangeFromPreset = (periodType: PeriodUnit): DateRangeValue => {
  return buildPeriodRange(dayjs.tz(), periodType);
};

export const shiftPeriodRange = (value: DateRangeValue, direction: -1 | 1): DateRangeValue => {
  const { from, periodType } = value;
  if (periodType === 'custom') return value;

  return buildPeriodRange(dayjs.tz(from).add(direction, periodType), periodType);
};

export const formatTriggerLabel = (value: DateRangeValue, locale: string): string => {
  const { to, from, periodType } = value;

  switch (periodType) {
    case 'custom':
      return `${formatLocalDate(from, 'D MMM YY', locale)} - ${formatLocalDate(to, 'D MMM YY', locale)}`;
    case 'day':
      return formatLocalDate(from, 'D MMM YYYY', locale);
    case 'week':
      return `${formatLocalDate(from, 'D MMM', locale)} - ${formatLocalDate(to, 'D MMM YYYY', locale)}`;
    case 'month':
      return formatLocalDate(from, 'MMM YYYY', locale);
    case 'year':
      return formatLocalDate(from, 'YYYY', locale);
  }
};
