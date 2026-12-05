import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import {Header} from '../components/Header';
export class InventoryPage extends BasePage { 
    readonly productCards: Locator;
    readonly cartBadge: Locator;
    readonly sortDropdown: Locator;
    readonly header: Header;

    constructor(page: Page) {
        super(page);
        this.productCards = page.locator('.inventory_item');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.sortDropdown = page.locator('.product_sort_container');
        this.header = new Header(page);
    }

    async addToCart(name: string) {
        
        await this.productCards
        .filter({ hasText: name })
        .getByRole('button', { name: 'Add to cart' })   
        .click();
  }

}
