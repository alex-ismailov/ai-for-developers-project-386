import { ThemeProvider } from '@wrksz/themes/next';
import { getLocale } from 'next-intl/server';
import type { ReactNode } from 'react';

import '@/_app/styles';
import { THEME_PROVIDER_CONFIG } from '@/shared/theme/index.server';

const RootLayout = async (props: { children: ReactNode }) => {
  const { children } = props;
  const locale = await getLocale();

  return (
    <html suppressHydrationWarning lang={locale}>
      <body suppressHydrationWarning className='bg-base-100 min-h-dvh w-full antialiased'>
        <ThemeProvider {...THEME_PROVIDER_CONFIG}>{children}</ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
