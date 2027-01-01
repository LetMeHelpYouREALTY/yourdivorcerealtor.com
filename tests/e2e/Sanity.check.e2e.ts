import { expect, test } from '@playwright/test';

// Checkly monitors production via `*.check.e2e.ts` after deploy. Local/CI runs the full `playwright test` suite.

test.describe('Sanity', () => {
  test.describe('Marketing pages', () => {
    test('should display the homepage', async ({ page, baseURL }) => {
      await page.goto(`${baseURL}/`);

      await expect(
        page.getByRole('heading', { level: 1, name: 'Luxury Real Estate for Divorce Transitions' }),
      ).toBeVisible();
    });

    test('should navigate to About Dr. Jan', async ({ page, baseURL }) => {
      await page.goto(`${baseURL}/`);

      await page
        .getByRole('navigation', { name: 'Main navigation' })
        .getByRole('link', { name: 'About Dr. Jan' })
        .click();

      await expect(page).toHaveURL(/\/about\/?$/);

      await expect(
        page.locator('main').getByRole('heading', {
          level: 1,
          name: 'Dr. Jan Duffy - Your Las Vegas Divorce Real Estate Expert',
        }),
      ).toBeVisible();
    });

    test('should load the can-I-sell divorce guide', async ({ page, baseURL }) => {
      await page.goto(`${baseURL}/can-i-sell-my-house-during-divorce`);

      await expect(
        page.locator('main').getByRole('heading', {
          level: 1,
          name: 'Can I Sell My House During Divorce in Nevada?',
        }),
      ).toBeVisible();
    });
  });
});
