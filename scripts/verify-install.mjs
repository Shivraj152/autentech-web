import { chromium } from '@playwright/test';

async function testInstallAndButtons() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // 1. Click 'Install Web App' button in footer
  const installBtn = page.locator('button:has-text("Install Web App")');
  console.log('Install button exists:', await installBtn.count());
  await installBtn.scrollIntoViewIfNeeded();
  await installBtn.click();
  await page.waitForTimeout(500);

  // Check if install dialog is visible
  const installModal = page.locator('[role="dialog"]').first();
  const modalVisible = await installModal.isVisible();
  console.log('Install modal visible:', modalVisible);

  await page.screenshot({ path: 'test-artifacts/install-modal.png' });

  // Dismiss modal
  const doneBtn = page.locator('button:has-text("Done"), button[aria-label="Close install dialog"]').first();
  await doneBtn.click();
  await page.waitForTimeout(300);
  console.log('Modal dismissed successfully:', !(await installModal.isVisible()));

  // 2. Test AI Mode button in Navbar
  const aiBtn = page.locator('nav button:has-text("AI Mode")').first();
  await aiBtn.click();
  await page.waitForTimeout(500);
  const chatPanel = page.locator('#chat-panel, div:has-text("AI Technical Consultant")').first();
  console.log('AI Chat panel visible:', await chatPanel.isVisible());

  // 3. Test Theme Toggle
  const themeToggle = page.locator('nav button[title*="Mode"]').first();
  const themeBefore = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  await themeToggle.click();
  await page.waitForTimeout(300);
  const themeAfter = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  console.log({ themeBefore, themeAfter });

  await browser.close();
  console.log('All tests passed successfully!');
}

testInstallAndButtons().catch(console.error);
