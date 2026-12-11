import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { en } from '@/shared/i18n/en';
import { es } from '@/shared/i18n/es';

vi.mock('next/font/google', () => ({
  Inter: () => ({ className: 'font-inter' }),
}));

vi.mock('@wrksz/themes/next', () => ({
  getTheme: async () => 'light',
  ThemeProvider: (props: { children: ReactNode }) => props.children,
}));

vi.mock('next-intl/server', () => ({
  getTranslations: async (opts: { locale: 'en' | 'es'; namespace: string }) => {
    const catalog = opts.locale === 'es' ? es : en;
    const node = opts.namespace.split('.').reduce<unknown>((current, key) => {
      if (current && typeof current === 'object' && key in current) {
        return (current as Record<string, unknown>)[key];
      }
      return undefined;
    }, catalog);

    return (key: string) => {
      if (node && typeof node === 'object' && key in node) {
        return (node as Record<string, string>)[key];
      }
      return key;
    };
  },
  hasLocale: (locales: readonly string[], locale: string) => locales.includes(locale),
}));

vi.mock('@/shared/ui/Link', () => ({
  Link: (props: { href: string; className?: string; children?: ReactNode }) => (
    <a className={props.className} href={props.href}>
      {props.children}
    </a>
  ),
}));

vi.mock('@/shared/i18n', () => ({
  routing: { locales: ['en', 'es'], defaultLocale: 'en' },
}));

vi.mock('@/shared/ui/Header', () => ({ Header: () => null }));
vi.mock('@/shared/ui/Toast', () => ({
  ToastProvider: (props: { children: ReactNode }) => props.children,
}));
vi.mock('@/widgets/admin-menu', () => ({ AdminMenu: () => null }));
vi.mock('@/features/switch-language', () => ({ LanguageSwitcher: () => null }));
vi.mock('@/features/switch-theme', () => ({ ThemeSwitcher: () => null }));
vi.mock('@/shared/theme/index.server', () => ({ THEME_PROVIDER_CONFIG: {} }));
vi.mock('next/navigation', () => ({ notFound: () => undefined }));
vi.mock('lucide-react', () => ({ Calendar: () => null }));

const { generateMetadata } = await import('../../../app/[locale]/layout');

describe('locale layout metadata', () => {
  it('uses the English catalog for the en locale', async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ locale: 'en' }) });

    expect(metadata.title).toBe('Calendar');
    expect(metadata.description).toBe('Book a meeting in a minute: choose a meeting type and a convenient time.');
    expect(metadata.openGraph?.locale).toBe('en_US');
  });

  it('uses the Spanish catalog for the es locale', async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ locale: 'es' }) });

    expect(metadata.title).toBe('Calendar');
    expect(metadata.description).toBe(
      'Reserva una reunión en un minuto: elige el tipo de reunión y una hora conveniente.'
    );
    expect(metadata.openGraph?.locale).toBe('es_ES');
  });
});
