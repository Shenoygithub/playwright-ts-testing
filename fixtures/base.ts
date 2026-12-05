import { test as base, expect, type Page } from '@playwright/test';
import { users } from '../data/users';

/**
 * test as base -- because to avoid confusion
 * typw Page -- because test case do not run it has steps which is called in another page 
 * The fixtures this project adds on top of Playwright's built-in ones.
 * `loggedInPage` gives a test a Page that is already logged in.
 */
type MyFixtures = {
  loggedInPage: Page;
};

export const test = base.extend<MyFixtures>({
  loggedInPage: async ({ page }, use) => {
    await page.goto('/inventory.html');
    /*await page.goto('/');
    await page.getByPlaceholder('Username').fill(users.standard.username);
    await page.getByPlaceholder('Password').fill(users.standard.password);
    await page.getByRole('button', { name: 'Login' }).click();*/

    await use(page); // hand the logged-in page to the test
  },
});

export { expect };//it can be exported
