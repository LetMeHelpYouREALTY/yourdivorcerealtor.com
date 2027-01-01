import { expect, takeSnapshot, test } from '@chromatic-com/playwright';

const homeH1 = 'Luxury Real Estate for Divorce Transitions';
const aboutH1 = 'Dr. Jan Duffy - Your Las Vegas Divorce Real Estate Expert';
const canSellH1 = 'Can I Sell My House During Divorce in Nevada?';

test.describe('Visual testing', () => {
  test.describe('Marketing pages', () => {
    test('should take screenshot of the homepage', async ({ page }, testInfo) => {
      await page.goto('/');

      await expect(page.getByRole('heading', { level: 1, name: homeH1 })).toBeVisible();

      await takeSnapshot(page, testInfo);
    });

    test('should take screenshot of the about page', async ({ page }, testInfo) => {
      await page.goto('/about');

      await expect(
        page.locator('main').getByRole('heading', { level: 1, name: aboutH1 }),
      ).toBeVisible();

      await takeSnapshot(page, testInfo);
    });

    test('should take screenshot of the can-I-sell guide', async ({ page }, testInfo) => {
      await page.goto('/can-i-sell-my-house-during-divorce');

      await expect(
        page.locator('main').getByRole('heading', { level: 1, name: canSellH1 }),
      ).toBeVisible();

      await takeSnapshot(page, testInfo);
    });
  });
});
