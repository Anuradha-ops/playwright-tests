import { Page, Locator } from '@playwright/test';

export class GatePassPage {
  readonly page: Page;
  readonly residentTab: Locator;
  readonly guardTab: Locator;
  readonly visitorNameInput: Locator;
  readonly flatNumberInput: Locator;
  readonly categorySelect: Locator;
  readonly validitySelect: Locator;
  readonly generateButton: Locator;
  readonly formError: Locator;
  readonly passTableRows: Locator;
  readonly otpInput: Locator;
  readonly verifyButton: Locator;
  readonly guardFeedback: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.residentTab = page.getByRole('tab', { name: 'Resident View' });
    this.guardTab = page.getByRole('tab', { name: 'Security Guard View' });
    
    // TODO 1: Locate the Visitor Name input using its label ('Visitor or Delivery Name *')
    this.visitorNameInput = page.getByLabel('Visitor or Delivery Name *');
    
    // TODO 2: Locate the Flat Number input using its label ('Flat Number *')
    this.flatNumberInput = page.getByLabel('Flat Number *');
    
    this.categorySelect = page.getByLabel('Category');
    this.validitySelect = page.getByLabel('Valid For');
    
    // TODO 3: Locate the submit button using getByRole('button', { name: 'Generate 6-Digit Pass' })
    this.generateButton = page.getByRole('button', { name: 'Generate 6-Digit Pass' });
    
    this.formError = page.getByRole('alert');
    this.passTableRows = page.locator('#pass-table-body tr');
    this.otpInput = page.getByLabel('6-digit Pass Code');
    this.verifyButton = page.getByRole('button', { name: 'Verify & Check In' });
    this.guardFeedback = page.getByRole('status');
    this.searchInput = page.getByPlaceholder('Search name, flat, or code...');
  }

  async goto() {
    await this.page.goto('/');
  }

  async generatePass(visitorName: string, flatNumber: string, category = 'Delivery', validityMinutes = '30') {
    await this.visitorNameInput.fill(visitorName);
    await this.flatNumberInput.fill(flatNumber);
    await this.categorySelect.selectOption(category);
    await this.validitySelect.selectOption(validityMinutes);
    await this.generateButton.click();
  }

  async verifyPassAsGuard(passCode: string) {
    await this.guardTab.click();
    await this.otpInput.fill(passCode);
    await this.verifyButton.click();
  }

  async searchPasses(query: string) {
    await this.searchInput.fill(query);
  }
}