export class HomePage {
  constructor(page) {
    this.page = page;
    this.signInButton = page.getByTestId('nav-sign-in');
    this.productCards = page.locator('a.card');
  }

  async goTo() {
    await this.page.goto('/');
  }

  async clickSignInButton() {
    await this.signInButton.click();
  }

  async clickFirstAvailableProductCard() {
    await this.productCards
      .filter({ hasNot: this.page.getByTestId('out-of-stock') })
      .first()
      .click();
  }

}
