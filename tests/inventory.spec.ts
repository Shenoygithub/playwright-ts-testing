import { test, expect } from '../fixtures/base';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Inventory', () => {
  test('shows 6 products', async ({ loggedInPage }) => {
    await expect(loggedInPage.locator('.inventory_item')).toHaveCount(6);
  });

  test('adding backpack updates cart badge', async ({ loggedInPage }) => {
    await expect(loggedInPage.locator('.shopping_cart_badge')).toHaveCount(0);

    await loggedInPage
      .locator('.inventory_item')
      .filter({ hasText: 'Sauce Labs Backpack' })
      .getByRole('button', { name: 'Add to cart' })
      .click();

    await expect(loggedInPage.locator('.shopping_cart_badge')).toHaveText('1');
  });
  test('logout via header component', async ({ loggedInPage }) => {
  const inventoryPage = new InventoryPage(loggedInPage);
    await inventoryPage.header.logout();            
   await expect(loggedInPage).toHaveURL('/');
 });  
});





/*import { test, expect } from '@playwright/test';

test.describe('Inventory', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
  });

  test('shows 6 products', async ({ page }) => {
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });

  test('adding backpack updates cart badge', async ({ page }) => {
     await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
    await page
      .locator('.inventory_item')
      .filter({ hasText: 'Sauce Labs Backpack' })
      .getByRole('button', { name: 'Add to cart' })
      .click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
   
  });
});*/
