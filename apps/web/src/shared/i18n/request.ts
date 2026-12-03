import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';

import { en } from './en';
import { es } from './es';
import { routing } from './routing';

const catalogs = { en, es } as const;

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

  return {
    locale,
    messages: catalogs[locale],
  };
});
