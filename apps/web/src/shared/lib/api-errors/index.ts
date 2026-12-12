'use client';

import { useTranslations } from 'next-intl';

// The backend's stable machine codes (spec #12, "Ошибки"); the single place
// that maps them to localized copy. Unknown/future codes fall back to
// `unknown` instead of showing a raw code.
const KNOWN_API_ERROR_CODES = [
  'INVALID_FIELD',
  'INVALID_JSON',
  'SLOT_TAKEN',
  'EVENT_TYPE_NOT_FOUND',
  'START_IN_PAST',
  'START_OUTSIDE_WINDOW',
  'START_OUTSIDE_HOURS',
  'START_OFF_STEP',
  'INTERNAL_ERROR',
] as const;

export type KnownApiErrorCode = (typeof KNOWN_API_ERROR_CODES)[number];

export const isKnownApiErrorCode = (code: string): code is KnownApiErrorCode =>
  (KNOWN_API_ERROR_CODES as readonly string[]).includes(code);

export const useApiErrorMessage = (): ((code: string) => string) => {
  const t = useTranslations('shared.validation.api');
  return (code: string) => (isKnownApiErrorCode(code) ? t(code) : t('unknown'));
};
