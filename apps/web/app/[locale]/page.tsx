import { getLocale, getTranslations } from 'next-intl/server';

import { HomePage, type HomeMessages } from '@/_pages/home';
import { getPathname } from '@/shared/i18n';

const Page = async () => {
  const locale = await getLocale();
  const t = await getTranslations('pages.home');

  const messages: HomeMessages = {
    badge: t('badge'),
    heroTitle: t('heroTitle'),
    heroDescription: t('heroDescription'),
    cta: t('cta'),
    featuresTitle: t('featuresTitle'),
    featureChoose: t('featureChoose'),
    featureBooking: t('featureBooking'),
    featureAdmin: t('featureAdmin'),
  };

  return <HomePage messages={messages} bookHref={getPathname({ href: '/book', locale })} />;
};

export default Page;
