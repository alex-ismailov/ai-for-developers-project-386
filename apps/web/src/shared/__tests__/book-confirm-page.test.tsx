import type { ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@/shared/ui/Link', () => ({
  Link: (props: { href: string; className?: string; children?: ReactNode }) => (
    <a className={props.className} href={props.href}>
      {props.children}
    </a>
  ),
}));

vi.mock('@/shared/ui/Toast', () => ({
  useToast: () => ({ showToast: () => undefined }),
}));

const confirmCopy: Record<string, string> = {
  back: 'Back',
  heading: 'Confirm your booking',
  summaryTitle: 'Your booking',
  yourDetails: 'Your details',
  confirm: 'Confirm booking',
  change: 'Change time',
  'fields.name': 'Name',
  'fields.email': 'Email',
  'validation.nameRequired': 'Please enter your name.',
  'validation.emailRequired': 'Please enter your email.',
  'validation.emailInvalid': 'Please enter a valid email address.',
};

vi.mock('next-intl', () => ({
  useLocale: () => 'en',
  useTranslations: () => (key: string) => confirmCopy[key] ?? key,
}));

vi.mock('@/shared/lib/dates', async importOriginal => ({
  ...(await importOriginal<typeof import('@/shared/lib/dates')>()),
  useLocalTimeZone: () => 'America/La_Paz',
}));

const classTokens = (html: string) =>
  [...html.matchAll(/class="([^"]*)"/g)].flatMap(match => (match[1] ?? '').split(/\s+/));

const { BookingForm } = await import('@/_pages/book-confirm/ui/BookingForm');

const eventType = {
  id: 'evt-1',
  title: 'Intro call',
  description: 'Say hi.',
  durationMinutes: 15,
  createdAt: '2026-01-01T09:00:00Z',
};

describe('confirm page', () => {
  it('does not offer a back control', () => {
    const html = renderToString(<BookingForm eventType={eventType} start='2026-04-02T13:00:00Z' />);

    expect(html).not.toContain('>Back<');
    expect(html).toContain('Change time');
    expect(html).toContain('Intro call');
    expect(html).toContain('Say hi.');
  });

  it('keeps confirm page spacing on an 8px grid', () => {
    const html = renderToString(<BookingForm eventType={eventType} start='2026-04-02T13:00:00Z' />);
    const tokens = classTokens(html);

    expect(tokens).not.toContain('gap-1');
    expect(tokens).not.toContain('mt-1');
    expect(tokens).not.toContain('gap-3');
    expect(tokens).toContain('gap-2');
    expect(tokens).toContain('mt-2');
    expect(tokens).toContain('gap-4');
  });
});
