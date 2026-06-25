import { test, expect, TEST_USER } from './fixtures/test-fixtures';

test.describe('E-commerce Sorting, Filtering and Checkout', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.loginWithNavigation(TEST_USER.email, TEST_USER.password);
  });

  test('Sort products, add to cart and complete checkout', async ({
    productsPage, cartPage, checkoutInfoPage, checkoutOverviewPage, checkoutCompletePage,
  }) => {
    // --- Step 2: Sort by Low to High price and verify ---
    await productsPage.sortByLowToHigh();
    const lowToHighPrices = await productsPage.getAllPrices();

    for (let i = 1; i < lowToHighPrices.length; i++) {
      expect(lowToHighPrices[i]).toBeGreaterThanOrEqual(lowToHighPrices[i - 1]);
    }

    // --- Step 3: Sort by High to Low price and verify ---
    await productsPage.sortByHighToLow();
    const highToLowPrices = await productsPage.getAllPrices();

    for (let i = 1; i < highToLowPrices.length; i++) {
      expect(highToLowPrices[i]).toBeLessThanOrEqual(highToLowPrices[i - 1]);
    }

    // --- Step 4: Add first 2 listed products to cart ---
    await productsPage.addProductToCart(0);
    await productsPage.addProductToCart(1);

    // Click on cart icon and verify both products are displayed
    await productsPage.goToCart();
    expect(await cartPage.getItemCount()).toBe(2);

    // --- Step 5: Click on Checkout button ---
    await cartPage.checkout();

    // --- Step 6: Enter checkout info and click Continue ---
    await checkoutInfoPage.fillAndContinue('John', 'Doe', '12345');

    // --- Step 7: Checkout Overview - Validate product details ---
    const rowCount = await checkoutOverviewPage.getProductRowCount();

    for (let i = 0; i < rowCount; i++) {
      const row = await checkoutOverviewPage.getProductRow(i);
      expect(row.quantity).toBe(1);
      expect(row.total).toBeCloseTo(row.price * row.quantity, 2);
    }

    // Validate Shipping and Payment Information
    await expect(checkoutOverviewPage.getShippingInfoLocator()).toBeVisible();
    await expect(checkoutOverviewPage.getPaymentInfoLocator()).toBeVisible();

    // Validate Price Total: Item Total + Tax = Total
    const summary = await checkoutOverviewPage.getPriceSummary();
    expect(summary.itemTotal).toBeGreaterThan(0);
    expect(summary.tax).toBeGreaterThan(0);
    expect(summary.grandTotal).toBeCloseTo(summary.itemTotal + summary.tax, 2);

    // --- Step 8: Click on Finish to complete the order ---
    await checkoutOverviewPage.clickFinish();

    // --- Step 9: Validate Checkout Complete message ---
    await expect(checkoutCompletePage.completeHeading).toBeVisible();
    await expect(checkoutCompletePage.thankYouMessage).toBeVisible();
  });
});
