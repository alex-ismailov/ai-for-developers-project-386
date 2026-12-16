import { describe, expect, it } from 'vitest';

import { isKnownApiErrorCode } from '../index';

const CONTRACT_ERROR_CODES = [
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

describe('known API error codes', () => {
  it.each(CONTRACT_ERROR_CODES)('recognizes %s', code => {
    expect(isKnownApiErrorCode(code)).toBe(true);
  });

  it('rejects an unknown/future code so the caller falls back to unknown copy', () => {
    expect(isKnownApiErrorCode('FUTURE_CODE')).toBe(false);
  });
});
