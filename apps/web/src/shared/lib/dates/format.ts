import dayjs from 'dayjs';

import './timezone';

const DATE_FORMAT_SHORT = 'DD MMM YYYY';

/** The instant of local midnight for the day containing `date` in `timeZone`. */
export const startOfLocalDay = (date: Date | string, timeZone: string): Date =>
  dayjs(date).tz(timeZone).startOf('day').toDate();

/** The half-open UTC bounds of the guest's local day containing `date`. */
export const localDayUtcRange = (date: Date | string, timeZone: string): { from: Date; to: Date } => {
  const start = dayjs(date).tz(timeZone).startOf('day');
  return { from: start.toDate(), to: start.add(1, 'day').toDate() };
};

export const formatLocalDate = (
  date: Date | string | null | undefined,
  format: string = DATE_FORMAT_SHORT,
  locale: string = 'en',
  timeZone?: string
): string => {
  if (!date) return '';

  // Always convert the instant: `dayjs(value).tz(zone)` handles both `Date`
  // objects and offset-bearing ISO strings. (`dayjs.tz(value, zone)` instead
  // parses a wall-clock string *as* that zone — e.g. it maps 09:00Z to 09:00
  // in UTC+10 rather than 19:00 — so it's not used for already-offset values.)
  const zoned = timeZone ? dayjs(date).tz(timeZone) : dayjs.tz(date);
  return zoned.locale(locale).format(format);
};
