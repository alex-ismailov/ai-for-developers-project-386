import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { HomePage, type HomeMessages } from '@/_pages/home';

const messages: HomeMessages = {
  badge: 'Quick call booking',
  heroTitle: 'Calendar',
  heroDescription: 'Book a meeting in a minute: choose a meeting type and a convenient time.',
  cta: 'Book',
  featuresTitle: 'Features',
  featureChoose: 'Choose a meeting type and a time.',
  featureBooking: 'Fast booking with confirmation.',
  featureAdmin: 'Manage meeting types and see upcoming bookings in the admin area.',
};

describe('home page', () => {
  it('renders the service pitch and navigates to the booking page', () => {
    const html = renderToString(<HomePage messages={messages} bookHref='/en/book' />);

    expect(html).toContain('Quick call booking');
    expect(html).toContain('Calendar');
    expect(html).toContain('Book a meeting in a minute');
    expect(html).toContain('>Book<');
    expect(html).toContain('Features');
    expect(html).toContain('Choose a meeting type and a time.');
    expect(html).toContain('Fast booking with confirmation.');
    expect(html).toContain('Manage meeting types and see upcoming bookings in the admin area.');
    expect(html).toContain('href="/en/book"');
  });
});
