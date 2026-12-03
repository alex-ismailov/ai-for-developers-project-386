import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { routing } from '@/shared/i18n';

export const generateStaticParams = () => routing.locales.map(locale => ({ locale }));

const LocaleLayout = async (props: LayoutProps<'/[locale]'>) => {
  const { children, params } = props;
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  return <NextIntlClientProvider>{children}</NextIntlClientProvider>;
};

export default LocaleLayout;
