'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

import { buildSlotRows, fetchAvailability, type SlotRow } from '@/entities/availability';
import type { EventType } from '@/shared/api';
import { getCalendarWindow } from '@/shared/lib/booking';
import { formatLocalDate, getTimeZone, localDayUtcRange, useLocalTimeZone } from '@/shared/lib/dates';
import { getNow } from '@/shared/lib/now';
import { Badge } from '@/shared/ui/Badge';
import { Calendar } from '@/shared/ui/Calendar';
import { Card, CardBody, CardTitle } from '@/shared/ui/Card';
import { Link } from '@/shared/ui/Link';
import { PageContainer } from '@/shared/ui/PageContainer';
import { Skeleton } from '@/shared/ui/Skeleton';

interface SlotSelectionProps {
  eventType: EventType;
}

export const SlotSelection = ({ eventType }: SlotSelectionProps) => {
  const t = useTranslations('pages.bookSlot');
  const locale = useLocale();
  const timeZone = useLocalTimeZone();

  const [selectedDay, setSelectedDay] = useState<Date | undefined>();
  const [rows, setRows] = useState<SlotRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleDaySelect = (day: Date | undefined) => {
    setSelectedDay(day);
    setRows([]);
    setError(false);
    setLoading(Boolean(day));
  };

  useEffect(() => {
    if (!selectedDay) {
      return;
    }

    // The queried range is the selected *local* day expressed as UTC bounds
    // (spec #12: the client converts the guest's local day to UTC, the server
    // only ever sees UTC instants). `localDayUtcRange` gives the clean
    // half-open `[from, to)`.
    const { from, to } = localDayUtcRange(selectedDay, getTimeZone());

    let cancelled = false;

    fetchAvailability({ eventTypeId: eventType.id, from: from.toISOString(), to: to.toISOString() })
      .then(availability => {
        if (cancelled) return;
        setRows(
          buildSlotRows({
            starts: availability.starts,
            occupied: availability.occupied,
            durationMinutes: eventType.durationMinutes,
          })
        );
      })
      .catch(() => {
        if (cancelled) return;
        setError(true);
        setRows([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedDay, eventType.id, eventType.durationMinutes]);

  const tz = timeZone ?? getTimeZone();
  const formatTime = (iso: string) => formatLocalDate(iso, 'HH:mm', locale, tz);
  const formatDay = (day: Date) => formatLocalDate(day, 'ddd, D MMM YYYY', locale, tz);
  const calendarWindow = timeZone ? getCalendarWindow(getNow(), timeZone) : null;

  return (
    <PageContainer className='items-stretch'>
      <div className='mx-auto w-full max-w-5xl'>
        <Link href='/book' className='link'>
          {t('back')}
        </Link>

        <div className='mt-4'>
          <h1 className='text-base-content text-3xl font-bold tracking-tight'>{eventType.title}</h1>
          <p className='text-base-content/70 mt-2'>{eventType.description}</p>
          <Badge size='sm' variant='soft' className='mt-3'>
            {t('durationMinutes', { minutes: eventType.durationMinutes })}
          </Badge>
        </div>

        <div className='mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2'>
          <Card variant='border'>
            <CardBody>
              <CardTitle>{t('pickDay')}</CardTitle>
              {timeZone ? (
                <Calendar
                  mode='single'
                  selected={selectedDay}
                  className='justify-center'
                  timeZone={timeZone}
                  disabled={
                    calendarWindow ? { before: calendarWindow.firstDay, after: calendarWindow.lastDay } : undefined
                  }
                  onSelect={handleDaySelect}
                />
              ) : (
                <Skeleton className='h-72 w-full' />
              )}
            </CardBody>
          </Card>

          <Card variant='border'>
            <CardBody>
              <CardTitle>{t('slots')}</CardTitle>

              {!selectedDay && <p className='text-base-content/70 mt-4'>{t('hint')}</p>}

              {selectedDay && <p className='text-base-content/70 mt-2 text-sm font-medium'>{formatDay(selectedDay)}</p>}

              {selectedDay && loading && (
                <div className='flex-y mt-4 gap-2'>
                  <Skeleton className='h-10 w-full' />
                  <Skeleton className='h-10 w-full' />
                  <Skeleton className='h-10 w-full' />
                </div>
              )}

              {selectedDay && !loading && error && <p className='text-error mt-4'>{t('error')}</p>}

              {selectedDay && !loading && !error && rows.length === 0 && (
                <p className='text-base-content/70 mt-4'>{t('empty')}</p>
              )}

              {selectedDay && !loading && !error && rows.length > 0 && (
                <ul className='mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2'>
                  {rows.map(row =>
                    row.status === 'free' ? (
                      <li key={row.start}>
                        <Link
                          href={`/book/${eventType.id}/${encodeURIComponent(row.start)}`}
                          className='border-base-content/10 flex-x hover:border-primary items-center justify-between gap-2 rounded-lg border px-3 py-2 transition-colors'
                        >
                          <span className='text-base-content font-medium tabular-nums'>
                            {formatTime(row.start)}–{formatTime(row.end)}
                          </span>
                          <Badge size='sm' color='success'>
                            {t('free')}
                          </Badge>
                        </Link>
                      </li>
                    ) : (
                      <li
                        key={`${row.start}-${row.status}`}
                        className='border-base-content/10 flex-x items-center justify-between gap-2 rounded-lg border px-3 py-2'
                      >
                        <span className='text-base-content font-medium tabular-nums'>
                          {formatTime(row.start)}–{formatTime(row.end)}
                        </span>
                        <Badge size='sm' color='neutral'>
                          {t('occupied')}
                        </Badge>
                      </li>
                    )
                  )}
                </ul>
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </PageContainer>
  );
};
