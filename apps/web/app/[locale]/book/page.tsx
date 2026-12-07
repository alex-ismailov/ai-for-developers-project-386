import { getTranslations } from 'next-intl/server';

import { BookPage } from '@/_pages/book';

const Page = async () => {
  const t = await getTranslations('pages.book');

  return <BookPage title={t('title')} placeholder={t('placeholder')} />;
};

export default Page;
