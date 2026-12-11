import { getAvailability } from '@/shared/api';
import type { Availability } from '@/shared/api';

// Unlike `entities/event-type` (server-only), availability is fetched from the
// browser: only the guest's browser knows their local time zone, which drives
// the `from`/`to` UTC boundaries of the queried day. `NEXT_PUBLIC_` is the only
// env prefix Next.js inlines into the client bundle, so the base URL lives here
// and is not hand-inlined (see the generated client in `shared/api`).
const DEFAULT_API_BASE_URL = 'http://localhost:8000';

export interface FetchAvailabilityParams {
  eventTypeId: string;
  from: string;
  to: string;
}

export const fetchAvailability = async ({ eventTypeId, from, to }: FetchAvailabilityParams): Promise<Availability> => {
  const { data, error } = await getAvailability({
    baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? DEFAULT_API_BASE_URL,
    query: { eventTypeId, from, to },
  });

  if (error || !data) {
    throw new Error('Failed to fetch availability');
  }

  return data;
};
