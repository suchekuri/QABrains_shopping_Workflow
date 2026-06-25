import { Page } from '@playwright/test';

export class CheckoutInfoPage {
  constructor(private page: Page) {}

  // Locators
  private get firstNameInput() { return this.page.locator('input[placeholder="Ex. John"]'); }
  private get lastNameInput() { return this.page.locator('input[placeholder="Ex. Doe"]'); }
  private get zipCodeInput() { return this.page.locator('input[type="text"]').nth(3); }
  private get continueButton() { return this.page.getByRole('button', { name: /continue/i }); }
  private get cancelButton() { return this.page.getByRole('button', { name: /cancel/i }); }

  async fillCheckoutInfo(firstName: string, lastName: string, zipCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.zipCodeInput.fill(zipCode);
  }

  async clickContinue() {
    await this.continueButton.click();
    await this.page.waitForURL('**/checkout-overview');
    await this.page.waitForLoadState('networkidle');
  }

  async clickCancel() {
    await this.cancelButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async fillAndContinue(firstName: string, lastName: string, zipCode: string) {
    await this.fillCheckoutInfo(firstName, lastName, zipCode);
    await this.clickContinue();
  }
}
