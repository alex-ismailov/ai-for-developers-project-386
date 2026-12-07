import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { LanguageSwitcher } from '@/features/switch-language';
import { IntlLink, routing } from '@/shared/i18n';
import { Header } from '@/shared/ui/Header';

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
          <IntlLink className='text-base font-semibold' href='/'>
            {t('appName')}
          </IntlLink>
        }
        rightSlot={
          <div className='flex items-center gap-3'>
            <IntlLink className='btn btn-ghost btn-sm' href='/book'>
              {t('navigation.bookCall')}
            </IntlLink>
            <LanguageSwitcher />
          </div>
        }
      />
      {children}
    </NextIntlClientProvider>
  );
};

export default LocaleLayout;
