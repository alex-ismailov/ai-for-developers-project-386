export const validation = {
  ui: {
    requiredField: 'Required field',
    invalidEmail: 'Invalid email',
    passwordMin: 'Password must be at least 8 characters',
    passwordMismatch: 'Passwords do not match',
    unknown: 'Something went wrong',
  },
  api: {
    // Keyed by the backend's stable `code` (spec #12, "Ошибки": `{code,
    // message}`, "фронт маппит code → текст en/es").
    INVALID_FIELD: 'One of the fields is invalid.',
    INVALID_JSON: 'The request could not be processed.',
    unknown: 'Something went wrong. Please try again.',
  },
};
