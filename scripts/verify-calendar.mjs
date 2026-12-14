import { chromium } from '@playwright/test';
import path from 'path';

async function checkCalendar() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  console.log('Navigating to http://localhost:3000/book ...');
  await page.goto('http://localhost:3000/book', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  const title = await page.title();
  const heading = await page.locator('h1').first().innerText();
  const calendarActive = await page.locator('text=Live Scheduler Active').isVisible();
  const slotSelected = await page.locator('text=Slot Selected').isVisible();
  
  console.log({
    title,
    heading,
    calendarActive,
    slotSelected,
  });

  // Verify selecting another date and slot
  const days = page.locator('button:has-text("18")').first();
  if (await days.isVisible()) {
    await days.click();
    await page.waitForTimeout(300);
  }

  const slotBtn = page.locator('button:has-text("03:30 PM")').first();
  if (await slotBtn.isVisible()) {
    await slotBtn.click();
    await page.waitForTimeout(300);
  }

  const calendarCard = page.locator('.lg\\:col-span-5').first();
  const calendarShot = path.resolve(process.cwd(), 'test-artifacts', 'calendar-component.png');
  await calendarCard.screenshot({ path: calendarShot });
  console.log('Saved calendar component screenshot:', calendarShot);

  const shotPath = path.resolve(process.cwd(), 'test-artifacts', 'book-page-live.png');
  await page.screenshot({ path: shotPath, fullPage: true });
  console.log('Saved full book page screenshot:', shotPath);

  await browser.close();
}

checkCalendar().catch(console.error);
