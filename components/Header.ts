//import Header from '..components/Header.ts';
import {Page, Locator} from '@playwright/test';
export class Header {
    readonly Page: Page;
    readonly cartBadge: Locator;
    readonly menuButton: Locator;
    readonly logoutLink: Locator;

    constructor(page: Page) {
        this.Page = page;
        this.cartBadge = page.locator('.shopping-cart-badge');
        this.menuButton = page.locator('#react-burger-menu-btn');
        this.logoutLink = page.locator('#logout_sidebar_link');

    }
    async logout() {
        await this.menuButton.click();
        await this.logoutLink.click();
    }   
}
