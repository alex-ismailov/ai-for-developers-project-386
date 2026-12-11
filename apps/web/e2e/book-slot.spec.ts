import { expect, test } from '@playwright/test';

// Slot-selection e2e (issue #16). The API's clock is pinned to NOW_OVERRIDE and
// the guest's browser timezone to UTC+10 (see playwright.config.ts). The browser
// clock is fixed to the same instant so the calendar's "today" is deterministic.
//
// With `NOW_OVERRIDE = 2026-03-31T00:00:00Z`, the guest's local day 2026-03-31
// spans UTC [2026-03-30T14:00:00Z, 2026-03-31T14:00:00Z). The 15-minute "Intro
// call" therefore starts at 09:00 UTC = 19:00 in the guest's timezone — which is
// what we assert to prove slots render in the guest's local time.
const NOW = new Date('2026-03-31T00:00:00Z');

test("guest selects a type and sees that day's slots in their local timezone", async ({ page }) => {
  await page.clock.install({ time: NOW });

  await page.goto('/book');
  await expect(page).toHaveURL(/\/en\/book$/);

  await page.getByRole('link', { name: /Intro call/ }).click();
  await expect(page).toHaveURL(/\/en\/book\/11111111-1111-1111-1111-111111111111$/);
  await expect(page.getByRole('heading', { name: 'Intro call' })).toBeVisible();

  // Select the local day 2026-03-31 in the inline calendar.
  await page.locator('button', { hasText: /^31$/ }).click();

  // The first free slot starts at 09:00 UTC, i.e. 19:00 in UTC+10.
  await expect(page.getByText('19:00')).toBeVisible();
  await expect(page.getByText('Free').first()).toBeVisible();
});
