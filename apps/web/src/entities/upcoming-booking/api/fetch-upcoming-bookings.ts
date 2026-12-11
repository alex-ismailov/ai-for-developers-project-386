import 'server-only';
import { listBookings } from '@/shared/api';
import type { BookingWithEventType } from '@/shared/api';

// Server-side read for the owner's page, mirroring
// `@/entities/event-type/api/fetch-event-types`: the base URL is only read on
// the server, so it is not `NEXT_PUBLIC_`-prefixed.
const DEFAULT_API_BASE_URL = 'http://localhost:8000';

export const fetchUpcomingBookings = async (): Promise<BookingWithEventType[]> => {
  const { data, error } = await listBookings({
    baseUrl: process.env.API_BASE_URL ?? DEFAULT_API_BASE_URL,
  });

  if (error || !data) {
    throw new Error('Failed to fetch upcoming bookings');
  }

  return data;
};
