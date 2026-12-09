const { expect } = require('@playwright/test');

class SLCartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async validateCartItem(productName) {
    await expect(this.page).toHaveURL(/.*cart\.html/);
    await expect(this.page.locator('.inventory_item_name', { hasText: productName })).toBeVisible();
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = { SLCartPage };