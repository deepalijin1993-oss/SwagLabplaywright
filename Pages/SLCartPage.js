const { expect } = require('@playwright/test');

class SLCartPage {
    constructor(page) {
        this.page = page;

        this.checkoutButton = page.locator('#checkout');
        this.continueShoppingButton = page.locator('#continue-shopping');
        this.cartTitle = page.locator('.title');
    }

    async verifyCartPage() {

        // Cart URL verification
        await expect(this.page).toHaveURL('https://www.saucedemo.com/cart.html');

        // Cart page title
        await expect(this.cartTitle).toHaveText('Your Cart');

        // Checkout button verification
        await expect(this.checkoutButton).toBeVisible();
        await expect(this.checkoutButton).toHaveText('Checkout');

        // Continue Shopping button verification
        await expect(this.continueShoppingButton).toBeVisible();
        await expect(this.continueShoppingButton).toHaveText('Continue Shopping');
    }

    async clickCheckout() {
        await this.checkoutButton.click();

        // Checkout information URL verification
        await expect(this.page).toHaveURL(/checkout-step-one.html/);
    }

}

module.exports = { SLCartPage };