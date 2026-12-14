import { chromium } from '@playwright/test';
import path from 'path';

async function check() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);

  const title = await page.title();
  const h1 = await page.locator('h1').first().innerText();
  const founder = await page.locator('#team').isVisible();
  const tools = await page.locator('text=Tools we build with').isVisible();
  const errorOverlay = await page.locator('.nextjs-container-build-error').isVisible();

  console.log({
    title,
    h1,
    founderVisible: founder,
    toolsVisible: tools,
    errorOverlay
  });

  const nav = page.locator('header nav');
  const navShot = path.resolve(process.cwd(), 'test-artifacts', 'navbar-1440.png');
  await nav.screenshot({ path: navShot });

  // Test on 1024px screen
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.waitForTimeout(500);
  const navShot1024 = path.resolve(process.cwd(), 'test-artifacts', 'navbar-1024.png');
  await nav.screenshot({ path: navShot1024 });

  // Test on 850px screen (tablet)
  await page.setViewportSize({ width: 850, height: 700 });
  await page.waitForTimeout(500);
  const navShot850 = path.resolve(process.cwd(), 'test-artifacts', 'navbar-850.png');
  await nav.screenshot({ path: navShot850 });

  console.log('Saved navbar screenshots for 1440, 1024, and 850');

  const shotPath = path.resolve(process.cwd(), 'test-artifacts', 'live-3000.png');
  await page.screenshot({ path: shotPath, fullPage: true });
  console.log('Saved screenshot to:', shotPath);

  await browser.close();
}

check().catch(console.error);

