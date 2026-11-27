import { test, expect } from '@playwright/test';

test('visit Sauce Demo Shopify and capture left navigation pages', async ({ page }) => {
  await page.goto('https://sauce-demo.myshopify.com/', {
    waitUntil: 'networkidle',
  });

  await page.screenshot({
    path: 'test-results/sauce-demo-home.png',
    fullPage: true,
  });

  for (const label of ['Catalog', 'Blog', 'About Us']) {
    await page.getByRole('link', { name: label, exact: true }).first().click();
    await page.waitForLoadState('networkidle');

    await page.screenshot({
      path: `test-results/sauce-demo-${label.toLowerCase().replace(/\s+/g, '-')}.png`,
      fullPage: true,
    });
  }

  await expect(page).toHaveURL(/sauce-demo\.myshopify\.com/);
});
