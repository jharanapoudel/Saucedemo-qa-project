import { test, expect } from '../fixtures';
import { users } from '../test-data/users';
import { catalogue, products } from '../test-data/products';
import { validCheckoutInfo } from '../test-data/checkout';


test.describe('Special demo users', () => {
  test('problem_user: every product shows its own image', { tag: '@defect-check' }, async ({ loginAs, inventoryPage, page }) => {
    await loginAs(users.problem);
    await expect(page).toHaveURL(/inventory\.html/);

    const sources = await inventoryPage.productImageSources();
    expect(new Set(sources).size, 'number of distinct product images').toBe(catalogue.length);
  });

  test('problem_user: typing a last name does not change the first name', { tag: '@defect-check' }, async ({ loginAs, inventoryPage, cartPage, checkoutPage }) => {
    await loginAs(users.problem);
    await inventoryPage.addToCart(products.backpack.name);
    await inventoryPage.openCart();
    await cartPage.checkout();

    await checkoutPage.fillInformation(validCheckoutInfo);

    await expect(checkoutPage.firstNameInput).toHaveValue(validCheckoutInfo.firstName);
    await expect(checkoutPage.lastNameInput).toHaveValue(validCheckoutInfo.lastName);
  });

  test('performance_glitch_user: can still log in (slow login is recorded)', async ({ page, loginAs }) => {
    const startedAt = Date.now();
    await loginAs(users.performanceGlitch);
    await expect(page).toHaveURL(/inventory\.html/, { timeout: 15_000 });

    test.info().annotations.push({
      type: 'login-duration-ms',
      description: String(Date.now() - startedAt),
    });
  });
});
