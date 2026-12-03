import dayjs from 'dayjs';

import { getTimeZone } from './timezone';

const ISO_DATE = 'YYYY-MM-DD';

export const parseLocalIsoDate = (value: string): Date | null => {
  const day = dayjs.tz(value, ISO_DATE, getTimeZone());
  return day.isValid() ? day.toDate() : null;
};

export const serializeLocalIsoDate = (value: Date): string => dayjs.tz(value).format(ISO_DATE);

export const endOfLocalDay = (date: Date): Date => dayjs.tz(date).endOf('day').toDate();
