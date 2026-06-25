import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  // Locators
  private get sortDropdown() { return this.page.getByRole('combobox'); }
  private get addToCartButtons() { return this.page.getByRole('button', { name: /add to cart/i }); }
  private get priceContainers() { return this.addToCartButtons.locator('..'); }
  private get productCards() { return this.page.locator('a[href*="/ecommerce/product-details"]').locator('..'); }
  private get cartIcon() { return this.page.locator('span[role="button"]').first(); }
  private get cartBadge() { return this.page.locator('span[role="button"] span'); }
  private get activeFavourites() { return this.page.locator('button[style*="color: rgb(255, 0, 0)"]'); }

  // Sorting
  async sortByLowToHigh() {
    await this.sortDropdown.click();
    await this.page.getByRole('option', { name: /low to high/i }).click();
    await this.page.waitForTimeout(1000);
  }

  async sortByHighToLow() {
    await this.sortDropdown.click();
    await this.page.getByRole('option', { name: /high to low/i }).click();
    await this.page.waitForTimeout(1000);
  }

  async sortByAToZ() {
    await this.sortDropdown.click();
    await this.page.getByRole('option', { name: /a to z/i }).click();
    await this.page.waitForTimeout(1000);
  }

  async sortByZToA() {
    await this.sortDropdown.click();
    await this.page.getByRole('option', { name: /z to a/i }).click();
    await this.page.waitForTimeout(1000);
  }

  // Prices
  async getAllPrices(): Promise<number[]> {
    const count = await this.priceContainers.count();
    const prices: number[] = [];
    for (let i = 0; i < count; i++) {
      const text = await this.priceContainers.nth(i).textContent();
      const match = text!.match(/\$([\d.]+)/);
      if (match) prices.push(parseFloat(match[1]));
    }
    return prices;
  }

  // Cart
  async addProductToCart(index: number) {
    await this.addToCartButtons.nth(index).click();
    await this.page.waitForTimeout(500);
  }

  async getCartBadgeCount(): Promise<string> {
    return (await this.cartBadge.textContent()) || '0';
  }

  async goToCart() {
    await this.cartIcon.click();
    await this.page.waitForURL('**/ecommerce/cart');
    await this.page.waitForLoadState('networkidle');
  }

  // Favourites
  async toggleFavourite(productIndex: number) {
    await this.productCards.nth(productIndex).locator('button').first().click();
    await this.page.waitForTimeout(500);
  }

  async getActiveFavouritesCount(): Promise<number> {
    return await this.activeFavourites.count();
  }

  getActiveFavouritesLocator(): Locator {
    return this.activeFavourites;
  }

  // Product info
  async getProductName(productIndex: number): Promise<string> {
    return (await this.productCards.nth(productIndex).locator('a').nth(1).textContent()) || '';
  }
}
