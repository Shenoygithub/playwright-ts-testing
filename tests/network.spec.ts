import { test, expect } from '@playwright/test';
import { users } from '../data/users';

test('products still render when images fail', async ({ page }) => {
  let blocked = 0;

  await page.route('**/*.jpg', async (route) => {
    blocked++;
    await route.fulfill({ status: 501 });
  });

  await page.goto('/');
  await page.getByPlaceholder('Username').fill(users.standard.username);
  await page.getByPlaceholder('Password').fill(users.standard.password);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.locator('.inventory_item')).toHaveCount(6);
  await expect.poll(() => blocked).toBeGreaterThan(0);
});
