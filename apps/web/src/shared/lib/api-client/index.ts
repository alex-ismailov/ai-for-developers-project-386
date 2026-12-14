// Shared plumbing for the generated SDK wrappers: one base-URL policy and one
// `{code, message}` error/result shape, instead of copies per entity.
export const DEFAULT_API_BASE_URL = 'http://localhost:8000';

/** Server-side calls (server components, server actions): `API_BASE_URL`. */
export const getServerApiBaseUrl = (): string => process.env.API_BASE_URL ?? DEFAULT_API_BASE_URL;

/** Browser calls: only `NEXT_PUBLIC_`-prefixed env is inlined client-side. */
export const getClientApiBaseUrl = (): string => {
  const configured = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (configured === 'same-origin') return '';
  return configured ?? DEFAULT_API_BASE_URL;
};

/**
 * For modules that run both on the server and in the browser (e.g. the
 * availability fetch used by the confirm page and the guest UI): prefer the
 * public URL, fall back to the server-only one. In the browser the non-public
 * variable is not inlined, so this is just `NEXT_PUBLIC_API_BASE_URL`.
 */
export const getApiBaseUrl = (): string =>
  typeof window === 'undefined' ? getServerApiBaseUrl() : getClientApiBaseUrl();

/** The API's stable error body (spec #12, "Ошибки"). */
export interface ApiError {
  code: string;
  message: string;
}

/** Bare success or `{ error }`, matching the SDK's `{ data, error }` result. */
export type ApiResult<T> = { data: T; error?: undefined } | { data?: undefined; error: ApiError };

export const FALLBACK_ERROR: ApiError = {
  code: 'INTERNAL_ERROR',
  message: 'Something went wrong.',
};

export const isApiError = (value: unknown): value is ApiError =>
  typeof value === 'object' && value !== null && 'code' in value && 'message' in value;

export const toApiError = (error: unknown): ApiError => (isApiError(error) ? error : FALLBACK_ERROR);
