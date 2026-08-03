const { test, expect } = require('../../src/fixtures/base');

test.describe('Shop Look storefront', () => {
  test('homepage loads and shows core storefront elements', async ({ homePage }) => {
    await homePage.goto();
    await homePage.expectLoaded();
    await expect(homePage.searchBox).toBeVisible();
    await expect(homePage.signInLink).toBeVisible();
    await expect(homePage.cartLink).toBeVisible();
  });

  test('user can open the account page from the home page', async ({ homePage, accountPage }) => {
    await homePage.goto();
    await homePage.openAccount();
    await accountPage.expectLoaded();
  });
});
