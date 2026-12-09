const { test } = require('../Fixtures/test-fixtures');

test.describe('Swag Labs Product Tests', () => {

    test('Validate Products page, sort low to high, and add Sauce Labs Onesie', async ({ page, loginPage, productPage }) => {

        // Step 1: Open Login Page
        await page.goto('https://www.saucedemo.com/');

        // Step 2: Login
        await loginPage.login();

        // Step 3: Validate Products Page
        await productPage.validateProductsPage();

        // Step 4: Sort Products
        await productPage.sortLowToHigh();

        // Step 5: Add Onesie to Cart
        await productPage.addOnesieToCart();

    });

});
