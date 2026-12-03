import { TZDate } from '@daypicker/react';
import dayjs from 'dayjs';
import 'dayjs/locale/es';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import timezone from 'dayjs/plugin/timezone';
import updateLocale from 'dayjs/plugin/updateLocale';
import utc from 'dayjs/plugin/utc';
import weekOfYear from 'dayjs/plugin/weekOfYear';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(customParseFormat);
dayjs.extend(updateLocale);
dayjs.extend(weekOfYear);
dayjs.updateLocale('en', { weekStart: 1 });
dayjs.updateLocale('es', { weekStart: 1 });

export const getTimeZone = () => dayjs.tz.guess();

export const toTZDate = (date: Date) => TZDate.tz(getTimeZone(), date);
