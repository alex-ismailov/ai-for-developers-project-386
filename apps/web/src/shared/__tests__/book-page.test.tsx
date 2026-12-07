import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { book as bookEs } from '@/shared/i18n/es/pages/book';

vi.mock('next-intl/server', () => ({
  getTranslations: async () => (key: 'title' | 'placeholder') =>
    key === 'title' ? 'Booking' : 'Booking will be here.',
}));

const { BookPage } = await import('@/_pages/book');

describe('booking placeholder page', () => {
  it('renders the placeholder copy', async () => {
    const html = renderToString(await BookPage());

    expect(html).toContain('Booking will be here.');
  });

  it('uses the agreed Spanish placeholder', () => {
    expect(bookEs.title).toBe('Reserva');
    expect(bookEs.placeholder).toBe('La reserva estará aquí.');
  });
});
