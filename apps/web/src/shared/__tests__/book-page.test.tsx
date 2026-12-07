import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { BookPage } from '@/_pages/book';
import { book as bookEs } from '@/shared/i18n/es/pages/book';

describe('booking placeholder page', () => {
  it('renders the placeholder copy', () => {
    const html = renderToString(<BookPage title='Booking' placeholder='Booking will be here.' />);

    expect(html).toContain('Booking will be here.');
  });

  it('uses the agreed Spanish placeholder', () => {
    expect(bookEs.title).toBe('Reserva');
    expect(bookEs.placeholder).toBe('La reserva estará aquí.');
  });
});
