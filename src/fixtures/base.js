const base = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { AccountPage } = require('../pages/AccountPage');
const testData = require('./testData');

const test = base.test.extend({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  accountPage: async ({ page }, use) => {
    await use(new AccountPage(page));
  },
  testData: async ({}, use) => {
    await use(testData);
  },
});

module.exports = { test, expect: base.expect };
