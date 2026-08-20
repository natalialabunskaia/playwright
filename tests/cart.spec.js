import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

test('Verify cart displays added item', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goTo();

  await homePage.clickFirstAvailableProductCard();

  const productPage = new ProductPage(page);

  const name = await productPage.getProductName();
  const price = await productPage.getProductPrice();
  const expectedProductPrice = `$${price}`;

  await productPage.addToCartButtonClick();
  await productPage.goToCart();

  const cartPage = new CartPage(page);

  await expect(cartPage.itemLinePrice).toHaveText(expectedProductPrice);
  await expect(cartPage.itemName).toHaveText(name);
  await expect(cartPage.itemQuantity).toHaveValue('1');
  await expect(cartPage.itemLinePrice).toHaveText(expectedProductPrice);
  await expect(cartPage.cartTotalPrice).toHaveText(expectedProductPrice);
});
