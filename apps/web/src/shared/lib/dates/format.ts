import dayjs from 'dayjs';

import './timezone';

const SECONDS_PER_DAY = 24 * 60 * 60;
const ONE_YEAR_IN_DAYS = 365;
export const ONE_YEAR_IN_SECONDS = ONE_YEAR_IN_DAYS * SECONDS_PER_DAY;

const DATE_FORMAT_SHORT = 'DD MMM YYYY';
const DATE_FORMAT_JOINED = 'MMMM YYYY';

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
