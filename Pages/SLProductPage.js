const { expect } = require('@playwright/test');

class SLProductPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.addOnesieButton = page.locator('[data-test="add-to-cart-sauce-labs-onesie"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async validateProductsPage() {
    await expect(this.page).toHaveURL(/.*\/inventory\.html/);
    await expect(this.pageTitle).toHaveText('Products');
  }

  async sortLowToHigh() {
    await this.sortDropdown.selectOption('lohi');
  }

  async addOnesieToCart() {
    await this.addOnesieButton.click();
    await expect(this.cartBadge).toHaveText('1');
  }

  async goToCart() {
    await this.cartLink.click();
    await expect(this.page).toHaveURL(/.*\/cart\.html/);
  }
}

module.exports = { SLProductPage };