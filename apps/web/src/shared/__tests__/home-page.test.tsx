import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { HomePage, type HomeMessages } from '@/_pages/home';
import { home as homeEs } from '@/shared/i18n/es/pages/home';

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

  it('uses the agreed Spanish copy', () => {
    expect(homeEs.badge).toBe('Reserva rápida de una llamada');
    expect(homeEs.heroTitle).toBe('Calendar');
    expect(homeEs.heroDescription).toBe(
      'Reserva una reunión en un minuto: elige el tipo de reunión y una hora conveniente.'
    );
    expect(homeEs.cta).toBe('Reservar');
    expect(homeEs.featuresTitle).toBe('Funciones');
    expect(homeEs.featureChoose).toBe('Elige el tipo de reunión y la hora.');
    expect(homeEs.featureBooking).toBe('Reserva rápida con confirmación.');
    expect(homeEs.featureAdmin).toBe(
      'Gestiona los tipos de reunión y consulta las próximas reservas en el área de administración.'
    );
  });
});
