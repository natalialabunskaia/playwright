export class CartPage {
  constructor(page) {
    this.itemName = page.getByTestId('product-title');
    this.itemPrice = page.getByTestId('product-price');
    this.itemQuantity = page.getByTestId('product-quantity');
    this.itemLinePrice = page.getByTestId('line-price');
    this.cartTotalPrice = page.getByTestId('cart-total');
  }
}
