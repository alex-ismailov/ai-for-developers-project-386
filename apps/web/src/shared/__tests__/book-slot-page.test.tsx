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

const slotCopy = {
  back: 'Back',
  durationMinutes: '{minutes} min',
  pickDay: 'Pick a day',
  slots: 'Available times',
  hint: 'Choose a day and a free slot.',
  free: 'Free',
  occupied: 'Booked',
  empty: 'No free slots on this day.',
  error: 'Could not load available slots. Please try again later.',
} as const;

vi.mock('next-intl', () => ({
  useLocale: () => 'en',
  useTranslations: () => (key: keyof typeof slotCopy) => slotCopy[key],
}));

const { SlotSelection } = await import('@/_pages/book-slot/ui/SlotSelection');

const eventType = {
  id: 'evt-1',
  title: 'Intro call',
  description: 'Say hi.',
  durationMinutes: 15,
  createdAt: '2026-01-01T09:00:00Z',
};

describe('slot page', () => {
  it('does not offer a back control', () => {
    const html = renderToString(<SlotSelection eventType={eventType} />);

    expect(html).not.toContain('>Back<');
    expect(html).not.toContain('href="/book"');
    expect(html).toContain('Intro call');
    expect(html).toContain('Say hi.');
  });

  it('keeps slot page spacing on an 8px grid', () => {
    const html = renderToString(<SlotSelection eventType={eventType} />);

    expect(html).toContain('mt-4');
    expect(html).not.toContain('mt-3');
    expect(html).not.toContain('px-3');
  });
});
