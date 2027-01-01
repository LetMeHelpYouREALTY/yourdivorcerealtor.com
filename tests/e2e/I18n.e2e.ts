import { expect, test } from '@playwright/test';

// Locale URLs exist; public nav no longer exposes a boilerplate lang switcher.
test.describe('I18n', () => {
  test('should load the French homepage route', async ({ page }) => {
    await page.goto('/fr');

    await expect(
      page.getByRole('heading', { level: 1, name: 'Luxury Real Estate for Divorce Transitions' }),
    ).toBeVisible();
  });
});
