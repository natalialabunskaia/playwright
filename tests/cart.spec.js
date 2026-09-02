import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { getRandomInt } from '../helpers/getRandomInt';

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
  await expect(cartPage.cartTotalPrice).toHaveText(expectedProductPrice);
});

test('Verify cart displays several added items', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goTo();

  const productList = [];

  const cardNamesAll = await homePage.getAvailableCardsNames();
  const max = getRandomInt(cardNamesAll.length);

  const cardNames = cardNamesAll.slice(0, max);

  for (const product of cardNames) {
    await homePage.clickOnCard(product);
    const productPage = new ProductPage(page);
    const productQuantity = getRandomInt(10);
    await productPage.fillProductQuantityField(productQuantity);
    await productPage.addToCartButtonClick();
    const productInfo = await productPage.getProduct();

    productList.push(productInfo);
    await homePage.goTo();
  }

  const cartButton = page.getByTestId('nav-cart');
  console.log('visible:', await cartButton.isVisible());
  await homePage.clickCartButton();
  const cartPage = new CartPage(page);

  const cartList = await cartPage.getProductsList();

  expect(productList).toEqual(cartList);
});
