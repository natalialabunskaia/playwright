export class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInputField = page.locator('[data-test="email"]');
    this.passwordInputField = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-submit"]');
    this.registerLink = page.locator('[data-test="register-link"]');
    this.forgotPasswordLink = page.locator(
      '[data-test="forgot-password-link"]',
    );
    this.showPasswordButton = page.locator(
      '//input[@id="password"]/following-sibling::div/button',
    );
    this.loginErrorContainer = page.locator('[data-test="login-error"]');
    this.loginErrorText = this.loginErrorContainer.locator('.help-block');
    this.emailErrorContainer = page.locator('[data-test="email-error"]');
    this.emailErrorText = this.emailErrorContainer.locator('div');
    this.passwordErrorContainer = page.locator('[data-test="password-error"]');
    this.passwordErrorText = this.passwordErrorContainer.locator('div');
  }

  async fillEmailInput(email) {
    await this.emailInputField.fill(email);
  }

  async fillPasswordInput(password) {
    await this.passwordInputField.fill(password);
  }

  async clickLoginButton() {
    await this.loginButton.click();
  }

  async login(email, password) {
    await this.fillEmailInput(email);
    await this.fillPasswordInput(password);
    await this.clickLoginButton();
  }

  async clickRegisterLink() {
    await this.registerLink.click();
  }

  async clickForgotPasswordLink() {
    await this.forgotPasswordLink.click();
  }
}
