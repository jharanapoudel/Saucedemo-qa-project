
import { test, expect } from '../fixtures';
import { products } from '../test-data/products';
import { missingFieldCases, validCheckoutInfo } from '../test-data/checkout';

test.describe('Checkout', () => {

  // Negative checkout tests
  for (const c of missingFieldCases) {
    test(`checkout information is rejected: ${c.title}`, async ({ page, startCheckout, checkoutPage }) => {
      await startCheckout([products.backpack]);

      await checkoutPage.fillInformation(c.info);
      await checkoutPage.continue();

      await expect(checkoutPage.errorMessage).toContainText(c.expectedError);
      await expect(page).toHaveURL(/checkout-step-one\.html/);
    });
  }

  // Cancel checkout information
  test('cancelling the information step returns to the cart', async ({ page, startCheckout, checkoutPage }) => {
    await startCheckout([products.backpack]);

    await checkoutPage.cancel();

    await expect(page).toHaveURL(/cart\.html/);
  });

  // Positive test: Single-item order
  test('a single-item order shows the correct summary and completes', async ({ page, startCheckout, inventoryPage, checkoutPage }) => {
    await startCheckout([products.backpack]);

    await checkoutPage.fillInformation(validCheckoutInfo);

    await expect(checkoutPage.firstNameInput)
      .toHaveValue(validCheckoutInfo.firstName);

    await expect(checkoutPage.lastNameInput)
      .toHaveValue(validCheckoutInfo.lastName);

    // Move to checkout overview
    await checkoutPage.continue();

    await expect(page).toHaveURL(/checkout-step-two\.html/);

    // Read order summary
    const summary = await checkoutPage.readSummary();

    expect(summary.subtotal).toBe(products.backpack.price);
    expect(summary.tax).toBeCloseTo(products.backpack.price * 0.08, 2);
    expect(summary.total).toBeCloseTo(summary.subtotal + summary.tax, 2);

    // Complete order
    await checkoutPage.finish();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.completeHeader)
      .toContainText(/thank you for your order/i);

    // Return to inventory
    await checkoutPage.backHome();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  // Positive test: Multi-item order
  test('a multi-item order adds up correctly', async ({ page, startCheckout, checkoutPage }) => {
    const items = [
      products.backpack,
      products.bikeLight,
      products.fleeceJacket
    ];

    await startCheckout(items);

    await checkoutPage.fillInformation(validCheckoutInfo);

    await expect(checkoutPage.firstNameInput)
      .toHaveValue(validCheckoutInfo.firstName);

    await expect(checkoutPage.lastNameInput)
      .toHaveValue(validCheckoutInfo.lastName);

    // Move to checkout overview
    await checkoutPage.continue();

    await expect(page).toHaveURL(/checkout-step-two\.html/);

    // Read order summary
    const summary = await checkoutPage.readSummary();

    const expectedSubtotal = items.reduce(
      (sum, item) => sum + item.price,
      0
    );

    expect(summary.subtotal).toBeCloseTo(expectedSubtotal, 2);
    expect(summary.total).toBeCloseTo(summary.subtotal + summary.tax, 2);
  });

});
