const { test, expect } = require('../../src/fixtures/base');

test.describe('Authentication', () => {
  test('shows validation for invalid credentials', async ({ accountPage, testData }) => {
    await accountPage.goto();
    await accountPage.expectLoaded();
    await accountPage.login(testData.users.invalid.email, testData.users.invalid.name);
    await expect(accountPage.errorMessage).toBeVisible();
  });

  test('allows a valid user to sign in when credentials exist', async ({ accountPage, testData }) => {
    await accountPage.goto();
    await accountPage.expectLoaded();
    await accountPage.login(testData.users.valid.email, testData.users.valid.name);
    await expect(accountPage.page).toHaveURL(/account/);
  });
});
