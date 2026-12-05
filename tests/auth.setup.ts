// This file is used to set up authentication for Playwright tests. 
// It logs in a user and saves the authentication state to a JSON file for later use in tests.
import {test as setup, expect} from '@playwright/test';

import { users } from '../data/users';

// This setup file is used to authenticate a user and save the authentication state to a JSON file.
setup('authenticate', async ({ page }) => {
    // Navigate to the login page and perform login actions
await page.goto('/');
await page.getByPlaceholder('Username').fill(users.standard.username);
await page.getByPlaceholder('Password').fill(users.standard.password);
await page.getByRole('button', { name: 'Login' }).click();
await expect(page.getByText('Products', { exact: true })).toBeVisible();
// Save the authentication state to a JSON file for later use
await page.context().storageState({ path: 'playwright/.auth/user.json' }); 
});
