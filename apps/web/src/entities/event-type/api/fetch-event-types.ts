import 'server-only';
import { listEventTypes } from '@/shared/api';
import type { EventType } from '@/shared/api';

// The SDK client has no base URL configured by default (see
// ../../../shared/api/client.gen.ts, generated and never hand-edited).
// `API_BASE_URL` points the server-side fetch at the FastAPI app; it is not
// `NEXT_PUBLIC_`-prefixed because it is only ever read on the server.
const DEFAULT_API_BASE_URL = 'http://localhost:8000';

export const fetchEventTypes = async (): Promise<EventType[]> => {
  const { data, error } = await listEventTypes({
    baseUrl: process.env.API_BASE_URL ?? DEFAULT_API_BASE_URL,
  });

  if (error || !data) {
    throw new Error('Failed to fetch event types');
  }

  return data;
};
