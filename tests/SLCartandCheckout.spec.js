const { test, expect } = require('../Fixtures/test-fixtures');
const checkoutData = require('../test-data/CheckoutData.json');

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Swag Labs Cart and Checkout Tests', () => {
  test('Complete end-to-end cart and checkout flow', async ({
    loginPage,
    productPage,
    cartPage,
    checkoutPage,
  }) => {
    const productName = 'Sauce Labs Backpack';
    const { firstName, lastName, postalCode } = checkoutData.checkoutData;

    await loginPage.goto();
    await loginPage.login();

    await productPage.validateProductsPage();
    await productPage.addProductToCart(productName);
    await productPage.openCart();

    await cartPage.validateCartItem(productName);
    await cartPage.clickCheckout();

    await checkoutPage.fillCheckoutInformation(firstName, lastName, postalCode);
    await checkoutPage.finishCheckout();
    await checkoutPage.validateOrderComplete();
  });
});