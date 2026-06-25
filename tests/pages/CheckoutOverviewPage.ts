import { Page, Locator } from '@playwright/test';

export interface ProductRow {
  quantity: number;
  price: number;
  total: number;
}

export interface PriceSummary {
  itemTotal: number;
  tax: number;
  grandTotal: number;
}

export class CheckoutOverviewPage {
  constructor(private page: Page) {}

  // Locators
  private get itemRows() { return this.page.locator('.flex.items-center.justify-between.border'); }
  private get finishButton() { return this.page.getByRole('button', { name: /finish/i }); }
  private get cancelButton() { return this.page.getByRole('button', { name: /cancel/i }); }
  private get shippingInfo() { return this.page.locator('text=Shipping Information'); }
  private get paymentInfo() { return this.page.locator('text=Payment Information'); }

  // Product details
  async getProductRowCount(): Promise<number> {
    return await this.itemRows.count();
  }

  async getProductRow(index: number): Promise<ProductRow> {
    const row = this.itemRows.nth(index);
    const qtyText = await row.locator('text=/^\\d+$/').textContent();
    const quantity = parseInt(qtyText!);

    const priceTexts = await row.locator('p.font-bold').allTextContents();
    const prices = priceTexts.map(t => parseFloat(t.replace('$', '')));

    return {
      quantity,
      price: prices.length >= 2 ? prices[prices.length - 2] : prices[0],
      total: prices[prices.length - 1],
    };
  }

  // Shipping & Payment
  getShippingInfoLocator(): Locator { return this.shippingInfo; }
  getPaymentInfoLocator(): Locator { return this.paymentInfo; }

  async getShippingMethod(): Promise<string> {
    return (await this.page.locator('text=Free Express Delivery').textContent()) || '';
  }

  async getPaymentMethod(): Promise<string> {
    return (await this.page.locator('text=SampleCard #43287').textContent()) || '';
  }

  // Price summary
  async getPriceSummary(): Promise<PriceSummary> {
    const pageText = await this.page.locator('body').innerText();
    const itemTotalMatch = pageText.match(/Item Total\s*:\s*\$([\d.]+)/);
    const taxMatch = pageText.match(/Tax\s*:\s*\$([\d.]+)/);
    const totalMatch = pageText.match(/Total\s*:\s*\$([\d.]+)/g);

    const itemTotal = itemTotalMatch ? parseFloat(itemTotalMatch[1]) : 0;
    const tax = taxMatch ? parseFloat(taxMatch[1]) : 0;
    const grandTotalStr = totalMatch ? totalMatch[totalMatch.length - 1] : '$0';
    const grandTotal = parseFloat(grandTotalStr.match(/\$([\d.]+)/)![1]);

    return { itemTotal, tax, grandTotal };
  }

  // Actions
  async clickFinish() {
    await this.finishButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async clickCancel() {
    await this.cancelButton.click();
    await this.page.waitForLoadState('networkidle');
  }
}
