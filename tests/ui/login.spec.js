import { test, expect } from '../../fixtures/pages.js';
import { users } from '../../test-data/users.js';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('TC-LOGIN-01 valid user can log in @smoke', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(users.standard);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('TC-LOGIN-02 locked-out user sees a clear error', async ({ page, loginPage }) => {
    await loginPage.login(users.lockedOut);

    await expect(loginPage.error).toContainText('Sorry, this user has been locked out.');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('TC-LOGIN-03 wrong credentials are rejected', async ({ loginPage }) => {
    await loginPage.login(users.invalid);

    await expect(loginPage.error).toContainText('Username and password do not match');
  });

  const requiredFields = [
    { case: 'TC-LOGIN-04', name: 'username is required', creds: { username: '', password: 'secret_sauce' }, message: 'Username is required' },
    { case: 'TC-LOGIN-05', name: 'password is required', creds: { username: 'standard_user', password: '' }, message: 'Password is required' },
  ];
  for (const row of requiredFields) {
    test(`${row.case} ${row.name}`, async ({ loginPage }) => {
      await loginPage.login(row.creds);
      await expect(loginPage.error).toContainText(row.message);
    });
  }

  test('TC-LOGIN-06 protected page redirects to login when not signed in', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');

    await expect(loginPage.error).toContainText("You can only access '/inventory.html' when you are logged in.");
  });

  test('TC-LOGIN-07 user can log out', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(users.standard);
    await inventoryPage.logout();

    await expect(loginPage.loginButton).toBeVisible();
    await page.goBack();
    await expect(loginPage.error).toBeVisible();
  });
});
