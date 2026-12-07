import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { BookPage } from '@/_pages/book';

describe('booking placeholder page', () => {
  it('renders the placeholder copy', () => {
    const html = renderToString(<BookPage title='Booking' placeholder='Booking will be here.' />);

    expect(html).toContain('Booking will be here.');
  });
});
