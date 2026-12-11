'use server';

import { revalidatePath } from 'next/cache';

import { createEventType as createEventTypeSdk } from '@/shared/api';
import type { EventType, EventTypeWritable } from '@/shared/api';

// Server action (never `NEXT_PUBLIC_`): the base URL is only read on the
// server, mirroring the read path in `@/entities/event-type/api/fetch-event-types`.
const DEFAULT_API_BASE_URL = 'http://localhost:8000';

export type CreateEventTypeError = { code: string; message: string };

export type CreateEventTypeResult =
  | { data: EventType; error?: undefined }
  | { data?: undefined; error: CreateEventTypeError };

const FALLBACK_ERROR: CreateEventTypeError = { code: 'INTERNAL_ERROR', message: 'Something went wrong.' };

const isApiError = (value: unknown): value is CreateEventTypeError =>
  typeof value === 'object' && value !== null && 'code' in value && 'message' in value;

export const createEventType = async (input: EventTypeWritable): Promise<CreateEventTypeResult> => {
  const { data, error } = await createEventTypeSdk({
    baseUrl: process.env.API_BASE_URL ?? DEFAULT_API_BASE_URL,
    body: input,
  });

  if (error) {
    return { error: isApiError(error) ? error : FALLBACK_ERROR };
  }

  if (!data) {
    return { error: FALLBACK_ERROR };
  }

  // The catalog (`/book`) reads event types server-side on every request; this
  // just makes sure Next's caches don't serve a stale list after creation.
  // `'layout'` (rather than a locale-specific path) invalidates `/en/book`
  // and `/es/book` alike.
  revalidatePath('/', 'layout');

  return { data };
};
