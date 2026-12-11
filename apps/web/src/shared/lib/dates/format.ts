import dayjs from 'dayjs';

import './timezone';

const SECONDS_PER_DAY = 24 * 60 * 60;
const ONE_YEAR_IN_DAYS = 365;
export const ONE_YEAR_IN_SECONDS = ONE_YEAR_IN_DAYS * SECONDS_PER_DAY;

const DATE_FORMAT_SHORT = 'DD MMM YYYY';
const DATE_FORMAT_JOINED = 'MMMM YYYY';

export const formatLocalDate = (
  date: Date | string | null | undefined,
  format: string = DATE_FORMAT_SHORT,
  locale: string = 'en',
  timeZone?: string
): string => {
  if (!date) return '';

  // `.tz(zone)` converts an existing instant; `dayjs.tz(value, zone)` would
  // instead reinterpret the value as wall-clock time *in* that zone.
  const zoned = timeZone ? dayjs(date).tz(timeZone) : dayjs.tz(date);
  return zoned.locale(locale).format(format);
};

export const formatUtcDate = (
  date: Date | string | null | undefined,
  format: string = DATE_FORMAT_SHORT,
  locale: string = 'en'
): string => {
  if (!date) return '';

  return dayjs.utc(date).locale(locale).format(format);
};

export const formatJoinedDate = (date: Date | string): string => {
  return `Joined ${formatUtcDate(date, DATE_FORMAT_JOINED)}`;
};
