import { expect, test } from '@playwright/test';

// Checkly monitors production via `*.check.e2e.ts` after deploy. Local/CI runs the full `playwright test` suite.

test.describe('Sanity', () => {
  test.describe('Marketing pages', () => {
    test('should display the homepage', async ({ page, baseURL }) => {
      await page.goto(`${baseURL}/`);

      await expect(
        page.getByRole('heading', { name: 'Luxury Real Estate for Divorce Transitions' }),
      ).toBeVisible();
    });

    test('should navigate to About Dr. Jan', async ({ page, baseURL }) => {
      await page.goto(`${baseURL}/`);

      await page.getByRole('link', { name: 'About Dr. Jan' }).click();

      await expect(page).toHaveURL(/\/about\/?$/);

      await expect(
        page.getByRole('heading', { name: /Dr\. Jan Duffy/i }),
      ).toBeVisible();
    });

    test('should load the can-I-sell divorce guide', async ({ page, baseURL }) => {
      await page.goto(`${baseURL}/can-i-sell-my-house-during-divorce`);

      await expect(
        page.getByRole('heading', { name: /Can I Sell My House During Divorce/i }),
      ).toBeVisible();
    });
  });
});
