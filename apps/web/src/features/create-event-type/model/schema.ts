import { z } from 'zod';

// Mirrors the backend's authoritative rule (`apps/api/app/models/event_type.py`,
// spec #12: a working day is 09:00-18:00 UTC, so a duration must fit in it
// and starts are stepped by the duration itself) so invalid input is caught
// client-side before the request is sent.
export const MAX_DURATION_MINUTES = 540;
export const DURATION_STEP_MINUTES = 15;

type ValidationMessages = {
  titleRequired: string;
  durationStep: string;
  durationRange: string;
};

export const createEventTypeSchema = (messages: ValidationMessages) =>
  z.object({
    title: z.string().trim().min(1, messages.titleRequired),
    description: z.string(),
    durationMinutes: z.coerce
      .number<number>()
      .int()
      .refine(value => value > 0 && value <= MAX_DURATION_MINUTES, messages.durationRange)
      .refine(value => value % DURATION_STEP_MINUTES === 0, messages.durationStep),
  });

export type CreateEventTypeFormValues = z.infer<ReturnType<typeof createEventTypeSchema>>;
