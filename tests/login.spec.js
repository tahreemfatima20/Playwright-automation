import { test, expect } from '@playwright/test';

test.only('Login and navigate to Trade-in flow', async ({ page }) => {
  await page.goto('https://staging-seller.techbazaar.pk/login', { timeout: 900000, waitUntil: 'networkidle' });

  await page.waitForSelector('#validationCustomEmail', { timeout: 15000 });
  await page.fill('#validationCustomEmail', 'dapox79655@calorpg.com');
  await page.click('.w-100.btn.btn-primary');

  await page.waitForSelector('#validationCustomPassword', { timeout: 20000 });
  await page.fill('#validationCustomPassword', 'test111');

  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle', timeout: 45000 }),
    page.click('.w-100.btn.btn-primary')
  ]);
});