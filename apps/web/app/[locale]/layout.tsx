import { Calendar } from 'lucide-react';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { LanguageSwitcher } from '@/features/switch-language';
import { routing } from '@/shared/i18n';
import { Header } from '@/shared/ui/Header';
import { Link } from '@/shared/ui/Link';

export const generateStaticParams = () => routing.locales.map(locale => ({ locale }));

const LocaleLayout = async (props: LayoutProps<'/[locale]'>) => {
  const { children, params } = props;
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  const t = await getTranslations('app.appShell');

  return (
    <NextIntlClientProvider>
      <Header
        className='border-base-content/10 sticky top-0 border-b'
        leftSlot={
          <Link className='flex-x items-center gap-2 text-base font-semibold' href='/'>
            <Calendar aria-hidden className='text-primary size-5' />
            {t('appName')}
          </Link>
        }
        rightSlot={
          <div className='flex-x items-center gap-4'>
            <Link className='btn btn-ghost btn-sm' href='/book'>
              {t('navigation.bookCall')}
            </Link>
            <LanguageSwitcher />
          </div>
        }
      />
      {children}
    </NextIntlClientProvider>
  );
};

export default LocaleLayout;
