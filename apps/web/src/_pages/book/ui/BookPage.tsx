import { getTranslations } from 'next-intl/server';

import { PageContainer } from '@/shared/ui/PageContainer';

export const BookPage = async () => {
  const t = await getTranslations('pages.book');

  return (
    <PageContainer className='justify-center'>
      <p className='text-base-content/70'>{t('placeholder')}</p>
    </PageContainer>
  );
};
