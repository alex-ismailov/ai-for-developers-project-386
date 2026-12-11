import { notFound } from 'next/navigation';

import { fetchEventTypes } from '@/entities/event-type';

import { SlotSelection } from './SlotSelection';

type BookSlotPageProps = PageProps<'/[locale]/book/[eventTypeId]'>;

export const BookSlotPage = async ({ params }: BookSlotPageProps) => {
  const { eventTypeId } = await params;

  const eventTypes = await fetchEventTypes().catch(() => null);
  const eventType = eventTypes?.find(type => type.id === eventTypeId);

  if (!eventType) {
    notFound();
  }

  return <SlotSelection eventType={eventType} />;
};
