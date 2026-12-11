import { getTranslations } from 'next-intl/server';

import { PageContainer } from '@/shared/ui/PageContainer';

// Placeholder: ticket #18 implements the real "upcoming bookings" list
// (spec #12, "список предстоящих встреч"). This page only exists so the
// "Admin" header item has somewhere to go.
export const AdminBookingsPage = async () => {
  const t = await getTranslations('pages.admin.bookings');

  return (
    <PageContainer>
      <div className='mx-auto w-full max-w-4xl'>
        <h1 className='text-base-content text-3xl font-bold tracking-tight'>{t('heading')}</h1>
        <p className='text-base-content/70 mt-2'>{t('comingSoon')}</p>
      </div>
    </PageContainer>
  );
};
