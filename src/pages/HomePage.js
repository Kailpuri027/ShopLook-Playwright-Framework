const { expect } = require('@playwright/test');

class HomePage {
  constructor(page) {
    this.page = page;
    this.logo = page.getByRole('link', { name: /shop look home/i });
    this.searchBox = page.getByRole('searchbox', { name: /search shop look/i });
    this.signInLink = page.getByRole('link', { name: /hello, sign in/i });
    this.cartLink = page.getByRole('link', { name: /view cart/i });
    this.heroHeading = page.getByRole('heading', { name: /everything you need/i });
    this.bestSellersHeading = page.getByRole('heading', { name: /best sellers/i });
    this.categoryLinks = page.getByRole('link', { name: /electronics|home & kitchen|fashion|beauty|sports & outdoors|books|toys & games|grocery & gourmet|pet supplies|automotive|office & school|health & household/i });
  }

  async goto() {
    await this.page.goto('/');
  }

  async expectLoaded() {
    await expect(this.heroHeading).toBeVisible();
    await expect(this.bestSellersHeading).toBeVisible();
  }

  async openAccount() {
    await this.signInLink.click();
  }

  async search(productName) {
    await this.searchBox.fill(productName);
    await this.page.getByRole('button', { name: /submit search/i }).click();
  }
}

module.exports = { HomePage };
