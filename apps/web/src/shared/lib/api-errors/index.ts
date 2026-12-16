'use client';

import { useTranslations } from 'next-intl';

import type { ErrorCode } from '../../api';
import { validation as enValidation } from '../../i18n/en/shared/validation';

// The backend's stable machine codes now come from the generated contract; the
// en catalog is type-checked against `ErrorCode`, so its keys are the runtime
// list of known codes. Unknown/future codes fall back to `unknown` instead of
// showing a raw code.
const KNOWN_API_ERROR_CODES = new Set<string>(Object.keys(enValidation.api).filter(code => code !== 'unknown'));

export type KnownApiErrorCode = ErrorCode;

export const isKnownApiErrorCode = (code: string): code is ErrorCode => KNOWN_API_ERROR_CODES.has(code);

export const useApiErrorMessage = (): ((code: string) => string) => {
  const t = useTranslations('shared.validation.api');
  return (code: string) => (isKnownApiErrorCode(code) ? t(code) : t('unknown'));
};
