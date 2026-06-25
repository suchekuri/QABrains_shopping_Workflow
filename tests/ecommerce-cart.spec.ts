import { test, expect, TEST_USER } from './fixtures/test-fixtures';

test.describe('E-commerce Cart - Add and Remove Products', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.loginWithNavigation(TEST_USER.email, TEST_USER.password);
  });

  test('Add 3 products to cart and verify cart operations', async ({ productsPage, cartPage }) => {
    // --- Step 1: Add 3 different products to cart ---
    await productsPage.addProductToCart(0);
    await productsPage.addProductToCart(1);
    await productsPage.addProductToCart(2);

    // --- Step 2: Verify cart icon displays the number 3 ---
    const badgeCount = await productsPage.getCartBadgeCount();
    expect(badgeCount).toBe('3');

    // --- Step 3: Click on cart icon and verify all 3 products are displayed ---
    await productsPage.goToCart();
    expect(await cartPage.getItemCount()).toBe(3);

    // Get product names for later verification
    const product1Name = await cartPage.getItemName(0);
    const product2Name = await cartPage.getItemName(1);
    const product3Name = await cartPage.getItemName(2);

    expect(product1Name).toBeTruthy();
    expect(product2Name).toBeTruthy();
    expect(product3Name).toBeTruthy();

    // --- Step 4: Use + for the first product to increase the quantity ---
    await cartPage.incrementQuantity(0);

    // --- Step 5: Verify first product now displays quantity of 2 ---
    const quantity = await cartPage.getQuantity(0);
    expect(quantity).toBe('2');

    // --- Step 6: Verify the total for that product is displayed correctly (quantity * price) ---
    const price = await cartPage.getItemPrice(0);
    const total = await cartPage.getItemTotal(0);
    expect(total).toBeCloseTo(price * 2, 2);

    // --- Step 7: Click on remove for the last (3rd) product ---
    await cartPage.removeItem(2);

    // --- Step 8: Verify the 3rd product has been removed from cart ---
    expect(await cartPage.getItemCount()).toBe(2);

    // Verify the removed product is no longer in the cart
    const remainingProducts = await cartPage.getItemNames();
    expect(remainingProducts).not.toContain(product3Name);
  });
});
