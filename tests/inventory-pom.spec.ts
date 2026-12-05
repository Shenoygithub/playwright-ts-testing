import {test, expect } from '../fixtures/base'
import { InventoryPage } from '../pages/InventoryPage';
test('add backpack to cart via page object', async ({loggedInPage}) => {
    const inventoryPage = new InventoryPage(loggedInPage);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');      
 });
