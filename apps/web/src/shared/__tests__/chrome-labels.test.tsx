import { NextIntlClientProvider } from 'next-intl';
import type { ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { en } from '@/shared/i18n/en';
import { es } from '@/shared/i18n/es';
import { DrawerSide } from '@/shared/ui/Drawer';
import { Modal } from '@/shared/ui/Modal';
import { Pagination } from '@/shared/ui/Pagination';
import { ScrollIndicators } from '@/shared/ui/ScrollIndicators';

const withLocale = (locale: 'en' | 'es', children: ReactNode) => (
  <NextIntlClientProvider locale={locale} messages={locale === 'es' ? es : en}>
    {children}
  </NextIntlClientProvider>
);

const meta = { count: 20, currentPage: 2, perPage: 10, totalCount: 20, totalPages: 5 };

describe('chrome aria labels', () => {
  it('names the modal close controls in the active locale', () => {
    const english = renderToString(
      withLocale(
        'en',
        <Modal title='Title' showCloseButton closeOnBackdrop>
          <p>Body</p>
        </Modal>
      )
    );
    const spanish = renderToString(
      withLocale(
        'es',
        <Modal title='Título' showCloseButton closeOnBackdrop>
          <p>Cuerpo</p>
        </Modal>
      )
    );

    expect(english).toContain('aria-label="Close"');
    expect(english).toContain('aria-label="Close modal"');
    expect(spanish).toContain('aria-label="Cerrar"');
    expect(spanish).toContain('aria-label="Cerrar modal"');
  });

  it('names pagination controls in the active locale', () => {
    const english = renderToString(
      withLocale('en', <Pagination meta={meta} isDisabled={false} onPageChange={() => undefined} />)
    );
    const spanish = renderToString(
      withLocale('es', <Pagination meta={meta} isDisabled={false} onPageChange={() => undefined} />)
    );

    expect(english).toContain('aria-label="Page 2 of 5"');
    expect(english).toContain('aria-label="Previous page"');
    expect(english).toContain('aria-label="Next page"');
    expect(spanish).toContain('aria-label="Página 2 de 5"');
    expect(spanish).toContain('aria-label="Página anterior"');
    expect(spanish).toContain('aria-label="Página siguiente"');
  });

  it('names the drawer close control in the active locale', () => {
    const english = renderToString(
      withLocale(
        'en',
        <DrawerSide drawerId='nav' isOpen={false}>
          <p>Menu</p>
        </DrawerSide>
      )
    );
    const spanish = renderToString(
      withLocale(
        'es',
        <DrawerSide drawerId='nav' isOpen={false}>
          <p>Menú</p>
        </DrawerSide>
      )
    );

    expect(english).toContain('aria-label="Close sidebar"');
    expect(spanish).toContain('aria-label="Cerrar panel lateral"');
  });

  it('names the scroll indicators in the active locale', () => {
    const ref = { current: null };
    const english = renderToString(withLocale('en', <ScrollIndicators containerRef={ref} />));
    const spanish = renderToString(withLocale('es', <ScrollIndicators containerRef={ref} />));

    expect(english).toContain('aria-label="Scroll to top"');
    expect(english).toContain('aria-label="Scroll to bottom"');
    expect(spanish).toContain('aria-label="Desplazar al inicio"');
    expect(spanish).toContain('aria-label="Desplazar al final"');
  });
});
