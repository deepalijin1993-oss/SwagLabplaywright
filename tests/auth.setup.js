const { test } = require('@playwright/test');
const path = require('path');
const { SLLoginPage } = require('../Pages/SLLoginPage');
const { SLProductPage } = require('../Pages/SLProductPage');

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

test('Authenticate Swag Labs standard user', async ({ page }) => {
  const loginPage = new SLLoginPage(page);
  const productPage = new SLProductPage(page);

  await loginPage.goto();
  await loginPage.validateLoginPage();
  await loginPage.login();
  await productPage.validateProductsPage();

  await page.context().storageState({ path: authFile });
});