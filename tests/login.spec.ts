import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../data/users';


test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  
  test('valid user can log in',{tag: '@smoke'}, async ({ page }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  test('locked out user sees an error', async () => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await loginPage.expectError('Sorry, this user has been locked out.');
  });

  test('empty credentials shows validation', async () => {
    await loginPage.login('', '');
    await loginPage.expectError('Username is required');
  });
});