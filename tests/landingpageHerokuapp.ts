import {test, expect} from '@playwright/test';

test('visit landingpage-herokuapp and capture navigation', async ({ page }) => {
  await page.goto('https://landingpage-herokuapp.herokuapp.com/', {
    waitUntil: 'networkidle',
  });
  await page.screenshot({
    path: 'test-results/the-internet-home.png',
    fullPage: true,
  });

  await expect(page).toHaveURL(/the-internet\.herokuapp\.com/);
});
