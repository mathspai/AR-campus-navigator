const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
  await page.goto('file:///D:/download/campusconnect_website/index.html', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'D:/download/campusconnect_website/preview-home.png', fullPage: false });
  await page.locator('#demo').scrollIntoViewIfNeeded();
  await page.waitForTimeout(3000);
  await page.screenshot({ path: 'D:/download/campusconnect_website/preview-demo.png', fullPage: false });
  await browser.close();
})();
