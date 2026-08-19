export class HomePage {
  constructor(page) {
    this.page = page;
    this.signInButton = page.getByTestId('nav-sign-in');
    this.firstAvailableCardLink = page
      .locator('a.card')
      .filter({ hasNot: page.getByTestId('out-of-stock') })
      .first();
  }

  async goTo() {
    await this.page.goto('/');
  }

  async clickSignInButton() {
    await this.signInButton.click();
  }

  async clickFirstAvailableCard() {
    await this.firstAvailableCardLink.click();
  }
}
