export class ProductPage {
  constructor(page) {
    this.page = page;
    this.addToCartButton = page.getByTestId('add-to-cart');
    this.cartLink = page.getByRole('link', { name: 'cart' });
    this.productName = page.getByTestId('product-name');
    this.productPrice = page.getByTestId('unit-price');
    this.productInputQuantity = page.getByTestId('quantity');
    this.toast = page.locator('#toast-container > *').first();

  }

  async addToCartButtonClick() {
    await this.addToCartButton.click();
    await this.toast.waitFor({state: 'visible'});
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

  async getProductQuantity() {
    return this.productInputQuantity.inputValue();
  }

async getProduct() {
  const name = await this.getProductName();
  const price = await this.getProductPrice();
  const quantity = await this.getProductQuantity();
  const linePrice = (price * quantity).toFixed(2);

  return {
    name,
    price: `$${price}`,
    quantity,
    linePrice: `$${linePrice}`
  };
}

  async fillProductQuantityField(quantity) {
    await this.productInputQuantity.fill(quantity.toString());
  }
}
