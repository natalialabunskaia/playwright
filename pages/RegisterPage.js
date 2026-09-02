export class RegisterPage {
  constructor(page) {
    this.page = page;
    this.registerForm = page.locator('[data-test="register-form"]');
  }
}
