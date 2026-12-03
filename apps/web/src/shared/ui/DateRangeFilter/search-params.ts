import { createParser, parseAsStringLiteral } from 'nuqs/server';

import { parseLocalIsoDate, serializeLocalIsoDate } from '../../lib/dates';
import { isNil } from '../../lib/guards';
import { PERIOD_TYPES, type DateRangeValue, type PeriodType } from './presets';

const parseAsLocalIsoDate = createParser({
  parse: parseLocalIsoDate,
  serialize: serializeLocalIsoDate,
  eq: (a, b) => serializeLocalIsoDate(a) === serializeLocalIsoDate(b),
});

export const dateRangeSearchParamsParsers = {
  dateFrom: parseAsLocalIsoDate,
  dateTo: parseAsLocalIsoDate,
  periodType: parseAsStringLiteral(PERIOD_TYPES),
};

export const toDateRangeValue = (
  dateFrom: Date | null,
  dateTo: Date | null,
  periodType: PeriodType | null
): DateRangeValue | null => {
  if (isNil(dateFrom) || isNil(dateTo) || isNil(periodType)) return null;
  return { from: dateFrom, to: dateTo, periodType };
};

export const toDateRangeParams = (value: DateRangeValue | null) =>
  isNil(value)
    ? { dateFrom: null, dateTo: null, periodType: null }
    : { dateFrom: value.from, dateTo: value.to, periodType: value.periodType };
