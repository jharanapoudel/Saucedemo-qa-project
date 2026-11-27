import { test, expect } from '../fixtures';
import { users } from '../test-data/users';
import { catalogue, cheapestPrice, dearestPrice } from '../test-data/products';

test.describe('Products and sorting', () => {
  test.beforeEach(async ({ loginAs }) => {
    await loginAs(users.standard);
  });

  test('all products are listed with the expected names', async ({ inventoryPage }) => {
    await expect(inventoryPage.items).toHaveCount(catalogue.length);

    const names = await inventoryPage.productNames();
    expect([...names].sort()).toEqual(catalogue.map((p) => p.name).sort());
  });

  test('each product shows the expected price', async ({ inventoryPage }) => {
    for (const product of catalogue) {
      await expect.soft(inventoryPage.priceOf(product.name), product.name).toHaveText(`$${product.price}`);
    }
  });

  test('sorting by name A to Z orders products alphabetically', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('az');

    const names = await inventoryPage.productNames();
    expect(names).toEqual([...names].sort());
  });

  test('sorting by name Z to A reverses the alphabetical order', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za');

    const names = await inventoryPage.productNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('sorting by price low to high orders prices ascending', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');

    const prices = await inventoryPage.productPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
    expect(prices[0]).toBe(cheapestPrice);
    expect(prices[prices.length - 1]).toBe(dearestPrice);
  });

  test('sorting by price high to low orders prices descending', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('hilo');

    const prices = await inventoryPage.productPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
    expect(prices[0]).toBe(dearestPrice);
    expect(prices[prices.length - 1]).toBe(cheapestPrice);
  });
});
