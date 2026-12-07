import { getTranslations } from 'next-intl/server';

import { HomePage, type HomeMessages } from '@/_pages/home';

const Page = async () => {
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

  return <HomePage messages={messages} bookHref='/book' />;
};

export default Page;
