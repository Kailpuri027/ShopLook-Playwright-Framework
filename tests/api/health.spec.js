const { test, expect } = require('@playwright/test');

test.describe('API smoke checks', () => {
  test('homepage responds successfully', async ({ request }) => {
    const response = await request.get('https://shop-look.vercel.app/');
    expect(response.ok()).toBeTruthy();
  });

  test('account route responds successfully', async ({ request }) => {
    const response = await request.get('https://shop-look.vercel.app/account');
    expect(response.ok()).toBeTruthy();
  });
});
