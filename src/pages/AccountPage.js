const { expect } = require('@playwright/test');

class AccountPage {
  constructor(page) {
    this.page = page;
    this.pageHeading = page.getByRole('heading', { name: /account/i });
    this.emailInput = page.getByLabel(/email/i);
    this.fullName = page.getByLabel(/fullname/i);
    this.signInButton = page.getByRole('button', { name: /sign in/i });
    this.errorMessage = page.locator('[role="alert"], .error, .text-red-500');
  }

  async goto() {
    await this.page.goto('/account');
  }

  async expectLoaded() {
    await expect(this.pageHeading).toBeVisible();
  }

  async login(email, name) {
    await this.emailInput.fill(email);
    await this.fullName.fill(name);
    await this.signInButton.click();
  }
}

module.exports = { AccountPage };