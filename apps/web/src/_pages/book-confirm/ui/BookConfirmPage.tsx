import { notFound } from 'next/navigation';

import { fetchEventTypes } from '@/entities/event-type';

import { BookingForm } from './BookingForm';

type BookConfirmPageProps = PageProps<'/[locale]/book/[eventTypeId]/[start]'>;

export const BookConfirmPage = async ({ params }: BookConfirmPageProps) => {
  const { eventTypeId, start } = await params;

  const eventTypes = await fetchEventTypes().catch(() => null);
  const eventType = eventTypes?.find(type => type.id === eventTypeId);

  if (!eventType) {
    notFound();
  }

  return <BookingForm eventType={eventType} start={start} />;
};
