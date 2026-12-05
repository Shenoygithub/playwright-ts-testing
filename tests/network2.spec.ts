import { test, expect } from '@playwright/test';

test('login triggers dashboard API with 200', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  const shortcuts = page.waitForResponse('**/api/v2/dashboard/shortcuts');

  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();

  const res = await shortcuts;
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('application/json');
});