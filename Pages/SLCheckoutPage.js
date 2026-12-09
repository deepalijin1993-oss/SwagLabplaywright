const { expect } = require('@playwright/test');

class SLCheckoutPage {
    constructor(page) {
        this.page = page;

        // Checkout Information
        this.pageTitle = page.locator('.title');
        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.postalCode = page.locator('#postal-code');
        this.continueButton = page.locator('#continue');
        this.cancelButton = page.locator('#cancel');

        // Checkout Overview
        this.paymentInfo = page.locator('.summary_value_label').first();
        this.shippingInfo = page.locator('.summary_value_label').nth(1);
        this.itemTotal = page.locator('.summary_subtotal_label');
        this.tax = page.locator('.summary_tax_label');
        this.total = page.locator('.summary_total_label');
        this.finishButton = page.locator('#finish');

        // Order Confirmation
        this.completeHeader = page.locator('.complete-header');
        this.backHomeButton = page.locator('#back-to-products');
    }

    async verifyCheckoutPage() {
        await expect(this.page).toHaveURL(/checkout-step-one.html/);
        await expect(this.pageTitle).toHaveText('Checkout: Your Information');
        await expect(this.continueButton).toBeVisible();
        await expect(this.cancelButton).toBeVisible();
    }

    async enterCheckoutInformation(data) {
        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        await this.postalCode.fill(data.postalCode);
    }

    async clickContinue() {
        await this.continueButton.click();
        await expect(this.page).toHaveURL(/checkout-step-two.html/);
    }

    async verifyCheckoutOverview() {
        await expect(this.page).toHaveURL(/checkout-step-two.html/);
        await expect(this.pageTitle).toHaveText('Checkout: Overview');

        await expect(this.paymentInfo).toContainText('SauceCard');
        await expect(this.shippingInfo).toContainText('Delivery');

        await expect(this.itemTotal).toBeVisible();
        await expect(this.tax).toBeVisible();
        await expect(this.total).toBeVisible();

        await expect(this.finishButton).toBeVisible();
        await expect(this.finishButton).toHaveText('Finish');
    }

    async clickFinish() {
        await this.finishButton.click();
        await expect(this.page).toHaveURL(/checkout-complete.html/);
    }

    async verifyOrderConfirmation() {
        await expect(this.page).toHaveURL(/checkout-complete.html/);
        await expect(this.completeHeader).toHaveText('Thank you for your order!');
        await expect(this.backHomeButton).toBeVisible();
        await expect(this.backHomeButton).toHaveText('Back Home');
    }
}

module.exports = { SLCheckoutPage };