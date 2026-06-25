import { test, expect, TEST_USER } from './fixtures/test-fixtures';

test.describe('E-commerce Favourites - Add, Remove, and Persist', () => {
  test('Add 3 favourites, remove 1, verify persistence after refresh and re-login', async ({
    page, loginPage, productsPage,
  }) => {
    // --- Step 1: Login ---
    await loginPage.loginWithNavigation(TEST_USER.email, TEST_USER.password);

    // --- Step 2: Click heart icon on 3 products to mark as favourites ---
    await productsPage.toggleFavourite(0);
    await productsPage.toggleFavourite(3);
    await productsPage.toggleFavourite(6);
    await page.waitForTimeout(500);

    // --- Step 3: Remove 1 product from favourites (click heart on 3rd product again) ---
    await productsPage.toggleFavourite(6);
    await page.waitForTimeout(500);

    // --- Step 4: Refresh the page and verify only 2 products are marked as favourites ---
    await page.reload();
    await page.waitForLoadState('networkidle');

    await expect(productsPage.getActiveFavouritesLocator()).toHaveCount(2);

    // --- Step 5: Logout ---
    await loginPage.logout();

    // --- Step 6: Login again with same credentials ---
    await loginPage.login(TEST_USER.email, TEST_USER.password);

    // --- Step 7: Verify only 2 products are still marked as favourites after re-login ---
    await expect(productsPage.getActiveFavouritesLocator()).toHaveCount(2);
  });
});
