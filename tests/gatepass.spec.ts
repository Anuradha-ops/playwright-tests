import { test, expect } from '@playwright/test';
import { GatePassPage } from '../pages/GatePassPage';

test.describe('MyGatePass — Resident Flow', () => {
  let gatePassPage: GatePassPage;

  test.beforeEach(async ({ page }) => {
    gatePassPage = new GatePassPage(page);
    await gatePassPage.goto();
  });

  test('should generate a 6-digit active pass for a valid delivery', async () => {
    // TODO 1: Call gatePassPage.generatePass() with 'Swiggy' and 'B-402'
    await gatePassPage.generatePass('Swiggy', 'B-402');

    // Verify 1 row appears in the Gate Passes Log
    await expect(gatePassPage.passTableRows).toHaveCount(1);

    // Verify the row contains the visitor name, flat, and Active status
    const firstRow = gatePassPage.passTableRows.first();
    await expect(firstRow).toContainText('Swiggy');
    await expect(firstRow).toContainText('B-402');
    await expect(firstRow).toContainText('Active');

    // TODO 2: Assert the first cell (pass code) matches a 6-digit number using /^\d{6}$/
    await expect(firstRow.locator('td').first()).toHaveText(/^\d{6}$/);
  });

  test('should show validation error when required fields are empty', async () => {
    // TODO 3: Click gatePassPage.generateButton directly without filling inputs
    await gatePassPage.generateButton.click();

    await expect(gatePassPage.formError).toHaveText('Visitor name and flat number are required.');
    await expect(gatePassPage.passTableRows).toHaveCount(0);
  });
  test('should allow guard to check in a valid resident pass', async () => {
    await gatePassPage.generatePass('Ramesh', 'A-101', 'Guest', '120');

    const passCode = (await gatePassPage.passTableRows.first().locator('td').first().textContent())!.trim();

    // TODO 1: Call gatePassPage.verifyPassAsGuard(passCode)
    await gatePassPage.verifyPassAsGuard(passCode);

    // TODO 2: Replace '...' with 'Welcome! Ramesh checked in for A-101.'
    await expect(gatePassPage.guardFeedback).toHaveText('Welcome! Ramesh checked in for A-101.');

    await expect(gatePassPage.passTableRows.first()).toContainText('Checked-In');
  });

  test('should reject an expired pass after fast-forwarding browser clock', async ({ page }) => {
    await page.clock.install();
    await gatePassPage.goto();

    await gatePassPage.generatePass('Urban Company', 'C-305', 'Service', '30');
    const passCode = (await gatePassPage.passTableRows.first().locator('td').first().textContent())!.trim();

    await page.clock.fastForward('31:00');

    // TODO 3: Call gatePassPage.verifyPassAsGuard(passCode)
    await gatePassPage.verifyPassAsGuard(passCode);

    await expect(gatePassPage.guardFeedback).toHaveText(`Pass ${passCode} has expired.`);
    await expect(gatePassPage.passTableRows.first()).toContainText('Expired');
  });
});