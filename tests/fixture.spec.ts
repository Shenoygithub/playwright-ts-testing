import { test, expect } from '../fixtures/base';

test.describe('Fixture: loggedInPage', () => {
  test('starts on the Products page', { tag: '@smoke' }, async ({ loggedInPage }) => {
    await expect(loggedInPage).toHaveURL(/inventory/);
    await expect(loggedInPage.getByText('Products', { exact: true })).toBeVisible();
    await expect(loggedInPage.locator('.inventory_item')).toHaveCount(6);
  });

  test('each test gets a fresh page with an empty cart', async ({ loggedInPage }) => {
    await expect(loggedInPage.locator('.shopping_cart_badge')).toHaveCount(0);
  });

  test('fixture page can continue into the cart', async ({ loggedInPage }) => {
    await loggedInPage
      .locator('.inventory_item')
      .filter({ hasText: 'Sauce Labs Backpack' })
      .getByRole('button', { name: 'Add to cart' })
      .click();

    await loggedInPage.locator('.shopping_cart_link').click();

    await expect(loggedInPage).toHaveURL(/cart/);
    await expect(loggedInPage.locator('.cart_item')).toHaveCount(1);
  });
});
