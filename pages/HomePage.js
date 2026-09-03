import { getRandomInt } from "../helpers/getRandom";

export class HomePage {
  constructor(page) {
    this.page = page;
    this.signInButton = page.getByTestId('nav-sign-in');
    this.productCards = page.locator('a.card');
    this.cartButton = page.getByTestId('nav-cart');  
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

  async getAvailableCardNames() {
    const availableCards = this.productCards.filter({
      hasNot: this.page.getByTestId('out-of-stock'),
    });

    await availableCards.first().waitFor();

    return await availableCards.getByTestId('product-name').allTextContents();
  }

  async clickOnCard(productName) {
    await this.page.getByTestId('product-name')
    .getByText(productName.trim(), {exact: true})
    .click()
  }

  async clickCartButton() {

    await this.cartButton.click();
  }


}
