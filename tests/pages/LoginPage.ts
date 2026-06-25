import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  // Locators
  private get emailInput() { return this.page.locator('#email'); }
  private get passwordInput() { return this.page.locator('#password'); }
  private get loginButton() { return this.page.getByRole('button', { name: /login/i }); }
  private get visitDemoSiteLink() { return this.page.getByRole('link', { name: /visit demo site/i }); }
  private get userDropdownButton() { return this.page.getByRole('button', { name: /test@qabrains.com/i }); }
  private get logoutMenuItem() { return this.page.getByRole('menuitem', { name: /log out/i }); }
  private get logoutConfirmButton() { return this.page.getByRole('button', { name: /^Logout$/i }); }

  async navigateToLoginPage() {
    await this.page.goto('/ecommerce-site');
    await this.page.waitForLoadState('networkidle');
    await this.visitDemoSiteLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForURL('**/ecommerce');
    await this.page.waitForLoadState('networkidle');
  }

  async loginWithNavigation(email: string, password: string) {
    await this.navigateToLoginPage();
    await this.login(email, password);
  }

  async logout() {
    await this.userDropdownButton.click();
    await this.page.waitForTimeout(500);
    await this.logoutMenuItem.click();
    await this.page.waitForTimeout(500);
    await this.logoutConfirmButton.click();
    await this.emailInput.waitFor({ state: 'visible', timeout: 15000 });
  }
}
