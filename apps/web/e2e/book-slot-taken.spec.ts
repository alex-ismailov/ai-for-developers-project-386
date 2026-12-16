import { expect, test, type APIRequestContext, type Page } from '@playwright/test';

import { eventTypeIdByTitle } from './event-type-id';

// SLOT_TAKEN e2e (issue #46): the guest's confirm page was opened for a free
// slot, then another guest takes that slot before the form is submitted. The
// API returns 409 SLOT_TAKEN and the error stays inline on the confirm form
// without a toast, until the guest leaves to choose another slot.
const NOW = new Date('2026-03-31T00:00:00Z');
const API_BASE_URL = 'http://127.0.0.1:8010';
const GUEST_TIME_ZONE = 'Australia/Brisbane';

// Local 2026-04-03 in UTC+10: [2026-04-02T14:00:00Z, 2026-04-03T14:00:00Z).
const DAY_FROM = '2026-04-02T14:00:00Z';
const DAY_TO = '2026-04-03T14:00:00Z';

const localTime = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: GUEST_TIME_ZONE,
  }).format(new Date(iso));

const freeStarts = async (request: APIRequestContext, eventTypeId: string) => {
  const response = await request.get(`${API_BASE_URL}/api/v1/availability`, {
    params: { eventTypeId, from: DAY_FROM, to: DAY_TO },
  });
  expect(response.ok()).toBe(true);
  const { starts } = (await response.json()) as { starts: string[] };
  return starts;
};

const pickDayInSlotPage = async (page: Page) => {
  await page.getByRole('button', { name: 'Go to the Next Month' }).click();
  await page.locator('button', { hasText: /^3$/ }).click();
};

test('guest sees persistent SLOT_TAKEN inline and a clean form on another slot', async ({ page, request }) => {
  const introCallId = await eventTypeIdByTitle(request, 'Intro call');
  await page.clock.install({ time: NOW });

  const starts = await freeStarts(request, introCallId);
  expect(starts.length).toBeGreaterThan(1);
  const start = starts[0];
  expect(start).toBeDefined();
  if (!start) {
    return;
  }

  // Pick the chosen slot on the real slot page, then continue to confirm.
  await page.goto(`/en/book/${introCallId}`);
  await pickDayInSlotPage(page);
  const slot = page.getByRole('button', { name: new RegExp(`^${localTime(start)}–`) });
  await expect(slot).toContainText('Free');
  await slot.click();
  await page.getByRole('link', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { name: 'Confirm your booking' })).toBeVisible();

  await page.getByLabel('Name').fill('Ada Lovelace');
  await page.getByLabel('Email').fill('ada@example.com');

  // Another guest takes the slot while the confirm form is still open.
  const occupyResponse = await request.post(`${API_BASE_URL}/api/v1/bookings`, {
    data: {
      eventTypeId: introCallId,
      start,
      name: 'Grace Hopper',
      email: 'grace@example.com',
    },
  });
  expect([201, 409]).toContain(occupyResponse.status());

  await page.getByRole('button', { name: 'Confirm booking' }).click();

  const formPanel = page.getByTestId('booking-form-panel');
  const alert = formPanel.getByRole('alert');
  await expect(alert).toHaveText('This time has already been booked. Please choose another slot.');
  await expect(alert.getByRole('button')).toHaveCount(0);
  await expect(page.locator('.toast [role="alert"]')).toHaveCount(0);

  await expect(page.getByLabel('Name')).toHaveValue('Ada Lovelace');
  await expect(page.getByLabel('Email')).toHaveValue('ada@example.com');
  await expect(page.getByRole('button', { name: 'Confirm booking' })).toBeEnabled();

  // Editing fields or waiting past the toast duration does not dismiss it.
  await page.getByLabel('Name').fill('Ada Byron');
  await page.clock.runFor(5500);
  await expect(alert).toBeVisible();
  await expect(formPanel.getByRole('alert')).toHaveCount(1);

  // Re-submitting the same taken slot updates the same alert without a toast.
  await page.getByRole('button', { name: 'Confirm booking' }).click();
  await expect(formPanel.getByRole('alert')).toHaveCount(1);
  await expect(page.locator('.toast [role="alert"]')).toHaveCount(0);

  // Leave to choose another time and continue with a different free slot.
  await page.getByRole('link', { name: 'Change time' }).click();
  await expect(page).toHaveURL(new RegExp(`/en/book/${introCallId}$`));

  const nextStarts = await freeStarts(request, introCallId);
  const nextStart = nextStarts.find(candidate => candidate !== start);
  expect(nextStart).toBeDefined();
  if (!nextStart) {
    return;
  }

  await pickDayInSlotPage(page);
  const nextSlot = page.getByRole('button', { name: new RegExp(`^${localTime(nextStart)}–`) });
  await expect(nextSlot).toContainText('Free');
  await nextSlot.click();
  await page.getByRole('link', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { name: 'Confirm your booking' })).toBeVisible();
  await expect(page.getByTestId('booking-form-panel').getByRole('alert')).toHaveCount(0);
  await expect(page.getByLabel('Name')).toHaveValue('');
  await expect(page.getByLabel('Email')).toHaveValue('');
});
