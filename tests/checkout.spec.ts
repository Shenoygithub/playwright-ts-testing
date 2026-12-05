import { test, expect } from '../fixtures/base';

test.describe('Checkout', () => {
  test('adding products to', async ({ loggedInPage }) => {
    await expect(loggedInPage.locator('.inventory_item')).toHaveCount(6);
  });
  

    test('user can buy two products', async ({ loggedInPage: page }) => {

        await page.locator('.product_sort_container').selectOption('lohi');
        await page.locator('.inventory_item').nth(0).getByRole('button', {name: 'Add to Cart'}).click();
        await page.locator('.inventory_item').nth(1).getByRole('button', {name: 'Add to Cart'}).click();

        await expect(page.locator('.shopping_cart_link')).toHaveText('2');
        await page.locator('.shopping_cart_badge').click();

        await expect(page.locator('.cart_item')).toHaveCount(2);

        await page.getByRole('button', {name: 'checkout'}).click();

        await page.getByPlaceholder('First Name').fill('Ashika');
        await page.getByPlaceholder('Last Name').fill('Rai');
        
        await page.getByPlaceholder('Zip/Postal Code').fill('577401');
        await page.getByRole('button', {name: 'continue'}).click();

         await page.getByRole('button', {name: 'finish'}).click();

         await expect(page.getByText('Thank you for your order!')).toBeVisible();


     });        
});
