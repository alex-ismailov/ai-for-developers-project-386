import { is, isNil } from 'ramda';

export const isString = is(String);
export const isNumber = is(Number);
export const isFunction = is(Function);

const isArray = is(Array);

export const isObject = (value: unknown): value is Record<string, unknown> =>
  is(Object)(value) && !isNil(value) && !isArray(value);

export const isError = (value: unknown): value is Error => is(Error)(value);
