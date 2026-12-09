const { test, expect } = require('../Fixtures/test-fixtures');

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Swag Labs Product Tests', () => {
  test('Add product to cart and verify cart badge', async ({ loginPage, productPage }) => {
    const productName = 'Sauce Labs Backpack';

    await loginPage.goto();
    await loginPage.login();

    await productPage.validateProductsPage();
    await productPage.addProductToCart(productName);

    await expect(productPage.cartBadge).toHaveText('1');
  });
});