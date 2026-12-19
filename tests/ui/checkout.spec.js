import { test, expect } from '../../fixtures/pages.js';
import { CheckoutPage } from '../../pages/CheckoutPage.js';
import { customer } from '../../test-data/users.js';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loggedIn, inventoryPage, cartPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Fleece Jacket');
    await inventoryPage.cartLink.click();
    await cartPage.checkoutButton.click();
  });

  test('TC-CHK-01 user completes an order end to end @smoke', async ({ page, checkoutPage }) => {
    await checkoutPage.fillCustomer(customer);
    await checkoutPage.finishButton.click();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('TC-CHK-02 order summary math is correct', async ({ checkoutPage }) => {
    await checkoutPage.fillCustomer(customer);

    const itemPrices = (await checkoutPage.itemPrices.allTextContents()).map(CheckoutPage.money);
    const expectedSubtotal = itemPrices.reduce((sum, p) => sum + p, 0);
    const subtotal = CheckoutPage.money(await checkoutPage.subtotal.textContent());
    const tax = CheckoutPage.money(await checkoutPage.tax.textContent());
    const total = CheckoutPage.money(await checkoutPage.total.textContent());

    expect(subtotal).toBeCloseTo(expectedSubtotal, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });

  const missing = [
    { case: 'TC-CHK-03', field: 'firstName', message: 'First Name is required' },
    { case: 'TC-CHK-04', field: 'lastName', message: 'Last Name is required' },
    { case: 'TC-CHK-05', field: 'postalCode', message: 'Postal Code is required' },
  ];
  for (const row of missing) {
    test(`${row.case} checkout requires ${row.field}`, async ({ checkoutPage }) => {
      await checkoutPage.fillCustomer({ ...customer, [row.field]: '' });

      await expect(checkoutPage.error).toContainText(row.message);
    });
  }
});
