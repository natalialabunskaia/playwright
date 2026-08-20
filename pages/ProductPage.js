export class ProductPage {
  constructor(page) {
    this.page = page;
    this.addToCartButton = page.getByTestId('add-to-cart');
    this.cartLink = page.getByRole('link', { name: 'cart' });
    this.productName = page.getByTestId('product-name');
    this.productPrice = page.getByTestId('unit-price');
  }

  async addToCartButtonClick() {
    await this.addToCartButton.click();
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async getProductName() {
    return this.productName.innerText();
  }

  async getProductPrice() {
    return this.productPrice.innerText();
  }
}
