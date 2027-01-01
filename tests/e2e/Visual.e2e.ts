import { expect, takeSnapshot, test } from '@chromatic-com/playwright';

test.describe('Visual testing', () => {
  test.describe('Marketing pages', () => {
    test('should take screenshot of the homepage', async ({ page }, testInfo) => {
      await page.goto('/');

      await expect(
        page.getByRole('heading', { name: 'Luxury Real Estate for Divorce Transitions' }),
      ).toBeVisible();

      await takeSnapshot(page, testInfo);
    });

    test('should take screenshot of the about page', async ({ page }, testInfo) => {
      await page.goto('/about');

      await expect(
        page.getByRole('heading', { name: /Dr\. Jan Duffy/i }),
      ).toBeVisible();

      await takeSnapshot(page, testInfo);
    });

    test('should take screenshot of the can-I-sell guide', async ({ page }, testInfo) => {
      await page.goto('/can-i-sell-my-house-during-divorce');

      await expect(
        page.getByRole('heading', { name: /Can I Sell My House During Divorce/i }),
      ).toBeVisible();

      await takeSnapshot(page, testInfo);
    });
  });
});
