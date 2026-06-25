import { Page, Locator } from '@playwright/test';

export class CheckoutCompletePage {
  constructor(private page: Page) {}

  // Locators
  get completeHeading(): Locator {
    return this.page.locator('text=Checkout: Complete!');
  }

  get thankYouMessage(): Locator {
    return this.page.locator('h3', { hasText: /thank you for your order/i });
  }
}
