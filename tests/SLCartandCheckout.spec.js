const { test, expect } = require('@playwright/test');

const { SLLoginPage } = require('../Pages/SLLoginPage');
const { SLProductPage } = require('../Pages/SLProductPage');
const { SLCartPage } = require('../Pages/SLCartPage');
const { SLCheckoutPage } = require('../Pages/SLCheckoutPage');

const checkoutData = require('../test-data/-Checkoutdata.json');
test('Swag Labs Complete Checkout Flow', async ({ page }) => {

    // Login
    const loginPage = new SLLoginPage(page);

    await loginPage.openLoginPage();

    await loginPage.login(
        process.env.SAUCE_USERNAME,
        process.env.SAUCE_PASSWORD
    );

    // Product Page
    const productPage = new SLProductPage(page);

    await productPage.verifyProductPage();

    // Sort Price Low to High
    await productPage.sortLowToHigh();

    // Add First Product to Cart
    await productPage.addFirstProductToCart();

    // Open Cart
    await productPage.openCart();

    // Cart Page
    const cartPage = new SLCartPage(page);

    await cartPage.verifyCartPage();

    // Checkout
    await cartPage.clickCheckout();

    // Checkout Information Page
    const checkoutPage = new SLCheckoutPage(page);

    await checkoutPage.verifyCheckoutPage();

    // Enter JSON Test Data
    await checkoutPage.enterCheckoutInformation(checkoutData);

    // Continue
    await checkoutPage.clickContinue();

  // Verify Checkout Overview
await checkoutPage.verifyCheckoutOverview();

// Click Finish
await checkoutPage.clickFinish();

// Verify Order Confirmation
await checkoutPage.verifyOrderConfirmation();

});