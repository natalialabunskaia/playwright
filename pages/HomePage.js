import { getRandomInt } from "../helpers/getRandomInt";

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

  async getAvailableCardsNames() {
    const availableCards = this.productCards.filter({
      hasNot: this.page.getByTestId('out-of-stock'),
    });

    await availableCards.first().waitFor();

    return await availableCards.getByTestId('product-name').allTextContents();
  }

  async getRandomAvailableCardName() {
    const names = await this.getAvailableCardsNames();
    const max = names.length;
    const randomCardIndex = getRandomInt(max);
    return names[randomCardIndex];
  }

  async clickRandomAvailableCard() {
    const cadrdName = await this.getRandomAvailableCardName();
    const randomCard = this.page
      .getByTestId('product-name')
      .getByText(cadrdName.trim(), { exact: true });
    await randomCard.click();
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
