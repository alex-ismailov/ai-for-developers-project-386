'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import dayjs from 'dayjs';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { createBooking } from '@/entities/booking';
import type { EventType } from '@/shared/api';
import { useLocalTimeZone } from '@/shared/lib/dates';
import { Badge } from '@/shared/ui/Badge';
import { Button } from '@/shared/ui/Button';
import { Card, CardBody, CardTitle } from '@/shared/ui/Card';
import { Form } from '@/shared/ui/Form';
import { FormInputField } from '@/shared/ui/FormInputField';
import { Link } from '@/shared/ui/Link';
import { Skeleton } from '@/shared/ui/Skeleton';
import { useToast } from '@/shared/ui/Toast';

interface BookingFormProps {
  eventType: EventType;
  start: string;
}

interface BookingFormValues {
  name: string;
  email: string;
}

const buildSchema = (messages: { nameRequired: string; emailRequired: string; emailInvalid: string }) =>
  z.object({
    name: z.string().trim().min(1, messages.nameRequired),
    email: z.string().trim().min(1, messages.emailRequired).pipe(z.email(messages.emailInvalid)),
  });

export const BookingForm = ({ eventType, start }: BookingFormProps) => {
  const t = useTranslations('pages.bookConfirm');
  const tApiErrors = useTranslations('shared.validation.api');
  const locale = useLocale();
  const timeZone = useLocalTimeZone();
  const { showToast } = useToast();
  const [confirmed, setConfirmed] = useState(false);

  const schema = buildSchema({
    nameRequired: t('validation.nameRequired'),
    emailRequired: t('validation.emailRequired'),
    emailInvalid: t('validation.emailInvalid'),
  });

  const methods = useForm<BookingFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '' },
  });

  const apiErrorMessage = (code: string): string => {
    const known: Record<string, string> = {
      SLOT_TAKEN: tApiErrors('SLOT_TAKEN'),
      EVENT_TYPE_NOT_FOUND: tApiErrors('EVENT_TYPE_NOT_FOUND'),
      START_IN_PAST: tApiErrors('START_IN_PAST'),
      START_OUTSIDE_WINDOW: tApiErrors('START_OUTSIDE_WINDOW'),
      START_OUTSIDE_HOURS: tApiErrors('START_OUTSIDE_HOURS'),
      START_OFF_STEP: tApiErrors('START_OFF_STEP'),
      INVALID_FIELD: tApiErrors('INVALID_FIELD'),
      INVALID_JSON: tApiErrors('INVALID_JSON'),
      INTERNAL_ERROR: tApiErrors('INTERNAL_ERROR'),
    };
    return known[code] ?? tApiErrors('unknown');
  };

  const onSubmit = async (values: BookingFormValues) => {
    const result = await createBooking({
      eventTypeId: eventType.id,
      start,
      name: values.name,
      email: values.email,
    });

    if (result.error) {
      showToast('error', apiErrorMessage(result.error.code));
      return;
    }

    setConfirmed(true);
  };

  const backHref = `/book/${eventType.id}`;
  const startDate = timeZone ? dayjs.tz(start, timeZone).locale(locale) : null;

  const summary = startDate ? (
    <div className='flex-y mt-4 gap-1'>
      <p className='text-base-content font-medium'>{startDate.format('dddd, D MMMM YYYY')}</p>
      <p className='text-base-content/70 tabular-nums'>
        {startDate.format('HH:mm')} – {startDate.add(eventType.durationMinutes, 'minute').format('HH:mm')}
      </p>
    </div>
  ) : (
    <Skeleton className='mt-4 h-12 w-56' />
  );

  if (confirmed) {
    return (
      <div className='mx-auto w-full max-w-2xl'>
        <Card variant='border'>
          <CardBody>
            <CardTitle>{t('confirmedTitle')}</CardTitle>
            <p className='text-base-content/70 mt-2'>{t('confirmedMessage')}</p>
            <p className='text-base-content mt-4 font-semibold'>{eventType.title}</p>
            {summary}
            <div className='mt-6'>
              <Link href='/book' className='btn btn-primary'>
                {t('bookAnother')}
              </Link>
            </div>
          </CardBody>
        </Card>
      </div>
    );
  }

  return (
    <div className='mx-auto w-full max-w-5xl'>
      <Link href={backHref} className='link'>
        {t('back')}
      </Link>

      <h1 className='text-base-content mt-4 text-3xl font-bold tracking-tight'>{t('heading')}</h1>

      <div className='mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2'>
        <Card variant='border'>
          <CardBody>
            <CardTitle>{t('summaryTitle')}</CardTitle>
            <p className='text-base-content mt-4 font-semibold'>{eventType.title}</p>
            <p className='text-base-content/70 mt-1'>{eventType.description}</p>
            {summary}
            <Badge size='sm' variant='soft' className='mt-4'>
              {t('durationMinutes', { minutes: eventType.durationMinutes })}
            </Badge>
          </CardBody>
        </Card>

        <Card variant='border'>
          <CardBody>
            <CardTitle>{t('yourDetails')}</CardTitle>
            <Form methods={methods} onSubmit={onSubmit}>
              <FormInputField<BookingFormValues> name='name' label={t('fields.name')} />
              <FormInputField<BookingFormValues> name='email' type='email' label={t('fields.email')} />
              <div className='flex-x gap-3'>
                <Button type='submit' color='primary' disabled={methods.formState.isSubmitting}>
                  {t('confirm')}
                </Button>
                <Link href={backHref} className='btn btn-ghost'>
                  {t('change')}
                </Link>
              </div>
            </Form>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};
