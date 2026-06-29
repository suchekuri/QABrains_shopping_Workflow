import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutInfoPage } from '../pages/CheckoutInfoPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

// Test credentials
export const TEST_USER = {
  email: 'test@qabrains.com',
  password: 'Password123',
};

// Custom fixture types
type EcommerceFixtures = {
  loginPage: LoginPage;
  loggedInPage: void;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutInfoPage: CheckoutInfoPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
};

// Extended test with page object fixtures
export const test = base.extend<EcommerceFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  // Auto-login fixture — navigates to the site and logs in before each test
  loggedInPage: [async ({ loginPage }, use) => {
    await loginPage.loginWithNavigation(TEST_USER.email, TEST_USER.password);
    await use();
  }, { auto: true }],

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutInfoPage: async ({ page }, use) => {
    await use(new CheckoutInfoPage(page));
  },

  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },

  checkoutCompletePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page));
  },
});

export { expect } from '@playwright/test';
