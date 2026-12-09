const { expect } = require('@playwright/test');

class SLLoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.url = process.env.BASE_URL || 'https://www.saucedemo.com/';
    this.expectedTitle = 'Swag Labs';
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
  }

  async goto(customUrl = this.url) {
    await this.page.goto(customUrl);
  }

  async validateLoginPage() {
    await expect(this.page).toHaveURL(this.url);
    await expect(this.page).toHaveTitle(this.expectedTitle);
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async login(
    username = process.env.SL_USERNAME,
    password = process.env.SL_PASSWORD
  ) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { SLLoginPage };