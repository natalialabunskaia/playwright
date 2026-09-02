export class ForgotPasswordPage {
  constructor(page) {
    this.page = page;
    this.forgotPasswordForm = page.locator(
      '[data-test="forgot-password-form"]',
    );
  }
}
