import { Page, Locator } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  // Locators
  private get cartItems() { return this.page.locator('h3.font-bold.font-oswald'); }
  private get itemRows() { return this.page.locator('.flex.items-center.justify-between.border'); }
  private get checkoutButton() { return this.page.getByRole('button', { name: /checkout/i }); }
  private get continueShoppingButton() { return this.page.getByRole('button', { name: /continue shopping/i }); }

  getCartItemsLocator(): Locator {
    return this.cartItems;
  }

  async getItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async getItemNames(): Promise<string[]> {
    return await this.cartItems.allTextContents();
  }

  async getItemName(index: number): Promise<string> {
    return (await this.cartItems.nth(index).textContent()) || '';
  }

  // Quantity operations
  private getItemRow(index: number): Locator {
    return this.itemRows.nth(index);
  }

  async incrementQuantity(index: number) {
    const row = this.getItemRow(index);
    await row.locator('button', { hasText: '+' }).click();
    await this.page.waitForTimeout(1000);
  }

  async decrementQuantity(index: number) {
    const row = this.getItemRow(index);
    await row.locator('button', { hasText: '-' }).click();
    await this.page.waitForTimeout(1000);
  }

  async getQuantity(index: number): Promise<string> {
    const row = this.getItemRow(index);
    return (await row.locator('span.border.rounded').textContent()) || '0';
  }

  async getItemPrice(index: number): Promise<number> {
    const row = this.getItemRow(index);
    const priceText = await row.locator('div.text-center').nth(1).locator('p.font-bold').textContent();
    return parseFloat(priceText!.replace('$', ''));
  }

  async getItemTotal(index: number): Promise<number> {
    const row = this.getItemRow(index);
    const totalText = await row.locator('div.text-center').nth(2).locator('p.font-bold').textContent();
    return parseFloat(totalText!.replace('$', ''));
  }

  // Remove
  async removeItem(index: number) {
    const row = this.getItemRow(index);
    await row.locator('button', { hasText: 'Remove' }).click();
    // Handle confirmation dialog if it appears
    const confirmButton = this.page.getByRole('button', { name: /confirm|yes|remove|ok/i });
    await confirmButton.click().catch(() => {});
    await this.page.waitForTimeout(1000);
  }

  // Navigation
  async checkout() {
    await this.checkoutButton.click();
    await this.page.waitForURL('**/checkout-info');
    await this.page.waitForLoadState('networkidle');
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
    await this.page.waitForURL('**/ecommerce');
    await this.page.waitForLoadState('networkidle');
  }
}
