const { test, expect } = require('../Fixtures/test-fixtures');

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Swag Labs Login Tests', () => {
  test('Validate Login Page and login with .env credentials', async ({ loginPage, productPage }) => {
    await loginPage.goto();
    await loginPage.validateLoginPage();
    await loginPage.login();
    await productPage.validateProductsPage();
  });

  test('Show error message for locked out user', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('locked_out_user', process.env.SL_PASSWORD);
    await expect(loginPage.page.locator('[data-test="error"]')).toBeVisible();
  });
});