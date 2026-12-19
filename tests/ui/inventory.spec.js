import { test, expect } from '../../fixtures/pages.js';

test.describe('Product catalog and cart', () => {
  test('TC-INV-01 catalog shows six products with name and price @smoke', async ({ loggedIn, inventoryPage }) => {
    await expect(inventoryPage.items).toHaveCount(6);
    for (const price of await inventoryPage.prices()) {
      expect(price).toBeGreaterThan(0);
    }
  });

  test('TC-INV-02 sort by price low to high', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.sortBy('Price (low to high)');

    const prices = await inventoryPage.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('TC-INV-03 sort by price high to low', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.sortBy('Price (high to low)');

    const prices = await inventoryPage.prices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('TC-INV-04 sort by name Z to A', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.sortBy('Name (Z to A)');

    const names = await inventoryPage.itemNames.allTextContents();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('TC-INV-05 cart badge counts added and removed items', async ({ loggedIn, inventoryPage }) => {
    await expect(inventoryPage.cartBadge).toBeHidden();

    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeFromCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('TC-INV-06 cart keeps items after page reload', async ({ loggedIn, page, inventoryPage, cartPage }) => {
    await inventoryPage.addToCart('Sauce Labs Onesie');
    await page.reload();
    await inventoryPage.cartLink.click();

    await expect(cartPage.itemNames).toHaveText(['Sauce Labs Onesie']);
  });
});
