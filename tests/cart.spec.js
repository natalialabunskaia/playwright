import { test, expect } from '@playwright/test';

test('Verify cart displays added item', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');

  const availableProduct = page
    .locator('a.card')
    .filter({ hasNot: page.getByTestId('out-of-stock') })
    .first();

  const name = await availableProduct.getByTestId('product-name').innerText();
  const price = await availableProduct.getByTestId('product-price').innerText();

  await availableProduct.click();

  await page.getByTestId('add-to-cart').click();

  await page.getByRole('link', { name: 'cart' }).click();

  await expect(page.getByTestId('product-price')).toHaveText(price);
  await expect(page.getByTestId('product-title')).toHaveText(name);
  await expect(page.getByTestId('product-quantity')).toHaveValue('1');
  await expect(page.getByTestId('line-price')).toHaveText(price);
  await expect(page.getByTestId('cart-total')).toHaveText(price);
});
