import { expect, test } from '@playwright/test';

import { eventTypeIdByTitle } from './event-type-id';

// Booking e2e (issue #17): a guest picks a type, selects a free slot, enters
// name + email, and confirms. Same determinism as book-slot.spec.ts: the API
// clock is pinned via NOW_OVERRIDE and the browser timezone to UTC+10 (see
// playwright.config.ts), so the first "Intro call" slot renders as 19:00 local
// (09:00 UTC).
const NOW = new Date('2026-03-31T00:00:00Z');

test('guest books a free slot and sees confirmation', async ({ page }) => {
  const introCallId = await eventTypeIdByTitle(page.request, 'Intro call');
  await page.clock.install({ time: NOW });

  await page.goto('/book');
  await page.getByRole('link', { name: /Intro call/ }).click();
  await expect(page).toHaveURL(new RegExp(`/en/book/${introCallId}$`));
  expect(page.url()).not.toContain('intro-call');

  // Select the local day 2026-03-31 and click the first free slot (19:00 local).
  await page.locator('button', { hasText: /^31$/ }).click();
  await expect(page.getByText('19:00')).toBeVisible();

  await page.getByRole('link', { name: /19:00/ }).first().click();

  await expect(page).toHaveURL(new RegExp(`/en/book/${introCallId}/2026-03-31T09`));
  expect(decodeURIComponent(page.url())).not.toContain('Intro call');
  await expect(page.getByRole('heading', { name: 'Confirm your booking' })).toBeVisible();

  await page.getByLabel('Name').fill('Ada Lovelace');
  await page.getByLabel('Email').fill('ada@example.com');
  await page.getByRole('button', { name: 'Confirm booking' }).click();

  // The guest stays on this confirm page: the slot summary remains, and the
  // status plus "book another" replace the form. There is no separate screen.
  await expect(page).toHaveURL(new RegExp(`/en/book/${introCallId}/2026-03-31T09`));
  await expect(page.getByRole('heading', { name: 'Confirm your booking' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Your booking' })).toBeVisible();
  await expect(page.getByText('Intro call')).toBeVisible();
  await expect(page.getByRole('heading', { name: "You're booked" })).toBeVisible();
  await expect(page.getByText('Your booking is confirmed.')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Book another call' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Back' })).toHaveCount(0);
});
