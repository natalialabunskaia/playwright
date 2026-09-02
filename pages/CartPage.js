export class CartPage {
  constructor(page) {
    this.page = page;
    this.itemName = page.getByTestId('product-title');
    this.itemPrice = page.getByTestId('product-price');
    this.itemQuantity = page.getByTestId('product-quantity');
    this.itemLinePrice = page.getByTestId('line-price');
    this.cartTotalPrice = page.getByTestId('cart-total');
    this.rows = page.locator('tbody tr');
  }

  async getProductsList() {
    await this.rows.first().waitFor({state: 'visible'});
    const cartList = [];
    const rows = await this.rows.all();
    for (const row of rows) {
      const name = await row.getByTestId('product-title').textContent();
      const price = await row.getByTestId('product-price').textContent();
      const quantity = await row.getByTestId('product-quantity').inputValue();
      const linePrice = await row.getByTestId('line-price').textContent();

      cartList.push({
        name: name.trim(),
        price,
        quantity,
        linePrice,
      });
    }

    return cartList;
  }
}
