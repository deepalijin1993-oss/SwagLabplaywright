const { test, expect } = require('../Fixtures/test-fixtures');

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Swag Labs Login Tests', () => {
  test('Validate Login Page and login with .env credentials', async ({ page, loginPage, productPage }) => {
    await loginPage.goto('https://www.saucedemo.com/');
    await loginPage.validateLoginPage();
    await loginPage.login();
    await productPage.validateProductsPage();

  });
});