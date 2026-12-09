const base = require('@playwright/test');
const { SLLoginPage } = require('../Pages/SLLoginPage');
const { SLProductPage } = require('../Pages/SLProductPage');
const { SLCartPage } = require('../Pages/SLCartPage');
const { SLCheckoutPage } = require('../Pages/SLCheckoutPage');

const test = base.test.extend({
  loginPage: async ({ page }, use) => {
    await use(new SLLoginPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new SLProductPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new SLCartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new SLCheckoutPage(page));
  },
});

const expect = base.expect;

module.exports = { test, expect };