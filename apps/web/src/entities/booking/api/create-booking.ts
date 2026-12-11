import { createBooking as createBookingSdk } from '@/shared/api';
import type { Booking, BookingWritable } from '@/shared/api';

// The guest books from their browser (like `entities/availability`), so the
// API base URL is client-visible and `NEXT_PUBLIC_`-prefixed for the same
// reason: only the browser-side bundle sees it inlined.
const DEFAULT_API_BASE_URL = 'http://localhost:8000';

export interface CreateBookingError {
  code: string;
  message: string;
}

export type CreateBookingResult =
  | { data: Booking; error?: undefined }
  | { data?: undefined; error: CreateBookingError };

const FALLBACK_ERROR: CreateBookingError = { code: 'INTERNAL_ERROR', message: 'Something went wrong.' };

const isApiError = (value: unknown): value is CreateBookingError =>
  typeof value === 'object' && value !== null && 'code' in value && 'message' in value;

export const createBooking = async (input: BookingWritable): Promise<CreateBookingResult> => {
  const { data, error } = await createBookingSdk({
    baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? DEFAULT_API_BASE_URL,
    body: input,
  });

  if (error) {
    return { error: isApiError(error) ? error : FALLBACK_ERROR };
  }

  if (!data) {
    return { error: FALLBACK_ERROR };
  }

  return { data };
};
